import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleService } from '../../services/article.service';
import { DatePipe } from '@angular/common';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-article-list',
  imports: [DatePipe, RouterLink, ConfirmDialog],
  styleUrl: './article-list.css',
  templateUrl: './article-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArticleList {
  private articleService = inject(ArticleService);
  articles = this.articleService.articles;
  articleToDelete = signal<string | null>(null);

  ngOnInit() {
    this.articleService.loadArticleList();
  }

  requestDelete(id: string) {
    this.articleToDelete.set(id);
  }

  confirmDelete() {
    const id = this.articleToDelete();
    if (id) {
      this.articleService.deleteArticle(id);
      this.articleToDelete.set(null);
    }
  }
}
