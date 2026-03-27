import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Annotation, Article } from '../models/article.model';
import { INITIAL_ARTICLES } from '../constants/initial-articles.const';

@Injectable()
export class ArticleService {
  private readonly STORAGE_KEY = 'text_annotator_articles';
  private platformId = inject(PLATFORM_ID);
  articles = signal<Article[]>([]);

  loadArticleList() {
    this.articles.set(this.loadArticles());
  }

  private loadArticles(): Article[] {
    if (!isPlatformBrowser(this.platformId)) return [];
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }

      this.saveArticles(INITIAL_ARTICLES);
      return INITIAL_ARTICLES;
    } catch (e) {
      console.error('Не удалось загрузить статьи из localStorage', e);
      return [];
    }
  }

  private saveArticles(articles: Article[]) {
    this.articles.set(articles);
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(articles));
      } catch (e) {
        console.error('Failed to save articles to localStorage', e);
      }
    }
  }

  getArticle(id: string): Article | undefined {
    return this.loadArticles().find((a) => a.id === id);
  }

  addArticle(title: string, content: string) {
    const newArticle: Article = {
      id: this.generateId(),
      title,
      content,
      createdAt: Date.now(),
      annotations: [],
    };
    this.saveArticles([...this.articles(), newArticle]);
    return newArticle;
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2);
  }

  updateArticle(id: string, title: string, content: string) {
    const updated = this.articles().map((a) => (a.id === id ? { ...a, title, content } : a));
    this.saveArticles(updated);
  }

  deleteArticle(id: string) {
    this.saveArticles(this.articles().filter((a) => a.id !== id));
  }

  addAnnotation(articleId: string, annotation: Omit<Annotation, 'id'>) {
    const updated = this.articles().map((a) => {
      if (a.id === articleId) {
        return {
          ...a,
          annotations: [...a.annotations, { ...annotation, id: this.generateId() }],
        };
      }
      return a;
    });
    this.saveArticles(updated);
  }

  deleteAnnotation(articleId: string, annotationId: string) {
    const updated = this.articles().map((a) => {
      if (a.id === articleId) {
        return {
          ...a,
          annotations: a.annotations.filter((ann) => ann.id !== annotationId),
        };
      }
      return a;
    });
    this.saveArticles(updated);
  }
}
