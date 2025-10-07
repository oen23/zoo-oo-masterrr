import { Animal } from './animal.js';

export class Lion extends Animal {
    constructor(name, age) {
        super(name, age);
    }

    makeSound() {
        return `${this.name} громко рычит: РРРРР!`;
    }


    eat(food) {
        const lionFood = food * 2;
        this.foodEaten += lionFood;
        return `${this.name} съел ${lionFood} мяса. Всего: ${this.foodEaten}`;
    }
}