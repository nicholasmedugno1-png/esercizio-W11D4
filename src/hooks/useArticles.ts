import { useEffect, useState } from "react";
import { fetchArticles, type Article } from "../api/fetchArticles";

export function useArticles(search = "") {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function MyLoad() {
            setLoading(true);
            setError(null);

            try {
                const items = await fetchArticles(search);
                setArticles(items);
            } catch (err) {
                err instanceof Error
                    ? setError(err.message)
                    : setError("Errore durante il caricamento delle notizie.");
            } finally {
                setLoading(false);
            }
        }

        MyLoad();
    }, [search]);

    return { articles, loading, error };
}