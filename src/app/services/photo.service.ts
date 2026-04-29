import { Injectable, computed, signal } from '@angular/core';
import { Photo } from '../models/photo.model';

const STORAGE_KEY = 'pg_photos';

@Injectable({ providedIn: 'root' })
export class PhotoService {
  private readonly _photos = signal<Photo[]>(this.load());

  readonly photos = this._photos.asReadonly();
  readonly totalLikes = computed(() => this._photos().reduce((sum, p) => sum + p.likes, 0));

  private load(): Photo[] {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : this.seed();
    } catch {
      return this.seed();
    }
  }

  private persist(): void {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this._photos()));
  }

  private seed(): Photo[] {
    return [
      { id: crypto.randomUUID(), url: 'https://picsum.photos/seed/alpine/600/400', title: 'Alpine View', likes: 0 },
      { id: crypto.randomUUID(), url: 'https://picsum.photos/seed/ocean/600/400', title: 'Ocean Sunset', likes: 0 },
      { id: crypto.randomUUID(), url: 'https://picsum.photos/seed/forest/600/400', title: 'Forest Path', likes: 0 },
      { id: crypto.randomUUID(), url: 'https://picsum.photos/seed/citynight/600/400', title: 'City Lights', likes: 0 },
    ];
  }

  add(url: string, title: string): void {
    this._photos.update((list) => [...list, { id: crypto.randomUUID(), url, title, likes: 0 }]);
    this.persist();
  }

  like(id: string): void {
    this._photos.update((list) => list.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p)));
    this.persist();
  }

  remove(id: string): void {
    this._photos.update((list) => list.filter((p) => p.id !== id));
    this.persist();
  }
}
