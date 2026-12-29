import React, { useEffect, useState } from "react";
import axios from "axios";

const GuestRoute = ({ children }) => {

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {

        axios.get(
            "https://trade-axis-backend.vercel.app/check-session",
            { withCredentials: true }
        )
        .then((res) => {

            if (res.data.success) {

                window.location.replace(
                    "https://trade-axis-dashboard.vercel.app"
                );

            } else {
                setLoading(false);
            }

        })
        .catch((error) => {

            if (error.response?.status !== 401) {
                setError(true);
            }

            setLoading(false);

        });

    }, []);

    if (loading) return null;

    if (error) {
        return <p>Unable to verify session. Please refresh.</p>;
    }

    return children;
};

export default GuestRoute;