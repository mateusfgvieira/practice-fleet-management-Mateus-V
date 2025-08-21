// Instructions

// Clothing -

// Define a Clothing class with properties name, color, material, and isDirty.
    // isDirty should always be false at instantiation of an object.
// Add a describe() method that prints a statement using the values stored in the object's other properties. The statement should read differently depending on whether the clothing item is dirty or not.
// Add a wear() method outside the constructor that changes the value of isDirty and prints a notification.
// Add a launder() method outside the constructor that changes the value of isDirty and prints a notification.
// Instantiate at least 3 different kinds of clothing with unique properties.
// Use the describe() method to print descriptions of each clothing item.
// Use the wear() method on two of the clothing items.
// Use the launder() method on one of the dirty clothing items and describe() it again.

class Clothing {
    constructor(name, color, material, isDirty = false) {
        this.name = name;
        this.color = color;
        this.material = material;
        this.isDirty = isDirty;
    }

    describe() {
        this.isDirty ? console.log(`The ${this.name} is ${this.color} and made of ${this.material}. It is dirty.`) : console.log (`The ${this.name} is ${this.color} and made of ${this.material}. It is clean.`);
        // if (this.isDirty) {
        //     console.log (`The ${this.name} is ${this.color} and made of ${this.material}. It is dirty.`);
        // } else {
        //     console.log (`The ${this.name} is ${this.color} and made of ${this.material}. It is clean.`);
        // }
    }

    wear() {
        this.isDirty = true;
        console.log(`This ${this.name} is now dirty.`);
    }

    launder() {
        this.isDirty = false;
        console.log(`You've washed your ${this.name}!`);
    }

}

let tShirt = new Clothing('t-shirt', 'printed', 'silk');
let pants = new Clothing('pants', 'blue', 'jeans', false);
let bomberJacker = new Clothing('bomber jacket', 'silver', 'polyester', true);


tShirt.describe();
pants.describe();
bomberJacker.describe();

pants.wear();

tShirt.wear();
tShirt.launder();
tShirt.describe();
