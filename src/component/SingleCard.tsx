import { Button, Card, Col } from "react-bootstrap";
import type { Article } from "../api/fetchArticles";

interface SingleCardProps {
    article: Article;
}

export function SingleCard({article}: SingleCardProps) {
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
          <Button
            href={article.url}
            target="_blank"
            rel="noreferrer"
            variant="outline-primary"
            size="sm"
            className="mt-2 align-self-start"
          >
            Leggi articolo
          </Button>
        </Card.Body>
      </Card>
    </Col>
    )
}