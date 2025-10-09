import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NgTemplateOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected links = [
    { title: 'Typescript', link: 'typescript' },
    { title: 'Angular', link: 'angular' },
    {
      title: 'Prompt and best practices for AI',
      link: 'https://angular.dev/ai/develop-with-ai',
    },
    { title: 'CLI Docs', link: 'https://angular.dev/tools/cli' },
  ];
}
