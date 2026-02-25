import { Coffee } from "../models/coffee.model";

export interface CoffeeRepository {
    save(coffee: Coffee): void;
    findAll(): Coffee[];
    deleteById(id: string): void;
    getAverageRating(): number;
}