import { Coffee } from './coffee.model';

describe('Coffee Repository', () => {
    it('should create an instance', () => {
        const coffee = new Coffee('Espresso', 'Arabica', 5);
        expect(Coffee).toBeTruthy();
    });
 });
