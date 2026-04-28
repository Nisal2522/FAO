import { inject, Injectable, computed, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AssetForm, AssetRow, DisposalFormState, DisposalRequestRow, UsageFormState, UsageLogRow } from './asset-management.types';

const DRAWER_ANIM_MS = 200;

const EMPTY_USAGE_FORM: UsageFormState = {
  assetId: '',
  periodStart: '',
  periodEnd: '',
  user: '',
  duration: '',
  purpose: ''
};

const EMPTY_DISPOSAL_FORM: DisposalFormState = {
  assetId: '',
  justification: '',
  disposalMethod: ''
};

const EMPTY_FORM: AssetForm = {
  type: '',
  name: '',
  serialNumber: '',
  acquisitionDate: '',
  acquisitionMethod: '',
  value: '',
  location: '',
  custodian: '',
  assetStatus: '',
  description: ''
};

const INITIAL_USAGE_LOGS: UsageLogRow[] = [
  { id: 'UL-001', assetName: 'Rice Mill Machine', periodStart: '2024-03-20', periodEnd: '2024-03-25', user: 'Sok Pisey', duration: '4 hours', purpose: 'Processing harvest from North Field' },
  { id: 'UL-002', assetName: 'Delivery Truck', periodStart: '2024-03-08', periodEnd: '2024-03-10', user: 'Lim Dara', duration: '8 hours', purpose: 'Transport to market' },
  { id: 'UL-003', assetName: 'Water Pump System', periodStart: '2024-03-15', periodEnd: '2024-03-16', user: 'Chea Sokha', duration: '6 hours', purpose: 'Irrigation support during dry spell at North Field' }
];

const INITIAL_DISPOSAL_REQUESTS: DisposalRequestRow[] = [
  { id: 'DR-001', assetName: 'Old Harvester', justification: 'Equipment is beyond repair and no longer functional', disposalMethod: 'Scrap', submittedDate: '2024-03-20', status: 'Pending' },
  { id: 'DR-002', assetName: 'Weighing Scale (500kg)', justification: 'Calibration failed repeatedly; replacement parts unavailable', disposalMethod: 'Write Off', submittedDate: '2024-03-18', status: 'Pending' },
  { id: 'DR-003', assetName: 'Irrigation Pipeline (500m)', justification: 'Section damaged by flooding; uneconomical to restore full length', disposalMethod: 'Scrap', submittedDate: '2024-03-14', status: 'Approved' }
];

@Injectable()
export class AssetManagementState {
  private readonly fb = inject(FormBuilder);

  readonly inventoryDisplayedColumns: string[] = ['id', 'asset', 'type', 'acquisition', 'value', 'condition', 'assetStatus', 'status', 'actions'];
  readonly usageDisplayedColumns: string[] = ['assetName', 'period', 'user', 'duration', 'purpose', 'actions'];
  readonly disposalDisplayedColumns: string[] = ['requestId', 'assetName', 'disposalMethod', 'submittedDate', 'status', 'actions'];

  readonly exportMenuOpen = signal(false);
  readonly showAddModal = signal(false);
  readonly addModalVisible = signal(false);
  readonly editingAsset = signal<string | null>(null);
  readonly assetForm = this.fb.nonNullable.group({
    type: ['', Validators.required],
    name: ['', Validators.required],
    serialNumber: ['', Validators.required],
    acquisitionDate: ['', Validators.required],
    acquisitionMethod: ['', Validators.required],
    value: ['', Validators.required],
    location: ['', Validators.required],
    custodian: ['', Validators.required],
    assetStatus: ['', Validators.required],
    description: ['', Validators.required]
  });
  readonly inventorySearch = signal('');

  readonly showConditionModal = signal(false);
  readonly conditionForm = this.fb.nonNullable.group({
    assetId: [''],
    rating: ['']
  });

  readonly usageDrawerOpen = signal(false);
  readonly usageDrawerVisible = signal(false);
  readonly usageForm = this.fb.nonNullable.group({
    assetId: [''],
    periodStart: [''],
    periodEnd: [''],
    user: [''],
    duration: [''],
    purpose: ['']
  });
  readonly usageHistorySearch = signal('');

  readonly disposalDrawerOpen = signal(false);
  readonly disposalDrawerVisible = signal(false);
  readonly disposalForm = this.fb.nonNullable.group({
    assetId: [''],
    justification: [''],
    disposalMethod: ['']
  });
  readonly disposalSearch = signal('');

