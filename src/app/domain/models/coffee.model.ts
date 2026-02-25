
export class Coffee {
    private readonly _id: string;
    private readonly _createdAt: Date;
    private _name: string;
    private _type: string;
    private _rating: number;

    private static idCounter = 0;

    constructor(name: string, type: string, rating: number, id?: string) {
        if (!name || name.trim() === ''){
            throw new Error('El nombre no puede estar vacío');
        }
        if (!type || type.trim() === ''){
            throw new Error('El tipo no puede estar vacío');
        }
        if (rating < 1 || rating > 5){
            throw new Error('El rating debe estar entre 1 y 5');
        }

        this._id = id || this.generateId();
        this._name = name.trim();
        this._type = type.trim();
        this._rating = rating;
        this._createdAt = new Date();
    }

    get id(): string {
        return this._id;
    }

    get date(): Date {
        return this._createdAt;
    }

    get name(): string {
        return this._name;
    }

    get type(): string {
        return this._type;
    }

    get rating(): number {
        return this._rating;
    }

    set rating(value: number) {
        if (value < 1 || value > 5) {
            throw Error('El rating debe estar entre 1 y 5');
        }
        this._rating = value;
    }

    get ratingStatus(): string {
        if (this._rating >= 1 && this._rating <= 2) {
            return 'Bad';
        } else if (this._rating === 3) {
            return 'Average';
        } else if (this._rating >= 4 && this._rating <= 5) {
            return 'Excellent';
        }
        return 'Unknown'; 
    }

    private generateId(): string {
        return `coffee_${++Coffee.idCounter}`
    }

}

