import { useEffect, useRef } from 'react';
import { addClassToElementTemporarily } from './utils';

// Allow access to previous state
function usePrevious<T>(value: T): T | undefined {
    const ref = useRef<T>();
    useEffect(() => {
        ref.current = value;
    });
    return ref.current;
}

// If value changes, apply className to element identified by selector, and remove class after specified delay
function useTemporarilyHighlightChange(
    selector: string,
    className: string,
    delayBeforeRemovingClass: number,
    newValue: string
): void {
    const prevValue = usePrevious(newValue);

    useEffect(() => {
        function valueHasChanged() {
            return prevValue !== undefined && newValue !== prevValue;
        }
        if (valueHasChanged()) {
            addClassToElementTemporarily(
                selector,
                className,
                delayBeforeRemovingClass
            );
        }
    });
}

export { usePrevious, useTemporarilyHighlightChange };
