import { Component, inject } from '@angular/core';
import { PhotoService } from './services/photo.service';
import { PhotoCard } from './photo-card/photo-card';
import { PhotoForm } from './photo-form/photo-form';

@Component({
  selector: 'app-root',
  imports: [PhotoCard, PhotoForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly svc = inject(PhotoService);
}
