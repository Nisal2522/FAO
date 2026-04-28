import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { USAGE_LOG_ROUTES } from './usage-log.routes';

@NgModule({
  imports: [RouterModule.forChild(USAGE_LOG_ROUTES)]
})
export class UsageLogModule {}
