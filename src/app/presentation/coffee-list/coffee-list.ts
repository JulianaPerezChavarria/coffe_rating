import { Component, OnInit, Inject, ChangeDetectorRef } from '@angular/core';
import { CoffeeRepository } from '../../domain/interfaces/coffee.repository';
import { COFFEE_REPOSITORY_TOKEN } from '../../domain/interfaces/coffee.repository.token';
import { Coffee } from '../../domain/models/coffee.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-coffee-list',
  imports: [CommonModule],
  templateUrl: './coffee-list.html',
  styleUrl: './coffee-list.css',
})

export class CoffeeList implements OnInit{ 
  coffees: Coffee[] = [];
  averageRating: number = 0;

  constructor(
    @Inject(COFFEE_REPOSITORY_TOKEN) private readonly coffeeRepository: CoffeeRepository,
  ) {}

    ngOnInit(): void {
      this.loadCoffees();
    }

    loadCoffees(): void {
      this.coffees = this.coffeeRepository.findAll();
      this.averageRating = this.coffeeRepository.getAverageRating();
    }

    deteleCoffee(id: string): void {
      this.coffeeRepository.deleteById(id);
      this.loadCoffees();
    }

    getCardClass(rating: number): string {
      return rating >= 4 ? 'high-rating' : '';
    }

  }

