import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { AssetManagementState } from '../../../asset-management.state';

@Component({
  selector: 'app-asset-list',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './asset-list.component.html',
  styleUrl: './asset-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AssetListComponent {
  readonly s = inject(AssetManagementState);
}
