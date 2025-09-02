import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  route?: string;
  action?: () => void;
}

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private isMenuOpenSubject = new BehaviorSubject<boolean>(false);
  public isMenuOpen$ = this.isMenuOpenSubject.asObservable();

  private menuItems: MenuItem[] = [
    {
      id: 'home',
      label: 'Home',
      icon: '🏠',
      route: '/'
    },
    {
      id: 'favorites',
      label: 'Favorites',
      icon: '⭐',
      route: '/favorites'
    },
    {
      id: 'charts',
      label: 'Charts',
      icon: '📊',
      route: '/charts'
    },
    {
      id: 'search',
      label: 'Search',
      icon: '🔍',
      route: '/search'
    },
    {
      id: 'news',
      label: 'News',
      icon: '📰',
      route: '/news'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: '⚙️',
      route: '/settings'
    },
    {
      id: 'about',
      label: 'About',
      icon: 'ℹ️',
      route: '/about'
    }
  ];

  getMenuItems(): MenuItem[] {
    return this.menuItems;
  }

  toggleMenu(): void {
    this.isMenuOpenSubject.next(!this.isMenuOpenSubject.value);
  }

  closeMenu(): void {
    this.isMenuOpenSubject.next(false);
  }

  openMenu(): void {
    this.isMenuOpenSubject.next(true);
  }

  get isMenuOpen(): boolean {
    return this.isMenuOpenSubject.value;
  }
}