  readonly assets = signal<AssetRow[]>([
    { id: 'AST-001', name: 'Rice Mill Machine', type: 'Equipment', serialNumber: 'RMM-2024-001', acquisitionDate: '2024-01-15', acquisitionMethod: 'Donated by PEARL', value: '$12,000', location: 'Main Storage Facility', custodian: 'Sok Pisey', condition: 'Good', pearlFunded: true, assetStatus: 'Active', status: 'Verified' },
    { id: 'AST-002', name: 'Delivery Truck', type: 'Vehicle', serialNumber: 'DT-2023-045', acquisitionDate: '2023-08-20', acquisitionMethod: 'Own Funds', value: '$28,000', location: 'Vehicle Depot', custodian: 'Lim Dara', condition: 'Fair', pearlFunded: false, assetStatus: 'Active', status: 'Verified' },
    { id: 'AST-003', name: 'Water Pump System', type: 'Equipment', serialNumber: 'WPS-2024-012', acquisitionDate: '2024-03-10', acquisitionMethod: 'Donated by PEARL', value: '$3,500', location: 'North Field', custodian: 'Chea Sokha', condition: 'Good', pearlFunded: true, assetStatus: 'Inactive', status: 'Pending Verification' }
  ]);
  readonly usageLogs = signal<UsageLogRow[]>(INITIAL_USAGE_LOGS);
  readonly disposalRequests = signal<DisposalRequestRow[]>(INITIAL_DISPOSAL_REQUESTS);

  readonly filteredUsageLogs = computed(() => {
    const q = this.usageHistorySearch().trim().toLowerCase();
    if (!q) return this.usageLogs();
    return this.usageLogs().filter((log) => log.assetName.toLowerCase().includes(q) || log.user.toLowerCase().includes(q) || log.purpose.toLowerCase().includes(q) || log.duration.toLowerCase().includes(q) || `${log.periodStart} ${log.periodEnd}`.includes(q) || log.id.toLowerCase().includes(q));
  });

  readonly filteredInventoryAssets = computed(() => {
    const q = this.inventorySearch().trim().toLowerCase();
    if (!q) return this.assets();
    return this.assets().filter((asset) => asset.id.toLowerCase().includes(q) || asset.name.toLowerCase().includes(q) || asset.type.toLowerCase().includes(q) || asset.serialNumber.toLowerCase().includes(q) || asset.acquisitionMethod.toLowerCase().includes(q) || asset.value.toLowerCase().includes(q) || asset.location.toLowerCase().includes(q) || asset.custodian.toLowerCase().includes(q) || asset.condition.toLowerCase().includes(q) || asset.assetStatus.toLowerCase().includes(q) || asset.status.toLowerCase().includes(q));
  });

  readonly filteredDisposalRequests = computed(() => {
    const q = this.disposalSearch().trim().toLowerCase();
    if (!q) return this.disposalRequests();
    return this.disposalRequests().filter((row) => row.id.toLowerCase().includes(q) || row.assetName.toLowerCase().includes(q) || row.disposalMethod.toLowerCase().includes(q) || row.status.toLowerCase().includes(q) || row.submittedDate.includes(q) || row.justification.toLowerCase().includes(q));
  });

  onUsageSearchChange(value: string): void { this.usageHistorySearch.set(value); }
  onDisposalSearchChange(value: string): void { this.disposalSearch.set(value); }
  onInventorySearchChange(value: string): void { this.inventorySearch.set(value); }

  formatUsagePeriodRange(isoStart: string, isoEnd: string): string {
    const startRaw = isoStart.trim();
    const endRaw = (isoEnd.trim() || startRaw).trim();
    const iso = /^\d{4}-\d{2}-\d{2}$/;
    const parse = (s: string) => {
      if (!iso.test(s)) return null;
      const d = new Date(`${s}T12:00:00`);
      return Number.isNaN(d.getTime()) ? null : d;
    };
    const s = parse(startRaw);
    const e = parse(endRaw);
    if (!s || !e) return `${startRaw} — ${endRaw}`;
    const sameDay = s.getTime() === e.getTime();
    const sameMonth = s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear();
    const sameYear = s.getFullYear() === e.getFullYear();
    const mdn: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    const mdy: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    if (sameDay) return s.toLocaleDateString('en-US', mdy);
    if (sameMonth && sameYear) return `${s.toLocaleDateString('en-US', mdn)} – ${e.getDate()}, ${e.getFullYear()}`;
    if (sameYear) return `${s.toLocaleDateString('en-US', mdn)} – ${e.toLocaleDateString('en-US', mdy)}`;
    return `${s.toLocaleDateString('en-US', mdy)} – ${e.toLocaleDateString('en-US', mdy)}`;
  }

