import { Zoo } from './Zoo.js';
import { Lion } from './animals/Lion.js';
import { Monkey } from './animal/Monkey.js';
import { Penguin } from './animals/Penguin.js';

const zoo = new Zoo('City Zoo');
zoo.addAnimal(new Lion('Simba', 5));
zoo.addAnimal(new Monkey('Abu', 3));
zoo.addAnimal(new Penguin('Pingu', 2));

console.log('Initial report:', zoo.getReport());
console.log('Feeding all...');
console.log(zoo.feedAll(1));
console.log('After feeding:', zoo.getReport());
console.log('Running day:', zoo.runDay());

