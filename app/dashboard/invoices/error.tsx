'use client';
import { useEffect } from "react";
// this file can be used to define a UI boundary for a route segment
// serves as a catch-all for unexpeted errors and allows you to display a fallback UI to users
export default function Error({
    error, 
    reset,
}:{
    error: Error & {digest?: string};
    reset: () => void
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="flex h-full flex-col items-center justify-center">
            <h2 className="text-center">Something went wrong!</h2>
            <button className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
                    // attempt to recover by trying to re-render the invoices route
                    onClick={() => reset}>
                Try again
            </button>
        </main>
    );
}