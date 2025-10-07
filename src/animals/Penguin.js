import { Animal } from './animal.js';

export class Penguin extends Animal {
    constructor(name, age) {
        super(name, age);
    }

    makeSound() {
        return `${this.name} издает звук: Кря-кря!`;
    }

    swim() {
        return `${this.name} плавает в холодной воде!`;
    }

    eat(food) {
        this.foodEaten += food;
        return `${this.name} съел ${food} рыбы. Всего: ${this.foodEaten}`;
    }
}