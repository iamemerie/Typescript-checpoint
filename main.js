"use strict";
class car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    make;
    model;
    year;
    start() {
        console.log(this);
    }
}
let Wisdom = new car("Audi", "Q5", 2023);
Wisdom.start();
// function add(a: number, b: number): number {
//   return a + b;
// }
// add(5, 10);
