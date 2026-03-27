import { inject, Pipe } from '@angular/core';
import { Article } from '../models/article.model';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ANNOTATION_CSS_CLASS, ANNOTATION_ID } from '../components/article-detail/article-detail.const';

@Pipe({
  name: 'articleContent',
})
export class ArticleContentPipe {
  private sanitizer = inject(DomSanitizer);

  transform(article: Article): SafeHtml {
    if (!article) return '';

    let content = article.content;
    const sortedAnnotations = [...article.annotations].sort((a, b) => b.startOffset - a.startOffset);

    let html = content;
    for (const ann of sortedAnnotations) {
      const before = html.substring(0, ann.startOffset);
      const highlighted = `<span
        class="${ANNOTATION_CSS_CLASS}"
        ${ANNOTATION_ID}="${ann.id}"
        style="border-bottom-color: ${ann.color}; background-color: ${ann.color}40;"
      >${html.substring(ann.startOffset, ann.endOffset)}</span>`;
      const after = html.substring(ann.endOffset);
      html = before + highlighted + after;
    }

    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
