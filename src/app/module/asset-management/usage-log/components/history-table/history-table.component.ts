import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { UiAutocompleteComponent } from '@/app/common-component/ui-autocomplete/ui-autocomplete.component';
import { AssetManagementState } from '../../../asset-management.state';
import { LogEntryComponent } from '../log-entry/log-entry.component';

@Component({
  selector: 'app-history-table',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatTableModule, UiAutocompleteComponent, LogEntryComponent],
  templateUrl: './history-table.component.html',
  styleUrl: './history-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HistoryTableComponent {
  readonly s = inject(AssetManagementState);
}
