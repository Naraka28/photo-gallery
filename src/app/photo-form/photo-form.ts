import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-photo-form',
  imports: [FormsModule],
  templateUrl: './photo-form.html',
  styleUrl: './photo-form.css',
})
export class PhotoForm {
  added = output<{ url: string; title: string }>();

  url = '';
  title = '';

  submit(): void {
    const url = this.url.trim();
    const title = this.title.trim();
    if (!url || !title) return;
    this.added.emit({ url, title });
    this.url = '';
    this.title = '';
  }
}
