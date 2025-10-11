import { Component, ElementRef, inject, signal, OnInit, viewChild } from '@angular/core';
import { DocumentData, AnnotationData } from './document-viewer.model';
import { FilterByPagePipe } from './pipes/filter-by-page.pipe';
import { AnnotationComponent } from './components/annotation/annotation.component';
import { DocumentViewerService } from './services/document-viewer-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-document-viewer',
  templateUrl: './document-viewer.component.html',
  styleUrls: ['./document-viewer.component.scss'],
  imports: [FilterByPagePipe, AnnotationComponent],
  providers: [DocumentViewerService],
})
export default class DocumentViewerComponent implements OnInit {
  private documentService = inject(DocumentViewerService);
  private route = inject(ActivatedRoute);
  doc = signal<DocumentData | null>(null);

  protected zoom = 1;
  protected zoomPercentage = 100;
  protected activeAnnotationId = signal<string | null>(null);
  protected isDirty = false;

  protected readonly maxZoom = 3;
  protected readonly minZoom = 0.5;
  private readonly zoomStep = 0.1;
  private readonly baseWidth = 850;
  private readonly aspectRatio = 1100 / this.baseWidth;
  private readonly pageGap = 32;

  private docViewerEl = viewChild('docViewerEl', { read: ElementRef });

  // todo для больших доков конечно же надо менять на computed. тут немного упростил
  get scaledWidth(): number {
    return this.baseWidth * this.zoom;
  }

  // todo для больших доков конечно же надо менять на computed. тут немного упростил
  get scaledHeight(): number {
    return this.scaledWidth * this.aspectRatio;
  }

  ngOnInit(): void {
    const documentId = this.route.snapshot.paramMap.get('id');
    if (documentId) {
      this.documentService.getDocument(documentId).subscribe((doc) => {
        this.doc.set(doc);
      });
    }
  }

  protected zoomIn(): void {
    this.zoom = Math.min(this.maxZoom, this.zoom + this.zoomStep);
    this.setZoomPercentage();
  }

  protected zoomOut(): void {
    this.zoom = Math.max(this.minZoom, this.zoom - this.zoomStep);
    this.setZoomPercentage();
  }

  protected addAnnotation(): void {
    const docViewerEl = this.docViewerEl()?.nativeElement;
    if (!docViewerEl) return;

    const doc = this.doc()!;

    const scrollLeft = docViewerEl.scrollLeft;
    const scrollTop = docViewerEl.scrollTop;
    const viewportWidth = docViewerEl.clientWidth;
    const viewportHeight = docViewerEl.clientHeight;

    const centerX = scrollLeft + viewportWidth / 2;
    const centerY = scrollTop + viewportHeight / 2;

    const pageWithGapHeight = this.scaledHeight + this.pageGap;
    const pageIndex = Math.max(
      0,
      Math.min(Math.floor(centerY / pageWithGapHeight), doc.pages.length - 1),
    );

    const yOnPage = centerY - pageIndex * pageWithGapHeight;
    const containerWidth = Math.max(docViewerEl.scrollWidth, viewportWidth);
    const pageXOffset = (containerWidth - this.scaledWidth) / 2;

    const xOnPage = centerX - pageXOffset;

    const newAnnotation: AnnotationData = {
      id: `a-${Date.now()}`,
      pageNumber: doc.pages[pageIndex].number,
      x: (xOnPage / this.scaledWidth) * 100,
      y: (yOnPage / this.scaledHeight) * 100,
      text: 'Новая заметка',
    };

    this.updateAnnotation(doc.annotations.concat(newAnnotation));
    this.activeAnnotationId.set(newAnnotation.id);
    this.isDirty = true;
  }

  protected updateAnnotation(annotations: AnnotationData[]): void {
    this.doc.set({
      ...this.doc()!,
      annotations,
    });
  }

  protected deleteAnnotation(): void {
    const activeAnnotationId = this.activeAnnotationId();
    this.updateAnnotation(this.doc()!.annotations.filter((a) => a.id !== activeAnnotationId));
    this.activeAnnotationId.set(null);
    this.isDirty = true;
  }

  protected editAnnotation(updatedAnnotation: AnnotationData): void {
    const doc = this.doc()!;

    const index = doc.annotations.findIndex((a) => a.id === updatedAnnotation.id);
    const annotations = doc.annotations;
    annotations[index] = updatedAnnotation;
    this.updateAnnotation(annotations);
    this.isDirty = true;
  }

  protected save(): void {
    console.log(JSON.stringify(this.doc(), null, 2));
    this.isDirty = false;
  }

  protected selectAnnotation(id: string | null): void {
    this.activeAnnotationId.set(id);
  }

  private setZoomPercentage(): void {
    this.zoomPercentage = Math.round(this.zoom * 100);
  }
}
