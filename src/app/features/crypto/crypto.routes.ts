import { Routes } from '@angular/router';
import { CryptoDashboardComponent } from './components/crypto-dashboard/crypto-dashboard';

// Exportamos un array de rutas simple
export const CRYPTO_ROUTES: Routes = [
  { path: '', component: CryptoDashboardComponent }
];