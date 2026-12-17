
import { Alert, Row, Spinner } from "react-bootstrap";
import type { Article } from "../api/fetchArticles";
import { SingleCard } from "./SingleCard";

interface CardListProps {
    articles: Article[];
    loading: boolean;
    error: string | null;
    emptyMessage?: string
}

export function CardList({
    articles, loading, error, emptyMessage = "Nessuna notizia trovata"
}: CardListProps) {
    if (loading) {
        return (
            <div className="d-flex align-items-center gap-2 my-4">
                <Spinner animation="border" size="sm" />
                <span>Caricamento notizie...</span>
            </div>
        )
    }

    if(error) {
        return <Alert variant="danger">{error}</Alert>;
    }

    if (articles.length === 0) {
        return <Alert variant="info">{emptyMessage}</Alert>
    }

    return (
        <Row xs={1} md={2} lg={3} className="g-4">
            {articles.map((article) => (
                <SingleCard key={article.id} article={article} />
                ))}
        </Row>
    )
}