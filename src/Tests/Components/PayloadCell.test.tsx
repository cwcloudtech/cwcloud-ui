import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import GlobalContext from '../../Context/GlobalContext';
import PayloadCell from '../../Components/PayloadCell/PayloadCell';
import { payloadPreview, payloadText } from '../../utils/payload';

const show = (props: any) => render(
    <GlobalContext.Provider value={{ counterpart: (key: string) => key } as any}>
        <PayloadCell {...props} />
    </GlobalContext.Provider>
);

describe('PayloadCell', () => {
    it('copies the whole payload, even when the preview is cut', () => {
        const writeText = jest.fn(() => Promise.resolve());
        Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
        const value = { data: 'x'.repeat(20000) };
        show({ value });
        fireEvent.click(screen.getByTestId('ContentCopyOutlinedIcon'));
        expect(writeText).toHaveBeenCalledWith(JSON.stringify(value));
    });

    it('shows the indented JSON in the tooltip', async () => {
        show({ value: '{"a":1}' });
        fireEvent.mouseOver(screen.getByText('{"a":1}'));
        expect((await screen.findByRole('tooltip')).textContent).toBe('{\n  "a": 1\n}');
    });

    it('has nothing to copy without a payload', () => {
        show({ value: null, emptyLabel: 'not known' });
        expect(screen.getByText('not known')).toBeInTheDocument();
        expect(screen.queryByTestId('ContentCopyOutlinedIcon')).toBeNull();
    });
});

describe('payload', () => {
    it('keeps a text as is and cuts a huge one', () => {
        expect(payloadText([{ key: 'a' }])).toBe('[{"key":"a"}]');
        expect(payloadPreview('plain text')).toBe('plain text');
        expect(payloadPreview('12345678901234567890')).toBe('12345678901234567890');
        expect(payloadPreview('abcdef', 3)).toBe('abc...');
    });
});
