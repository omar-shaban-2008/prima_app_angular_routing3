import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  host: {
    '[class.dark-mode]': 'darkMode()'
  }
})
export class App {
  protected readonly title = signal('Prima Pokemon Types');
  protected readonly darkMode = signal(false);

  protected toggleDarkMode(): void {
    this.darkMode.update((value) => !value);
  }
}
