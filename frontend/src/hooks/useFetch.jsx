import { useState, useEffect } from "react";

const useFetch = (url) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw Error("Could not fetch the data");
                }
                return response.json();
            })
            .then(data => {
                setData(data);
                setLoading(false);
                setError("");
            })
            .catch(err => {
                setLoading(false);
                setError(err.message);
            });
    }, [url]);

    return { data, loading, error };
}

export default useFetch;
