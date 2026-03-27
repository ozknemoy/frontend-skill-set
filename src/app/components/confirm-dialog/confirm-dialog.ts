import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialog {
  title = input.required<string>();
  message = input.required<string>();
  confirmText = input<string>('Подтвердить');
  cancelText = input<string>('Отмена');

  confirm = output<void>();
  cancel = output<void>();
}
