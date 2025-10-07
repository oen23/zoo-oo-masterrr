export class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.foodEaten = 0;
        this.species = this.constructor.name;
    }

    eat(food) {
        this.foodEaten += food;
        return `${this.name} съел(а) ${food} еды. Всего: ${this.foodEaten}`;
    }

    makeSound() {
        throw new Error('Метод makeSound должен быть переопределен');
    }

    getInfo() {
        return {
            name: this.name,
            age: this.age,
            species: this.species,
            foodEaten: this.foodEaten
        };
    }

    toString() {
        return `${this.species} ${this.name} (${this.age} лет) - съедено: ${this.foodEaten}`;
    }
}