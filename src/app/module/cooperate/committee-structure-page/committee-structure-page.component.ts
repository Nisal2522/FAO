import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { committeeMemberPortraitUrl } from '@/app/core/helpers/committee-portraits';

type CommitteeMember = {
  id: string;
  fullName: string;
  nationalId: string;
  gender: string;
  dateOfBirth: string;
  phoneNumber: string;
  roleTitle: string;
  appointmentDate: string;
  termEndDate: string;
  email?: string;
};

type CommitteeAssignmentRow = {
  role: string;
  memberId: string;
};

type CommitteePeriod = {
  id: string;
  label: string;
  from: string;
  to: string;
  assignments: CommitteeAssignmentRow[];
};

@Component({
  selector: 'app-committee-structure-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatSidenavModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './committee-structure-page.component.html',
  styleUrl: './committee-structure-page.component.scss',
})
export class CommitteeStructurePageComponent {
  private readonly fb = inject(FormBuilder);
  readonly committeePeriods: CommitteePeriod[] = [
    {
      id: 'current',
      label: 'Jan 15, 2024 - Dec 31, 2026',
      from: '2024-01-15',
      to: '2026-12-31',
      assignments: [
        { role: 'chairman', memberId: '1' },
        { role: 'vice-chairman', memberId: '2' },
        { role: 'treasurer', memberId: '3' },
        { role: 'secretary', memberId: '4' },
        { role: 'member', memberId: '5' },
        { role: 'member', memberId: '6' }
      ]
    },
    {
      id: '2021-2023',
      label: 'Jan 10, 2021 - Dec 31, 2023',
      from: '2021-01-10',
      to: '2023-12-31',
      assignments: [
        { role: 'chairman', memberId: '3' },
        { role: 'vice-chairman', memberId: '1' },
        { role: 'treasurer', memberId: '4' },
        { role: 'secretary', memberId: '2' },
        { role: 'auditor', memberId: '5' }
      ]
    },
    {
      id: '2018-2020',
      label: 'Jan 05, 2018 - Dec 31, 2020',
      from: '2018-01-05',
      to: '2020-12-31',
      assignments: [
        { role: 'chairman', memberId: '5' },
        { role: 'vice-chairman', memberId: '3' },
        { role: 'treasurer', memberId: '6' },
        { role: 'secretary', memberId: '1' }
      ]
    }
  ];

  readonly currentCommittee: CommitteeMember[] = [
    {
      id: '1',
      fullName: 'Sok Pisey',
      nationalId: '010234567',
      gender: 'Male',
      dateOfBirth: '1979-03-15',
      phoneNumber: '+855 12 345 678',
      roleTitle: 'Chairman',
      appointmentDate: '2024-01-15',
      termEndDate: '2026-12-31',
      email: 'sok.pisey@example.com'
    },
    {
      id: '2',
      fullName: 'Chea Sokha',
      nationalId: '010345678',
      gender: 'Female',
      dateOfBirth: '1986-07-22',
      phoneNumber: '+855 23 456 789',
      roleTitle: 'Vice Chairman',
      appointmentDate: '2024-01-15',
      termEndDate: '2026-12-31'
    },
    {
      id: '3',
      fullName: 'Lim Dara',
      nationalId: '010456789',
      gender: 'Male',
      dateOfBirth: '1972-11-08',
      phoneNumber: '+855 34 567 890',
      roleTitle: 'Treasurer',
      appointmentDate: '2024-01-15',
      termEndDate: '2026-12-31'
    },
    {
      id: '4',
      fullName: 'Pich Sophea',
      nationalId: '010567890',
      gender: 'Female',
      dateOfBirth: '1990-05-30',
      phoneNumber: '+855 45 678 901',
      roleTitle: 'Secretary',
      appointmentDate: '2024-01-15',
      termEndDate: '2026-12-31'
    },
    {
      id: '5',
      fullName: 'Keo Sothea',
      nationalId: '010678901',
      gender: 'Male',
      dateOfBirth: '1985-09-12',
      phoneNumber: '+855 56 789 012',
      roleTitle: 'Member Relations Officer',
      appointmentDate: '2024-01-15',
      termEndDate: '2026-12-31'
    },
    {
      id: '6',
      fullName: 'Mao Vibol',
      nationalId: '010789012',
      gender: 'Male',
      dateOfBirth: '1988-02-18',
      phoneNumber: '+855 67 890 123',
      roleTitle: 'Training Coordinator',
      appointmentDate: '2024-01-15',
      termEndDate: '2026-12-31'
    }
  ];

