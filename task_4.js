// The complex object
class Pizza {
  constructor() {
    this.dough = "";
    this.sauce = "";
    this.cheese = "";
    this.toppings = [];
  }

  describe() {
    console.log(`Pizza with ${this.dough} dough, ${this.sauce} sauce, ${this.cheese}, and toppings: ${this.toppings.join(', ')}.`);
  }
}

// The Builder
class PizzaBuilder {
  constructor() {
    this.pizza = new Pizza();
  }

  setDough(doughType) {
    this.pizza.dough = doughType;
    return this; // Returning 'this' allows for method chaining
  }

  setSauce(sauceType) {
    this.pizza.sauce = sauceType;
    return this;
  }

  setCheese(cheeseType) {
    this.pizza.cheese = cheeseType;
    return this;
  }

  addTopping(topping) {
    this.pizza.toppings.push(topping);
    return this;
  }

  build() {
    return this.pizza;
  }
}

// Usage
const myPizza = new PizzaBuilder()
  .setDough("thin crust")
  .setSauce("marinara")
  .setCheese("mozzarella")
  .addTopping("mushrooms")
  .addTopping("olives")
  .build();

myPizza.describe(); 


