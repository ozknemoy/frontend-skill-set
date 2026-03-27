import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ArticleService } from '../../services/article.service';
import { FormsModule } from '@angular/forms';
import { Article } from '../../models/article.model';

@Component({
  selector: 'app-article-editor',
  imports: [FormsModule, RouterLink],
  styleUrl: './article-editor.css',
  templateUrl: './article-editor.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArticleEditor implements OnInit {
  private articleService = inject(ArticleService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  title = '';
  content = '';
  isEdit = false;
  articleId: string | null = null;
  article: Article | undefined

  ngOnInit() {
    this.articleId = this.route.snapshot.paramMap.get('id');
    if (this.articleId) {
      const article = this.articleService.getArticle(this.articleId);
      if (article) {
        this.article = article
        this.title = article.title;
        this.content = article.content;
        this.isEdit = true;
      } else {
        this.router.navigate(['/']);
      }
    }
  }

  save() {
    if (!this.title || !this.content) return;

    if (this.isEdit && this.articleId) {
      this.articleService.updateArticle(this.articleId, this.title, this.content);
    } else {
      this.articleService.addArticle(this.title, this.content);
    }
    this.router.navigate(['/']);
  }
}
