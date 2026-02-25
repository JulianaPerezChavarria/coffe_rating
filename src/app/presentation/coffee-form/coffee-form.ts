import { Component, Inject, Output, EventEmitter} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators,FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CoffeeRepository } from '../../domain/interfaces/coffee.repository';
import { COFFEE_REPOSITORY_TOKEN } from '../../domain/interfaces/coffee.repository.token';
import { Coffee } from '../../domain/models/coffee.model';


@Component({
  selector: 'app-coffee-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './coffee-form.html',
  styleUrl: './coffee-form.css',
})
export class CoffeeForm {
  coffeeForm: FormGroup;

  @Output() coffeeAdded = new EventEmitter<void>();

  constructor(
    @Inject(COFFEE_REPOSITORY_TOKEN) private readonly coffeeRepository: CoffeeRepository,
    private fb: FormBuilder
  ) {
    this.coffeeForm = this.fb.group({
      name: ['', [Validators.required]],
      type: ['', [Validators.required]],
      rating: [3, [Validators.required, Validators.min(1), Validators.max(5)]]
    });
  }

  onSubmit(): void {
    if (this.coffeeForm.valid) {
      const {name, type, rating} = this.coffeeForm.value;

      try {
        const coffee = new Coffee(name, type, rating);

        this.coffeeRepository.save(coffee);
        this.coffeeAdded.emit();

        this.coffeeForm.reset({ rating: 3});
      } catch (error) {
        console.error('Error al crear el café:', error);
        alert('Error: ' + error);
      }
    }
  }
}

