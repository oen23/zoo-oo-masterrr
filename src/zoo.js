export class Zoo {
    constructor() {
        this.animals = [];
    }

    addAnimal(animal) {
        this.animals.push(animal);
        console.log(`Добавлен ${animal.species} ${animal.name}`);
        return this;
    }

    removeAnimal(name) {
        const index = this.animals.findIndex(animal => animal.name === name);
        if (index !== -1) {
            const removed = this.animals.splice(index, 1)[0];
            console.log(`Удален ${removed.species} ${removed.name}`);
            return removed;
        }
        console.log(`Животное ${name} не найдено`);
        return null;
    }

    feedAll(food) {
        return this.animals.map(animal => animal.eat(food));
    }

    getReport() {
        return this.animals.map(animal => animal.getInfo());
    }

    runDay() {
        console.log('=== День в зоопарке ===');
        const activities = [];
        
        this.animals.forEach(animal => {
            const action = Math.floor(Math.random() * 3);
            let activity;
            
            switch (action) {
                case 0:
                    activity = animal.eat(1);
                    break;
                case 1:
                    activity = animal.makeSound();
                    break;
                case 2:
                    if (animal.species === 'Monkey') {
                        activity = animal.climb();
                    } else if (animal.species === 'Penguin') {
                        activity = animal.swim();
                    } else {
                        activity = `${animal.name} отдыхает`;
                    }
                    break;
            }
            
            activities.push(activity);
            console.log(activity);
        });
        
        return activities;
    }

    // Показать всех животных
    showAnimals() {
        console.log('=== Животные в зоопарке ===');
        this.animals.forEach(animal => {
            console.log(animal.toString());
        });
    }
}