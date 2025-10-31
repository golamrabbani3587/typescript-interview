// src/utils/helpers.ts

// 🔹 Type alias for a reusable callback type
export type LoggerFn = (message: string) => void;

// 🔹 Example higher-order function (takes a function and returns another)
export function withLogging<T extends (...args: any[]) => any>(
    fn: T,
    logger: LoggerFn = console.log
): (...args: Parameters<T>) => ReturnType<T> {
    return (...args) => {
        logger(`Called with args: ${JSON.stringify(args)}`);
        return fn(...args);
    };
}
