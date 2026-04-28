import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { INVENTORY_ROUTES } from './inventory.routes';

@NgModule({
  imports: [RouterModule.forChild(INVENTORY_ROUTES)]
})
export class InventoryModule {}
