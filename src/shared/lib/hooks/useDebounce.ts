import { useCallback, useRef } from 'react';
import type { RefObject } from 'react';

export function useDebounce(callback: (...args: any[]) => void, delay: number) {
    const timer = useRef(null) as RefObject<any>;

    return useCallback((...args: any[]) => {
        if (timer.current) {
            clearTimeout(timer.current);
        }
        timer.current = setTimeout(() => {
            callback(...args);
        }, delay);
    }, [callback, delay]);
}