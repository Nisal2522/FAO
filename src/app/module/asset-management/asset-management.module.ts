import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ASSET_MANAGEMENT_ROUTES } from './asset-management.routes';

@NgModule({
  imports: [RouterModule.forChild(ASSET_MANAGEMENT_ROUTES)]
})
export class AssetManagementModule {}
