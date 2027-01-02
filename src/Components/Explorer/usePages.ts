import { useCallback, useEffect, useRef, useState } from 'react';
import axios from '../../utils/axios';

//? the pages of a list of the API, one after the other. Without url, there's nothing to ask
export default function usePages<T>(url: string | null, params: Record<string, string>) {
    const [items, setItems] = useState<T[]>([])
    const [next, setNext] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)
    const turn = useRef(0) //? the answers of the former lists are dropped
    const query = JSON.stringify(params)

    const load = useCallback((cursor: string | null) => {
        if (!url) return
        const current = ++turn.current
        setLoading(true)
        if (!cursor) {
            setItems([])
            setNext(null)
        }
        axios.get(url, { params: { ...JSON.parse(query), ...(cursor ? { cursor } : {}) } })
            .then(res => {
                if (current !== turn.current) return
                setItems(before => cursor ? [...before, ...res.data.items] : res.data.items)
                setNext(res.data.next)
            })
            .catch(() => { }) //? the message is already displayed
            .finally(() => current === turn.current && setLoading(false))
    }, [url, query])

    useEffect(() => {
        load(null)
        //? it's a counter, not a node: its latest value is the one to change
        // eslint-disable-next-line react-hooks/exhaustive-deps
        return () => { turn.current++ }
    }, [load])

    return { items, next, loading, more: () => load(next), reload: () => load(null) }
}
