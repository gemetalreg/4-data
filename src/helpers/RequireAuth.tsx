import type React from "react";
import { Navigate } from "react-router-dom";

export function RequireAuth({children}: {children: React.ReactNode} ) {
    const jwt = localStorage.getItem("jwt");

    if(!jwt) {
        return <Navigate to="/login" replace={true} / >
    }

    return children;
}