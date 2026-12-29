import React, { useState, useEffect } from "react";
import axios from "axios";

const ProtectedRoute = ({ children }) => {

    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {

        axios.get("https://trade-axis-backend.vercel.app/verify", {
            withCredentials: true
        })
            .then((res) => {

                if (res.data.success) {
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }

            })
            .catch(() => {
                setIsAuthenticated(false);
            });

    }, []);

    if (isAuthenticated === null) {
        return <h3>Loading...</h3>;
    }

    if (isAuthenticated === false) {
        window.location.replace(
            "https://trade-axis-frontend-omega.vercel.app/login"
        );
        return null;
    }

    return children;
};

export default ProtectedRoute;