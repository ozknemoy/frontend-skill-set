import {
  Component,
  ElementRef,
  inject,
  signal,
  effect,
  viewChild,
  OnInit,
  input,
  output,
  computed,
} from '@angular/core';
import { AnnotationData } from './annotation.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'annotation',
  templateUrl: './annotation.component.html',
  imports: [FormsModule],
  styleUrls: ['./annotation.component.scss'],
  host: {
    '[style.left.px]': 'leftPx()',
    '[style.top.px]': 'topPx()',
    '[class.active]': 'isActive()',
    '[attr.title]': "'Двойной клик для редактирования'",
    '(mousedown)': 'handleMouseDown($event)',
    '(mousemove)': 'handleMouseMove($event)',
    '(mouseup)': 'handleMouseUp()',
    '(dblclick)': 'handleDoubleClick($event)',
    '(click)': '$event.stopPropagation()',
  },
})
export class AnnotationComponent implements OnInit {
  annotation = input.required<AnnotationData>();
  pageWidth = input.required<number>();
  pageHeight = input.required<number>();
  isActive = input.required<boolean>();
  updateAnnotation = output<AnnotationData>();
  activateAnnotation = output<string | null>();

  protected leftPx = computed(() => (this.annotation().x / 100) * this.pageWidth() - 8);
  protected topPx = computed(() => (this.annotation().y / 100) * this.pageHeight() - 8);
  protected isEditing = signal(true);
  protected editedText: string = '';

  private textarea = viewChild('textarea', { read: ElementRef });
  private isDragging = false;
  private dragStartOffset = { x: 0, y: 0 };
  private hostEl: HTMLDivElement = inject(ElementRef<HTMLDivElement>).nativeElement;

  constructor() {
    effect(() => {
      if (this.isEditing()) {
        this.textarea()?.nativeElement.focus();
      }
    });
  }

  ngOnInit(): void {
    this.editedText = this.annotation().text;
  }

  protected handleMouseDown(event: MouseEvent): void {
    if (this.isEditing() || !this.hostEl) return;

    this.activateAnnotation.emit(this.annotation().id);
    this.isDragging = true;

    const rect = this.hostEl.getBoundingClientRect();

    this.dragStartOffset.x = event.clientX - rect.left;
    this.dragStartOffset.y = event.clientY - rect.top;
    event.stopPropagation();
  }

  protected handleMouseMove(event: MouseEvent): void {
    if (!this.isDragging || !this.hostEl || this.isEditing()) return;

    event.preventDefault();

    const parentRect = this.hostEl.parentElement?.getBoundingClientRect();
    if (!parentRect) return;

    let newX = event.clientX - parentRect.left - this.dragStartOffset.x;
    let newY = event.clientY - parentRect.top - this.dragStartOffset.y;

    newX = Math.max(0, Math.min(newX, this.pageWidth() - this.hostEl.offsetWidth));
    newY = Math.max(0, Math.min(newY, this.pageHeight() - this.hostEl.offsetHeight));

    this.hostEl.style.left = `${(newX / this.pageWidth()) * 100}%`;
    this.hostEl.style.top = `${(newY / this.pageHeight()) * 100}%`;
  }

  protected handleMouseUp(): void {
    if (!this.isDragging || !this.hostEl) return;

    this.isDragging = false;

    const newXPercent = parseFloat(this.hostEl.style.left);
    const newYPercent = parseFloat(this.hostEl.style.top);

    this.updateAnnotation.emit({
      ...this.annotation(),
      x: newXPercent,
      y: newYPercent,
    });
  }

  protected handleDoubleClick(event: MouseEvent): void {
    event.stopPropagation();
    this.isEditing.set(true);
  }

  protected handleBlur(): void {
    this.isEditing.set(false);
    this.activateAnnotation.emit(null);
    this.updateAnnotation.emit({ ...this.annotation(), text: this.editedText });
  }
}
