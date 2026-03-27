import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { Annotation } from '../../models/article.model';

@Component({
  selector: 'app-annotation-tooltip',
  styleUrl: './annotation-tooltip.css',
  templateUrl: './annotation-tooltip.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnnotationTooltip {
  annotation = input<Annotation | null>(null);
  position = input<{ x: number; y: number }>({ x: 0, y: 0 });
}
