import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AssetManagementState } from '../asset-management.state';

@Component({
  selector: 'app-asset-management-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  providers: [AssetManagementState],
  templateUrl: './asset-management-shell.component.html',
  styleUrl: './asset-management-shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AssetManagementShellComponent {}
