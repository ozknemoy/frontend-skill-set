import { Component } from '@angular/core';

@Component({
  selector: 'app-tractor-field',
  template: `
    <div class="wrapper">
      <div class="panel">
        <div>Собрано сена: {{ collected }}</div>
        <button type="button" (click)="resetGame()">Новая игра</button>
      </div>

      <div class="grid">
        @for (cell of cells; track i; let i = $index) {
          @let isTractorCell = i === currentCell;
          @let hasHay = cell;
          <div
            class="cell"
            [class.hay]="hasHay"
            [class.tractor]="isTractorCell"
          >
            @if (isTractorCell) {
              🚜

            } @else if (hasHay) {
              🌿
            }
          </div>
        }

      </div>
    </div>
  `,
  styles: [
    `
      .wrapper {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 16px;
        width: max-content;
      }

      .panel {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
        font-size: 16px;
        font-weight: 600;
      }

      .panel button {
        padding: 8px 12px;
        border: 1px solid #999;
        border-radius: 8px;
        background: #fff;
        cursor: pointer;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(15, 44px);
        grid-template-rows: repeat(15, 44px);
        gap: 2px;
        padding: 2px;
        background: #5d4037;
        border: 2px solid #5d4037;
        width: max-content;
      }

      .cell {
        width: 44px;
        height: 44px;
        background: #c8e6a0;
        display: flex;
        align-items: center;
        justify-content: center;
        user-select: none;
      }

      .cell.hay {
        background: darken(#c8e6a0, 20);
      }

      .cell.tractor {
        background: darken(#c8e6a0, 30);
      }

      .hay-icon {
        font-size: 20px;
      }
    `,
  ],
  host: {
    '(window:keydown)': 'handleKeyDown($event)'
  }
})
export default class TractorFieldComponent {
  readonly size = 15;
  readonly cells = Array.from({ length: Math.pow(this.size, 2) });
  currentCell = 0;
  collected = 0;

  ngOnInit() {
    this.generateHay();
    console.log(this.cells);
  }

  handleKeyDown(event: KeyboardEvent): void {
    event.preventDefault();

    switch (event.key) {
      case 'ArrowUp':
        if (this.currentCell - this.size >= 0) {
          this.currentCell -= this.size;
        }
        break;
      case 'ArrowDown':
        if (this.currentCell + this.size < this.size * this.size) {
          this.currentCell += this.size;
        }
        break;
      case 'ArrowLeft':
        if (this.currentCell % this.size !== 0) {
          this.currentCell -= 1;
        }
        break;
      case 'ArrowRight':
        if ((this.currentCell + 1) % this.size !== 0) {
          this.currentCell += 1;
        }
        break;
      default:
        return;
    }

    this.collectHayIfNeeded();
  }

  resetGame(): void {
    this.generateHay();
    this.collected = 0;
  }


  private collectHayIfNeeded(): void {
    if(this.cells[this.currentCell]) {
      this.cells[this.currentCell] = false;
      this.collected++
    }
  }

  private generateHay(): void {

    const result = new Set<number>();

    while (result.size < this.size) {
      const num = Math.floor(Math.random() * (this.size * this.size));
      if(num !== 0) {
        result.add(num) ;
      }
    }
    result.forEach((val) => {
      this.cells[val] = true;
    });
  }

}
