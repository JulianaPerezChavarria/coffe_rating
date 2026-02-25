import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { COFFEE_REPOSITORY_TOKEN } from './domain/interfaces/coffee.repository.token';
import { routes } from './app.routes';
import { CoffeeService } from './infrastructure/coffee.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    { provide: COFFEE_REPOSITORY_TOKEN, useClass: CoffeeService}
  ]
};
