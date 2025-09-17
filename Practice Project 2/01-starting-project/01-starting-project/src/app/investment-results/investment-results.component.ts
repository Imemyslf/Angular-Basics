import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { AnnualData } from '../investment-input.model';
@Component({
  selector: 'app-investment-results',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './investment-results.component.html',
  styleUrls: ['./investment-results.component.css'],
})
export class InvestResultsComponent {
  @Input({ required: true }) results?: AnnualData[];
}
