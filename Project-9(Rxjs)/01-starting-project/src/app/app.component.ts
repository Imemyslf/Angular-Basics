import {
  Component,
  DestroyRef,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, map, Observable, Subscriber } from 'rxjs';
@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  clickCount = signal(0);
  clickCount$ = toObservable(this.clickCount);

  interval$ = interval(1000);
  intervalSignal = toSignal(this.interval$, { initialValue: 0 });

  customInterval$ = new Observable((subscriber) => {
    let timesExecuted = 0;
    const interval = setInterval(() => {
      if (timesExecuted > 3) {
        clearInterval(interval);
        subscriber.complete();
        return;
      }
      console.log(`Emitting custom interval value`);
      subscriber.next({ message: 'New Value' });
      timesExecuted++;
    }, 2000);
  });
  constructor() {
    // effect(() => {
    //   console.log(`Clicked Button ${this.clickCount()} times`);
    // });
    // toObservable(this.clickCount);
  }

  ngOnInit(): void {
    // const subscription = interval(1000)
    //   .pipe(map((value) => value * 2))
    //   .subscribe({
    //     next: (value) => {
    //       console.log(value);
    //     },
    //   });

    this.customInterval$.subscribe({
      next: (val) => console.log(val),
      complete: () => console.log('Custom interval complete'),
    });
    const subscription = this.clickCount$.subscribe({
      next: (value) => {
        console.log(`Clicked Button ${value} times`);
      },
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  onClick() {
    this.clickCount.update((preCount) => preCount + 1);
  }
}
