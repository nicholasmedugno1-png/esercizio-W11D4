import { MyFetch } from "./Myfetch";
import { SPACEFLIGHT_API_BASE_URL } from "./config";

export interface Article {
    id: number;
    title: string;
    url: string;
    image_url: string | null;
    news_site: string;
    summary: string;
    published_at: string;
}

interface ArticlesResponse {
    results: Article[]
}

export async function fetchArticles(search = "") : Promise<Article[]> {
    const clean = search.trim();
    const endpoint = clean 
    ? `articles/?search=${encodeURIComponent(clean)}&limit=12`
    : "articles/?limit=12";
    const data = await MyFetch<ArticlesResponse>({
        baseUrl: SPACEFLIGHT_API_BASE_URL,
        endpoint,
    });

    return data.results ?? []
}