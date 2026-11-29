import { useState, useEffect, useCallback, useRef } from "react";
import { getRecommendations } from "../services/recommendationApi";

export function useRecommendations() {

    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [hasFetched, setHasFetched] = useState(false);

    const requestRef = useRef(null);

    const refreshRecommendations = useCallback(async() => {

        requestRef.current?.abort();

        const controller = new AbortController();
        requestRef.current = controller;

        setLoading(true);
        setError(null);

        try {
            const data = await getRecommendations(controller.signal);

            if (!controller.signal.aborted) {
                setRecommendations(data);
                setHasFetched(true);
            }

        } catch (err) {

            if (!controller.signal.aborted) {
                setError(err.message);
            }
 
       } finally {

            if (!controller.signal.aborted) {
                setLoading(false);
            }

       }

    }, []);

    return {
        recommendations,
        loading,
        error,
        hasFetched,
        refreshRecommendations
    }

}