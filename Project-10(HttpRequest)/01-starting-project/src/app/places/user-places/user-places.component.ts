import { Component, OnInit, signal, inject, DestroyRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, throwError } from 'rxjs';

import { PlacesContainerComponent } from '../places-container/places-container.component';
import { Place } from '../place.model';
import { PlacesComponent } from '../places.component';
import { PlacesService } from '../places.service';
// import { PlacesComponent } from '../places.component';
@Component({
  selector: 'app-user-places',
  standalone: true,
  templateUrl: './user-places.component.html',
  styleUrl: './user-places.component.css',
  // imports: [PlacesContainerComponent, PlacesComponent],
  imports: [PlacesContainerComponent, PlacesComponent],
})
export class UserPlacesComponent implements OnInit {
  // places = signal<Place[] | undefined>(undefined);
  isFetching = signal<boolean>(false);
  error = signal('');
  private placeService = inject(PlacesService);
  private destroyRef = inject(DestroyRef);
  places = this.placeService.loadedUserPlaces;

  // constructor(private httpClient: HttpClient) {}
  ngOnInit() {
    this.isFetching.set(true);
    const subscription = this.placeService.loadUserPlaces().subscribe({
      // next: (places) => {
      //   this.places.set(places);
      // },
      error: (error: Error) => {
        this.error.set(error.message);
      },
      complete: () => {
        this.isFetching.set(false);
      },
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  onRemoveUserPlace(place: Place) {
    const subscription = this.placeService.removeUserPlace(place).subscribe();

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
}
