import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Add } from './add/add';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Add, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calculator-frontend-angular');
}
