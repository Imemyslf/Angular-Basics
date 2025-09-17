import { Directive, ElementRef, input, inject } from '@angular/core';

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true,
  host: {
    '(click)': 'onConfirmLeavePage($event)',
  },
})
export class SafeLinkDirective {
  queryParam = input('myapp', { alias: 'appSafeLink' });
  private hostElementRef = inject<ElementRef<HTMLAnchorElement>>(ElementRef);

  constructor() {
    // console.log('SafeLinkDirective initialized');
  }

  onConfirmLeavePage(event: MouseEvent) {
    const wantsToLeave = window.confirm('You are leaving the site. Continue?');

    if (wantsToLeave) {
      const address = this.hostElementRef.nativeElement.href;
      this.hostElementRef.nativeElement.href =
        address + '?from=' + this.queryParam;
      return;
    }
    // if (wantsToLeave) {
    //   const address = (event.target as HTMLAnchorElement).href;
    //   (event.target as HTMLAnchorElement).href =
    //     address + '?from=' + this.queryParam;
    //   return;
    // }
    event?.preventDefault();
  }
}
