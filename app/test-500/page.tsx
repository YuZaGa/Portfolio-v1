"use client";

import { useEffect } from "react";

export default function Test500Page() {
    useEffect(() => {
        // Throw an error after component mounts to trigger the Error Boundary
        throw new Error("This is a simulated 500 Internal Server Error for testing purposes.");
    }, []);

    return null; // Will never render successfully
}
