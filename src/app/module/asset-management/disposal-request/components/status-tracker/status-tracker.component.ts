import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { UiAutocompleteComponent } from '@/app/common-component/ui-autocomplete/ui-autocomplete.component';
import { AssetManagementState } from '../../../asset-management.state';
import { RequestFormComponent } from '../request-form/request-form.component';

@Component({
  selector: 'app-status-tracker',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatTableModule, UiAutocompleteComponent, RequestFormComponent],
  templateUrl: './status-tracker.component.html',
  styleUrl: './status-tracker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusTrackerComponent {
  readonly s = inject(AssetManagementState);
}
