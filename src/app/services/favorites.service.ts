import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private readonly STORAGE_KEY = 'stocks-pwa-favorites';
  private favoritesSubject = new BehaviorSubject<string[]>([]);
  public favorites$ = this.favoritesSubject.asObservable();

  constructor() {
    this.loadFavorites();
  }

  private loadFavorites(): void {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      const favorites = saved ? JSON.parse(saved) : [];
      this.favoritesSubject.next(favorites);
    } catch (error) {
      console.error('Error loading favorites:', error);
      this.favoritesSubject.next([]);
    }
  }

  private saveFavorites(favorites: string[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favorites));
      this.favoritesSubject.next(favorites);
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  }

  addToFavorites(stockId: string): void {
    const currentFavorites = this.favoritesSubject.value;
    if (!currentFavorites.includes(stockId)) {
      const newFavorites = [...currentFavorites, stockId];
      this.saveFavorites(newFavorites);
    }
  }

  removeFromFavorites(stockId: string): void {
    const currentFavorites = this.favoritesSubject.value;
    const newFavorites = currentFavorites.filter(id => id !== stockId);
    this.saveFavorites(newFavorites);
  }

  toggleFavorite(stockId: string): void {
    if (this.isFavorite(stockId)) {
      this.removeFromFavorites(stockId);
    } else {
      this.addToFavorites(stockId);
    }
  }

  isFavorite(stockId: string): boolean {
    return this.favoritesSubject.value.includes(stockId);
  }

  getFavorites(): string[] {
    return this.favoritesSubject.value;
  }

  clearAllFavorites(): void {
    this.saveFavorites([]);
  }
}

