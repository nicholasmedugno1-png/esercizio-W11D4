import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { Article } from "../api/fetchArticles";
import { MyFetch } from "../api/MyFetch";
import DetArticle from "../component/DetArticle";

const DetPage = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadArticle() {
      if (!id) {
        setError("ID articolo mancante.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const data = await MyFetch<Article>({
          baseUrl: "https://api.spaceflightnewsapi.net/v4",
          endpoint: `articles/${id}/`,
        });
        setArticle(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Errore durante il caricamento dell'articolo."
        );
      } finally {
        setLoading(false);
      }
    }

    loadArticle();
  }, [id]);

  if (loading) return <p>Caricamento...</p>;
  if (error) return <p>{error}</p>;
  if (!article) return <p>Articolo non trovato.</p>;

  return <DetArticle article={article} />;
};

export default DetPage;