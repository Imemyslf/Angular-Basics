import { Injectable, inject, signal } from '@angular/core';

import { Place } from './place.model';

import { HttpClient } from '@angular/common/http';
import { map, catchError, throwError, tap } from 'rxjs';
import { ErrorService } from '../shared/error.service';
@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  private errorService = inject(ErrorService);
  private httpClient = inject(HttpClient);
  private userPlaces = signal<Place[]>([]);

  loadedUserPlaces = this.userPlaces.asReadonly();

  loadAvailablePlaces() {
    return this.fetchPlaces(
      `http://localhost:3000/places`,
      'SOMETHING WENT WRONG WHILE FETCHING THE AVAILABLE PLACES. PLEASE TRY AGAIN LATER.'
    );
  }

  loadUserPlaces() {
    return this.fetchPlaces(
      `http://localhost:3000/user-places`,
      'SOMETHING WENT WRONG WHILE FETCHING YOUR FAVORITE PLACES. PLEASE TRY AGAIN LATER.'
    ).pipe(
      tap({
        next: (userPlaces) => this.userPlaces.set(userPlaces),
      })
    );
  }

  addPlaceToUserPlaces(place: Place) {
    const prePlace = this.userPlaces();
    // this.userPlaces.update((prePlace) => [...prePlace, place]);

    if (!prePlace.some((p) => p.id === place.id)) {
      this.userPlaces.set([...prePlace, place]);
      console.log(`User places already added:`, this.userPlaces);
    }
    console.log(`User places updated:`, this.userPlaces);
    return this.httpClient
      .put(`http://localhost:3000/user-places/`, {
        placeId: place.id,
      })
      .pipe(
        catchError((err) => {
          this.userPlaces.set([...prePlace]);
          this.errorService.showError('Failed to store selected place.');
          return throwError(() => new Error('Failed to store selected place.'));
        })
      );
  }

  removeUserPlace(place: Place) {
    const prePlace = this.userPlaces();
    // this.userPlaces.update((prePlace) => [...prePlace, place]);

    if (prePlace.some((p) => p.id === place.id)) {
      this.userPlaces.set(prePlace.filter((p) => p.id !== place.id));
    }

    return this.httpClient
      .delete<Place[]>(`http://localhost:3000/user-places/${place.id}`)
      .pipe(
        catchError((err) => {
          this.userPlaces.set([...prePlace]);
          this.errorService.showError('Failed to remove selected place.');
          return throwError(
            () => new Error('Failed to remove selected place.')
          );
        })
      );
  }

  private fetchPlaces(url: string, erroMessage: string) {
    return this.httpClient.get<{ places: Place[] }>(url).pipe(
      map((resData) => resData.places),
      catchError((err) => {
        console.log(err.error?.message);
        console.log(err.error);
        return throwError(() => {
          return new Error(erroMessage);
        });
      })
    );
  }
}
