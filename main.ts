interface vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Car implements vehicle {
  constructor(
    make: string,
    model: string,
    year: number,
  ) {
    this.make = make;
    this.model = model;
    this.year = year;
  }
  make: string;
  model: string;
  year: number;
  start(): void {
    console.log(this);
  }
}

let wisdom = new Car("Audi", "Q5", 2023);
wisdom.start();

// function add(a: number, b: number): number {
//   return a + b;
// }
// add(5, 10);
