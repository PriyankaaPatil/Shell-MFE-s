// shell/src/app/app.routes.ts
import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
  },

  {
    path: 'tas',
    loadChildren: () =>
      loadRemoteModule('repoTasMfe', './routes')
      .then((m: any) => m.routes)
      .catch(err => {
        console.error('Failed to load TAS MFE:', err);
        alert('TAS MFE is not available. Please ensure it is running on port 4201.');
        return [];
      })
  },

  {
    path: 'frm',
    loadChildren: () =>
      loadRemoteModule('repoFrmMfe', './routes')
      .then((m: any) => m.routes)
      .catch(err => {
        console.error('Failed to load FRM MFE:', err);
        alert('FRM MFE is not available. Please ensure it is running on port 4202.');
        return [];
      })
  },

  { path: '**', redirectTo: '' }
];
