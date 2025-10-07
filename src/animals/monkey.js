import { Animal } from './animal.js';

export class Monkey extends Animal {
    constructor(name, age) {
        super(name, age);
    }

    makeSound() {
        return `${this.name} кричит: У-у-у-а-а-а!`;
    }

    climb() {
        return `${this.name} карабкается по деревьям!`;
    }

    // Обезьяны иногда роняют еду
    eat(food) {
        const actualFood = Math.floor(food * 0.8);
        this.foodEaten += actualFood;
        return `${this.name} съел ${actualFood} бананов. Всего: ${this.foodEaten}`;
    }
}