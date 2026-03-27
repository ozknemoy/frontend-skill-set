import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ArticleService } from './services/article.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  providers: [ArticleService],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
