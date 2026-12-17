import { Button, Card } from "react-bootstrap";
import { Link } from "react-router";
import type { Article } from "../api/fetchArticles";

interface DetArticleProps {
    article : Article;
}


export function DetArticle ({ article} : DetArticleProps) {
    return (
        <Card className="shadow-sm">
      {article.image_url && (
        <Card.Img
          variant="top"
          src={article.image_url}
          alt={article.title}
          style={{ maxHeight: "420px", objectFit: "cover" }}
        />
      )}

      <Card.Body>
        <small className="text-muted d-block mb-1">{article.news_site}</small>
        <Card.Title as="h1" className="mb-3">
          {article.title}
        </Card.Title>
        <Card.Subtitle className="mb-3 text-muted">
          Pubblicato il{" "}
          {new Date(article.published_at).toLocaleDateString("it-IT")}
        </Card.Subtitle>
        <Card.Text className="fs-5">{article.summary}</Card.Text>

        <div className="d-flex flex-wrap gap-2 mt-4">
          <Button
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
          >
            Leggi fonte originale
          </Button>
          <Link to="/" className="text-decoration-none">
            <Button variant="outline-secondary">Torna alle notizie</Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
    )
}

export default DetArticle