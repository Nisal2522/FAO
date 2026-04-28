import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { UiAutocompleteComponent } from '@/app/common-component/ui-autocomplete/ui-autocomplete.component';
import { AssetManagementState } from '../../../asset-management.state';
import { AssetListComponent } from '../asset-list/asset-list.component';

@Component({
  selector: 'app-inventory-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, UiAutocompleteComponent, AssetListComponent],
  templateUrl: './inventory-dashboard.component.html',
  styleUrl: './inventory-dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InventoryDashboardComponent {
  readonly s = inject(AssetManagementState);
}
