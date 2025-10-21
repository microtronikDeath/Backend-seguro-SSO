import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    // Ahora cargamos el archivo de rutas, no el módulo
    loadChildren: () => import('./features/auth/auth.routes').then(r => r.AUTH_ROUTES)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    // Ahora cargamos el archivo de rutas, no el módulo
    loadChildren: () => import('./features/crypto/crypto.routes').then(r => r.CRYPTO_ROUTES)
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];