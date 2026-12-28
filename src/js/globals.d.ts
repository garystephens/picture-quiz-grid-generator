declare module '*.css';
declare module '*.scss';

declare function gtag(
    command: 'event',
    action: string,
    parameters: Record<string, string | number>
): void;
