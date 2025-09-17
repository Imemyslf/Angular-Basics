import {
  Component,
  ViewChild,
  ElementRef,
  output,
  EventEmitter,
  ViewChildren,
  viewChild,
  OnInit,
  AfterViewInit,
  Output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ButtonsComponent } from '../../../shared/buttons/buttons.component';
import { ControlComponent } from '../../../shared/control/control.component';

@Component({
  selector: 'app-new-ticket-generation',
  standalone: true,
  imports: [ButtonsComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket-generation.component.html',
  styleUrl: './new-ticket-generation.component.css',
})
export class NewTicketGenerationComponent implements OnInit, AfterViewInit {
  @ViewChild('form') form?: ElementRef<HTMLFormElement>;
  // private form = viewChild.required<ElementRef<HTMLFormElement>>('form');
  // @Output() add = new EventEmitter();
  add = output<{ title: string; text: string }>();
  enteredTitle = '';
  enteredText = '';
  ngOnInit() {
    console.log('After View Init');
    console.log(this.form?.nativeElement);
  } 

  ngAfterViewInit() {
    console.log('After View Init');
    console.log(this.form?.nativeElement);
  }

  onSubmit() {
    this.add.emit({
      title: this.enteredText,
      text: this.enteredTitle,
    });
    // this.form?.nativeElement.reset();
    // this.form?.nativeElement.reset();
    this.enteredText = '';
    this.enteredTitle = '';
  }
}