  openAddModal(): void {
    this.editingAsset.set(null);
    this.assetForm.reset({ ...EMPTY_FORM });
    this.showAddModal.set(true);
    setTimeout(() => this.addModalVisible.set(true), 0);
  }
  closeAddModal(): void {
    this.addModalVisible.set(false);
    setTimeout(() => {
      this.showAddModal.set(false);
      this.editingAsset.set(null);
      this.assetForm.reset({ ...EMPTY_FORM });
    }, DRAWER_ANIM_MS);
  }
  openEditModal(asset: AssetRow): void {
    this.editingAsset.set(asset.id);
    this.assetForm.reset({
      type: asset.type.toLowerCase().replace(/ /g, '-'),
      name: asset.name,
      serialNumber: asset.serialNumber,
      acquisitionDate: asset.acquisitionDate,
      acquisitionMethod: asset.acquisitionMethod.toLowerCase(),
      value: asset.value,
      location: asset.location,
      custodian: asset.custodian,
      assetStatus: asset.assetStatus.toLowerCase(),
      description: ''
    });
    this.showAddModal.set(true);
    setTimeout(() => this.addModalVisible.set(true), 0);
  }
  openConditionModal(asset: AssetRow): void {
    this.conditionForm.reset({ assetId: asset.id, rating: asset.condition.toLowerCase() });
    this.showConditionModal.set(true);
  }
  closeConditionModal(): void {
    this.showConditionModal.set(false);
    this.conditionForm.reset({ assetId: '', rating: '' });
  }
  openUsageDrawer(): void {
    this.usageForm.reset({ ...EMPTY_USAGE_FORM });
    this.usageDrawerOpen.set(true);
    setTimeout(() => this.usageDrawerVisible.set(true), 0);
  }
  closeUsageDrawer(): void {
    this.usageDrawerVisible.set(false);
    setTimeout(() => {
      this.usageDrawerOpen.set(false);
      this.usageForm.reset({ ...EMPTY_USAGE_FORM });
    }, DRAWER_ANIM_MS);
  }
  submitUsageRecord(): void {
    const formValue: UsageFormState = this.usageForm.getRawValue();
    const asset = this.assets().find((a) => a.id === formValue.assetId);
    if (!asset || !formValue.periodStart.trim() || !formValue.user.trim() || !formValue.duration.trim() || !formValue.purpose.trim()) return;
    this.usageLogs.update((prev) => {
      const maxNum = prev.reduce((acc, row) => Math.max(acc, Number.parseInt((/^UL-(\d+)$/i.exec(row.id)?.[1] ?? '0'), 10)), 0);
      const nextId = `UL-${String(maxNum + 1).padStart(3, '0')}`;
      return [
        ...prev,
        {
          id: nextId,
          assetName: asset.name,
          periodStart: formValue.periodStart,
          periodEnd: formValue.periodEnd.trim() || formValue.periodStart,
          user: formValue.user.trim(),
          duration: formValue.duration.trim(),
          purpose: formValue.purpose.trim()
        }
      ];
    });
    this.closeUsageDrawer();
  }
  deleteUsage(id: string): void { this.usageLogs.update((prev) => prev.filter((r) => r.id !== id)); }
  openDisposalDrawer(): void {
    this.disposalForm.reset({ ...EMPTY_DISPOSAL_FORM });
    this.disposalDrawerOpen.set(true);
    setTimeout(() => this.disposalDrawerVisible.set(true), 0);
  }
  closeDisposalDrawer(): void {
    this.disposalDrawerVisible.set(false);
    setTimeout(() => {
      this.disposalDrawerOpen.set(false);
      this.disposalForm.reset({ ...EMPTY_DISPOSAL_FORM });
    }, DRAWER_ANIM_MS);
  }
  submitDisposalRequest(): void {
    const formValue: DisposalFormState = this.disposalForm.getRawValue();
    const asset = this.assets().find((a) => a.id === formValue.assetId);
    const methodLabelMap: Record<string, string> = { sell: 'Sell', scrap: 'Scrap', transfer: 'Transfer', 'write-off': 'Write Off' };
    const methodLabel = methodLabelMap[formValue.disposalMethod] ?? '';
    if (!asset || !formValue.justification.trim() || !methodLabel) return;
    const submittedDate = new Date().toISOString().slice(0, 10);
    this.disposalRequests.update((prev) => {
      const maxNum = prev.reduce((acc, row) => Math.max(acc, Number.parseInt((/^DR-(\d+)$/i.exec(row.id)?.[1] ?? '0'), 10)), 0);
      const nextId = `DR-${String(maxNum + 1).padStart(3, '0')}`;
      return [...prev, { id: nextId, assetName: asset.name, justification: formValue.justification.trim(), disposalMethod: methodLabel, submittedDate, status: 'Pending' }];
    });
    this.closeDisposalDrawer();
  }
}