  readonly showAddModal = signal(false);
  readonly editingPeriodId = signal<string | null>(null);
  readonly committeeForm = this.fb.nonNullable.group({
    selectedPeriod: ['current'],
    setActiveCommittee: [false],
    periodFrom: [''],
    periodTo: [''],
    assignments: this.fb.array([this.createAssignmentRow()])
  });

  readonly selectedEditingPeriodLabel = computed(() => {
    const id = this.editingPeriodId();
    if (!id) return '';
    return this.committeePeriods.find((p) => p.id === id)?.label ?? '';
  });

  readonly chairman = this.currentCommittee[0];
  readonly viceChairman = this.currentCommittee[1];
  readonly treasurer = this.currentCommittee[2];
  readonly secretary = this.currentCommittee[3];
  readonly memberRelationsOfficer = this.currentCommittee[4];
  readonly trainingCoordinator = this.currentCommittee[5];

  portrait(member: CommitteeMember): string {
    return committeeMemberPortraitUrl(member);
  }

  openAddModal(): void {
    this.editingPeriodId.set(null);
    this.committeeForm.patchValue({
      periodFrom: '',
      periodTo: '',
      setActiveCommittee: false
    });
    this.resetAssignments([{ role: '', memberId: '' }]);
    this.showAddModal.set(true);
  }

  openEditModal(periodId: string): void {
    const period = this.committeePeriods.find((p) => p.id === periodId);
    if (!period) return;
    this.editingPeriodId.set(periodId);
    this.committeeForm.patchValue({
      periodFrom: period.from,
      periodTo: period.to
    });
    this.resetAssignments(period.assignments.map((a) => ({ ...a })));
    this.showAddModal.set(true);
  }

  closeAddModal(): void {
    this.showAddModal.set(false);
    this.editingPeriodId.set(null);
  }

  addAssignmentRow(): void {
    this.assignmentRows.push(this.createAssignmentRow());
  }

  removeAssignmentRow(index: number): void {
    if (this.assignmentRows.length === 1) return;
    this.assignmentRows.removeAt(index);
  }

  periodFromDateValue(): Date | null {
    return this.parseIsoDate(this.committeeForm.controls.periodFrom.value);
  }

  periodToDateValue(): Date | null {
    return this.parseIsoDate(this.committeeForm.controls.periodTo.value);
  }

  onPeriodFromDateChange(value: Date | null): void {
    this.committeeForm.controls.periodFrom.setValue(this.toIsoDate(value));
  }

  onPeriodToDateChange(value: Date | null): void {
    this.committeeForm.controls.periodTo.setValue(this.toIsoDate(value));
  }

  get assignmentRows(): FormArray {
    return this.committeeForm.controls.assignments;
  }

  private createAssignmentRow(value?: CommitteeAssignmentRow) {
    return this.fb.nonNullable.group({
      role: [value?.role ?? ''],
      memberId: [value?.memberId ?? '']
    });
  }

  private resetAssignments(assignments: CommitteeAssignmentRow[]): void {
    this.assignmentRows.clear();
    for (const assignment of assignments) {
      this.assignmentRows.push(this.createAssignmentRow(assignment));
    }
  }

  private parseIsoDate(value: string): Date | null {
    if (!value) return null;
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  private toIsoDate(value: Date | null): string {
    if (!value) return '';
    const year = value.getFullYear();
    const month = `${value.getMonth() + 1}`.padStart(2, '0');
    const day = `${value.getDate()}`.padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
