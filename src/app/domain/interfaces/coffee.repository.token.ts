import { InjectionToken } from "@angular/core";
import { CoffeeRepository } from "./coffee.repository";

export const COFFEE_REPOSITORY_TOKEN = new InjectionToken<CoffeeRepository>('CoffeeRepository');