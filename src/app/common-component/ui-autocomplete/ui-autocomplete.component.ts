import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MaterialModule } from '@/app/shared/material/material.module';

type AutocompleteOption = string | Record<string, unknown>;

@Component({
  selector: 'app-ui-autocomplete',
  imports: [MaterialModule],
  templateUrl: './ui-autocomplete.component.html',
  styleUrl: './ui-autocomplete.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiAutocompleteComponent {
  readonly value = input<string>('');
  readonly placeholder = input<string>('Search...');
  readonly options = input<ReadonlyArray<AutocompleteOption>>([]);
  readonly ariaLabel = input<string>('Search');
  readonly disabled = input<boolean>(false);
  readonly minChars = input<number>(0);
  readonly showSuggestions = input<boolean>(false);
  readonly labelKey = input<string>('label');
  readonly valueKey = input<string>('value');
  readonly displayWith = input<((option: AutocompleteOption) => string) | null>(null);

  readonly valueChange = output<string>();
  readonly optionSelected = output<AutocompleteOption>();

  readonly filteredOptions = computed(() => {
    if (!this.showSuggestions()) {
      return [];
    }
    const query = this.value().trim().toLowerCase();
    if (query.length < this.minChars()) {
      return [];
    }
    return this.options().filter((option) => this.getOptionLabel(option).toLowerCase().includes(query));
  });

  onInput(event: Event): void {
    const nextValue = (event.target as HTMLInputElement).value;
    this.valueChange.emit(nextValue);
  }

  onOptionSelected(option: AutocompleteOption): void {
    const optionValue = this.getOptionValue(option);
    this.valueChange.emit(optionValue);
    this.optionSelected.emit(option);
  }

  getOptionLabel(option: AutocompleteOption): string {
    const customDisplay = this.displayWith();
    if (customDisplay) {
      return customDisplay(option);
    }
    if (typeof option === 'string') {
      return option;
    }
    const key = this.labelKey();
    const value = option[key];
    return typeof value === 'string' ? value : String(value ?? '');
  }

  getOptionValue(option: AutocompleteOption): string {
    if (typeof option === 'string') {
      return option;
    }
    const key = this.valueKey();
    const value = option[key];
    return typeof value === 'string' ? value : String(value ?? '');
  }
}
