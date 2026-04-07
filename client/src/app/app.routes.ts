import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Indices } from './pages/indices/indices';
import { News } from './pages/news/news';
import { StockDetail } from './pages/stock-detail/stock-detail';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    { path: '', component: Dashboard },
    { path: 'stock/:symbol', component: StockDetail },
    { path: 'indices', component: Indices },
    { path: 'news', component: News },
    { path: '**', component: NotFound },
];
