import {
  Component,
  inject,
  signal,
  OnInit,
  ElementRef,
  viewChild,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArticleService } from '../../services/article.service';
import { Article, Annotation, NewAnnotation, AnnotationSelectionRange } from '../../models/article.model';
import { AnnotationTooltip } from '../annotation-tooltip/annotation-tooltip';
import { AnnotationDialog } from '../annotation-dialog/annotation-dialog';
import { ArticleContentPipe } from '../../pipes/article-html-content.pipe';
import { ANNOTATION_CSS_CLASS, ANNOTATION_ID } from './article-detail.const';

@Component({
  selector: 'app-article-detail',
  imports: [AnnotationTooltip, AnnotationDialog, RouterLink, ArticleContentPipe],
  styleUrl: './article-detail.css',
  templateUrl: './article-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // не стал делать чрезмерную декомпозицию и оставил логику анатаций textarea в родительском компоненте
  host: {
    '(document:selectionchange)': 'handleSelection()',
  },
})
export class ArticleDetail implements OnInit {
  private articleService = inject(ArticleService);
  private route = inject(ActivatedRoute);
  private contentArea = viewChild<ElementRef>('contentArea');
  private selectionRange = signal<AnnotationSelectionRange | null>(null);
  article = signal<Article | undefined>(undefined);
  selectedText = signal('');
  showAnnotationDialog = signal(false);
  hoveredAnnotation = signal<Annotation | null>(null);
  tooltipPosition = signal({ x: 0, y: 0 });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const article = this.articleService.getArticle(id);
      if (article) {
        this.article.set(article);
      }
    }
  }

  handleSelection() {
    if (this.showAnnotationDialog()) return;

    const selection = window.getSelection();
    const container = this.contentArea()?.nativeElement;

    if (!selection || selection.rangeCount === 0 || selection.isCollapsed || !container) {
      this.selectedText.set('');
      this.selectionRange.set(null);
      return;
    }

    const range = selection.getRangeAt(0);
    if (!container.contains(range.commonAncestorContainer)) {
      this.selectedText.set('');
      this.selectionRange.set(null);
      return;
    }

    const preSelectionRange = range.cloneRange();
    preSelectionRange.selectNodeContents(container);
    preSelectionRange.setEnd(range.startContainer, range.startOffset);

    const start = preSelectionRange.toString().length;
    const text = selection.toString();
    const end = start + text.length;

    const annotations = this.article()?.annotations || [];
    // проверим, выбрали уже аннотированный текст или нет
    const hasOverlap = annotations.some(
      (ann) => Math.max(start, ann.startOffset) < Math.min(end, ann.endOffset),
    );

    if (hasOverlap) {
      this.selectedText.set('');
      this.selectionRange.set(null);
      return;
    }

    this.selectedText.set(text);
    this.selectionRange.set({
      start,
      end,
    });
  }

  // удаление аннотации по двойному клику
  doubleClickOnContent(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (target.classList.contains(ANNOTATION_CSS_CLASS)) {
      const id = target.getAttribute(ANNOTATION_ID);
      if (id) {
        this.deleteAnnotation(id);
        this.hoveredAnnotation.set(null);
      }
    }
  }

  handleMouseOver(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (target.classList.contains(ANNOTATION_CSS_CLASS)) {
      const id = target.getAttribute(ANNOTATION_ID);
      const annotation = this.article()!.annotations.find((a) => a.id === id);
      if (annotation) {
        this.hoveredAnnotation.set(annotation);
        this.tooltipPosition.set({ x: event.clientX, y: event.clientY });
      }
    } else {
      this.hoveredAnnotation.set(null);
    }
  }

  handleMouseMove(event: MouseEvent) {
    if (this.hoveredAnnotation()) {
      this.tooltipPosition.set({ x: event.clientX, y: event.clientY });
    }
  }

  cancelAnnotation() {
    this.showAnnotationDialog.set(false);
    this.selectedText.set('');
    this.selectionRange.set(null);
    window.getSelection()?.removeAllRanges();
  }

  saveAnnotation(data: NewAnnotation) {
    const article = this.article()!;
    const range = this.selectionRange();

    if (!range) return;

    this.articleService.addAnnotation(article.id, {
      startOffset: range.start,
      endOffset: range.end,
      text: this.selectedText(),
      note: data.note,
      color: data.color,
    });

    this.article.set(this.articleService.getArticle(article.id));
    this.cancelAnnotation();
  }

  deleteAnnotation(id: string) {
    const article = this.article()!;
    this.articleService.deleteAnnotation(article.id, id);
    this.article.set(this.articleService.getArticle(article.id));
  }
}
