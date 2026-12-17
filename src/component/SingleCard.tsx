import { Button, Card, Col } from "react-bootstrap";
import { useNavigate } from "react-router";
import type { Article } from "../api/fetchArticles";

interface SingleCardProps {
  article: Article;
}

export function SingleCard({ article }: SingleCardProps) {
 const navigate = useNavigate()
  return (
    <Col>
      <Card className="h-100">
        {article.image_url && (
          <Card.Img
            variant="top"
            src={article.image_url}
            alt={article.title}
            style={{ height: "190px", objectFit: "cover" }}
          />
        )}
        <Card.Body className="d-flex flex-column">
          <small className="text-muted mb-1">{article.news_site}</small>
          <Card.Title className="fs-6">{article.title}</Card.Title>
          <Card.Text className="text-muted small flex-grow-1">
            {article.summary}
          </Card.Text>

          <div className="d-flex gap-2 mt-auto pt-2">
            <Button
              href={article.url}
              target="_blank"
              rel="noreferrer"
              variant="outline-primary"
              size="sm"
            >
              Leggi articolo
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate(`/article/${article.id}`)}
            >
              Dettagli
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}