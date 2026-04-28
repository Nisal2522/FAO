import { Routes } from '@angular/router';
import { AssetManagementShellComponent } from './asset-management-shell/asset-management-shell.component';

export const ASSET_MANAGEMENT_ROUTES: Routes = [
  {
    path: '',
    component: AssetManagementShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'inventory' },
      { path: 'inventory', loadChildren: () => import('./inventory/inventory.routes.js').then((m) => m.INVENTORY_ROUTES) },
      { path: 'usage-log', loadChildren: () => import('./usage-log/usage-log.routes.js').then((m) => m.USAGE_LOG_ROUTES) },
      {
        path: 'disposal-request',
        loadChildren: () => import('./disposal-request/disposal-request.routes.js').then((m) => m.DISPOSAL_REQUEST_ROUTES)
      }
    ]
  }
];
