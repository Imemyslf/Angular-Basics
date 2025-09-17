import {
  Component,
  HostBinding,
  HostListener,
  inject,
  ElementRef,
  input,
  ViewEncapsulation,
  ContentChild,
  contentChild,
  afterRender,
  afterNextRender,
} from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrls: ['./control.component.css'],
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'control',
    '(click)': 'onClick()',
  },
})
export class ControlComponent {
  // @HostBinding('class') class = 'control';
  // @HostListener('click') onClick() {
  //   console.log('Control component clicked');
  // }

  label = input.required<string>();
  private el = inject(ElementRef);
  // @ContentChild('input') private control?: ElementRef<
  //   HTMLInputElement | HTMLTextAreaElement
  // >;

  private control =
    contentChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('input');

  constructor() {
    // afterRender(() => {
    //   console.log('After render');
    // });
    // afterNextRender(() => {
    //   console.log('After next render');
    // });
  }
  onClick() {
    console.log('Control component clicked');
    console.log(this.el);
    console.log(this.control());
  }
}
