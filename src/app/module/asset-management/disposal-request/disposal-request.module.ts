import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DISPOSAL_REQUEST_ROUTES } from './disposal-request.routes';

@NgModule({
  imports: [RouterModule.forChild(DISPOSAL_REQUEST_ROUTES)]
})
export class DisposalRequestModule {}
