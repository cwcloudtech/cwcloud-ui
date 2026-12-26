import React, { useEffect, useRef, useState } from 'react';

interface TransitionHandlers {
    onTransitionStart?: (event: TransitionEvent) => void;
    onTransitionEnd?: (event: TransitionEvent) => void;
}

// Measures the content height and forwards max-height transition events.
const useScrollHeight = (ref: React.RefObject<HTMLDivElement>, { onTransitionStart, onTransitionEnd }: TransitionHandlers = {}) => {
    const [scrollHeight, setScrollHeight] = useState(0);

    useEffect(() => {
        const element = ref.current;
        if (!element) return undefined;
        const update = () => setScrollHeight(element.scrollHeight);
        update();
        const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
        observer?.observe(element);
        const handleStart = (e: any) => e.propertyName === 'max-height' && onTransitionStart?.(e);
        const handleEnd = (e: any) => {
            if (e.propertyName !== 'max-height') return;
            update();
            onTransitionEnd?.(e);
        };
        element.addEventListener('transitionstart', handleStart);
        element.addEventListener('transitionend', handleEnd);
        return () => {
            observer?.disconnect();
            element.removeEventListener('transitionstart', handleStart);
            element.removeEventListener('transitionend', handleEnd);
        };
    }, [ref, onTransitionStart, onTransitionEnd]);

    return { scrollHeight };
};

const STATUS = {
    COLLAPSED: 'COLLAPSED',
    PRE_EXPANDED: 'PRE_EXPANDED',
    EXPANDED: 'EXPANDED',
    PRE_COLLAPSED: 'PRE_COLLAPSED'
};

interface CollapsibleContentProps {
  children: React.ReactNode;
  expanded: boolean;
  style?: React.CSSProperties;
  transitionDuration?: string;
  transitionTimingFunction?: string;
  onTransitionStart?: (event: TransitionEvent) => void;
  onTransitionEnd?: (event: TransitionEvent) => void;
  [prop: string]: any;
}

function CollapsibleContent({
    children,
    expanded,
    style,
    transitionDuration = '.425s',
    transitionTimingFunction = 'ease-in-out',
    onTransitionStart,
    onTransitionEnd,
    ...others
}: CollapsibleContentProps) {
    const contentContainerRef = useRef<HTMLDivElement>(null);
    const [status, setStatus] = useState(expanded ? STATUS.EXPANDED : STATUS.COLLAPSED);
    const { scrollHeight } = useScrollHeight(contentContainerRef, {
        onTransitionStart,
        onTransitionEnd
    });
    let transitionStyles: React.CSSProperties;
    switch (status) {
        case STATUS.EXPANDED:
            transitionStyles = { maxHeight: '100vh', transitionDuration: '.001s' };
            break;
        case STATUS.PRE_COLLAPSED:
            transitionStyles = { maxHeight: scrollHeight, transitionDuration: '.001s' };
            break;
        case STATUS.PRE_EXPANDED:
            transitionStyles = { maxHeight: scrollHeight };
            break;
        case STATUS.COLLAPSED:
            transitionStyles = { maxHeight: 0 };
            break;
        default:
            transitionStyles = { maxHeight: scrollHeight, transitionDuration: '.001s' };
    }

    useEffect(() => {
        if (expanded) {
            if (status === STATUS.COLLAPSED) {
                setStatus(STATUS.PRE_EXPANDED);
            } else if (status === STATUS.PRE_EXPANDED) {
                setTimeout(() => setStatus(STATUS.EXPANDED), 800);
            }
        } else if (!expanded) {
            if (status === STATUS.EXPANDED) {
                setStatus(STATUS.PRE_COLLAPSED);
            } else if (status === STATUS.PRE_COLLAPSED) {
                setTimeout(() => setStatus(STATUS.COLLAPSED), 100);
            }
        }
    }, [expanded, status]);

    return (
        <div
            {...others}
            style={{
                overflow: 'hidden',
                transitionProperty: 'max-height',
                transitionTimingFunction,
                transitionDuration,
                ...transitionStyles,
                ...style
            }}
            ref={contentContainerRef}
        >
            {children}
        </div>
    );
}

export default CollapsibleContent;
