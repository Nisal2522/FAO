import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AssetManagementState } from '../../../asset-management.state';

@Component({
  selector: 'app-log-entry',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './log-entry.component.html',
  styleUrl: './log-entry.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LogEntryComponent {
  readonly s = inject(AssetManagementState);
}
