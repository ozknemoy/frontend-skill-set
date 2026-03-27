import { Routes } from '@angular/router';
import { ArticleList } from './components/article-list/article-list';
import { ArticleEditor } from './components/article-editor/article-editor';
import { ArticleDetail } from './components/article-detail/article-detail';

export const routes: Routes = [
  {
    path: '',
    component: ArticleList,
  },
  {
    path: 'article-new',
    component: ArticleEditor,
  },
  {
    path: 'article-edit/:id',
    component: ArticleEditor,
  },
  {
    path: 'article/:id',
    component: ArticleDetail,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
