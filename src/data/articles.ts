import articlesData from "../content/articles.json";

export interface Article {
  title: string;
  titleEn: string;
  source: string;
  sourceEn?: string;
  year?: number;
  url?: string;
}

export const pressArticles: Article[] = articlesData.press;

export const journalPublications: Article[] = articlesData.journal;

export const journalPublicationsUrl = articlesData.journalUrl;
