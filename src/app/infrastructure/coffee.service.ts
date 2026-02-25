import { Injectable } from '@angular/core';
import { CoffeeRepository } from '../domain/interfaces/coffee.repository';
import { Coffee } from '../domain/models/coffee.model';

@Injectable()
export class CoffeeService implements CoffeeRepository {

  private coffees: Coffee[] = [];

  constructor() {}

  save(coffee: Coffee): void {
    this.coffees.push(coffee);
  }

  findAll(): Coffee[] {
    return [...this.coffees];
  }

  deleteById(id: string): void {
    this.coffees = this.coffees.filter(c => c.id !== id);
  }

  getAverageRating(): number {
    if (this.coffees.length === 0) {
      return 0;
    }
    const sum = this.coffees.reduce((acc, coffee) => acc + coffee.rating, 0);
    return sum / this.coffees.length;
  }
  
}
