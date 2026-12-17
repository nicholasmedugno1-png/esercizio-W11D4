import { useState } from "react";
import { Alert, Form, Spinner } from "react-bootstrap";
import { CardList } from "../component/CardList";
import { useArticles } from "../hooks/useArticles";

export function HomePage() {
  const [search, setSearch] = useState("");
  const { articles, loading, error } = useArticles(search);

  const hasSearch = search.trim().length > 0;

  return (
    <>
      <h1 className="mb-2">Benvenuti su Spaceflight News</h1>
      <p className="text-muted mb-1">
        {hasSearch
          ? `Le ultime notizie su "${search.trim()}"`
          : "Ultime notizie"}
      </p>
      {!loading && !error && (
        <p className="text-secondary small mb-4">
          {articles.length === 1
            ? "1 notizia trovata"
            : `${articles.length} notizie trovate`}
        </p>
      )}

      <Form.Control
        type="search"
        placeholder="Cerca notizie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4"
      />

      {loading && (
        <div className="text-center my-5">
          <Spinner animation="border" role="status" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && <CardList articles={articles}
  loading={loading}
  error={error} />}
    </>
  );
}

export default HomePage