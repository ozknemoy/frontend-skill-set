import { Component, input, output, signal, model, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewAnnotation } from '../../models/article.model';

@Component({
  selector: 'app-annotation-dialog',
  styleUrl: './annotation-dialog.css',
  templateUrl: './annotation-dialog.html',
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnnotationDialog {
  selectedText = input.required<string>();
  save = output<NewAnnotation>();
  cancel = output<void>();
  note = model('');
  colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#71717a'];
  selectedColor = signal(this.colors[0]);

  onSave() {
    if (this.note()) {
      this.save.emit({ note: this.note().trim(), color: this.selectedColor() });
    }
  }
}
