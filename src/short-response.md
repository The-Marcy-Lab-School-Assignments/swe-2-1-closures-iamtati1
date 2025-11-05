# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

Encapsulation is one of the 4 main pillars of (OOP). Encapsulation's purpose is to hide the details of an object because the goal is to keep that object's data ***private and inaccessible*** to only show what is necessary. Basically the object's data and properties need to be kept private. Different code only interacts with it through methods. Encapsulations main purpose is to maintain and protect the ***internal state***. It prevents outside data from interfering with inside data.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

The purpose of a closure is to allow data to be private. Closures are created whenever you ***define a function inside another function***. They are often used for factory functions, counters, or modules.

A closure is a function that remembers variables from its ***outer scope*** *parent function*, even after the ***outer function*** has finished executing. This allows the inner function to access data from the outer function that would normally be out of scope.

In this example:

```
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};
```

the arrow function inside `.map()  (num) => num * multiplier` is the closure because it is defined inside `multiplyNumsBy` and closes over the variable `multiplier` from the outer function. Even though `.map()` calls it, it remembers `multiplier` from its **parent function**, which is the key feature of a closure.

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () => {
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

The `(this)` keyword is a particular ***reference*** that to the ***object*** that is currently executing the code. It's value depends on how a function is called, not where it is defined.

The `makeNoise` keyword is not working because ***arrow functions*** do not have their own `this`. The arrow function was supposed to get `this` from the outer function `makeAnimal`. Since `makeAnimal` is just a normal function using this will not point to the `animal` object. Making `this.name` + `this.species` `undefined`.

The updated code snippet should be using a regular function and not an arrow function so that `this` is used correctly referring to the object calling the name.
```
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise() { // regular function
      console.log(`${this.name} the ${this.species} says ${sound}`);
    }
  };
  return animal;
};

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // betty the cat says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise()
```
