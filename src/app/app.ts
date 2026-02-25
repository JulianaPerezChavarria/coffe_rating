import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CoffeeForm } from './presentation/coffee-form/coffee-form';
import { CoffeeList } from "./presentation/coffee-list/coffee-list";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CoffeeForm, CoffeeList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('coffee');
}
