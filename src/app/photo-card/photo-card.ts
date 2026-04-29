import { Component, input, output, signal } from '@angular/core';
import { Photo } from '../models/photo.model';

@Component({
  selector: 'app-photo-card',
  templateUrl: './photo-card.html',
  styleUrl: './photo-card.css',
})
export class PhotoCard {
  photo = input.required<Photo>();
  liked = output<string>();
  deleted = output<string>();

  imgError = signal(false);

  onImgError(): void {
    this.imgError.set(true);
  }
}
