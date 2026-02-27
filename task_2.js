class InstanceCounter {
  constructor() {
    // If an instance already exists, return it instead of making a new one
    if (InstanceCounter.instance) {
      return InstanceCounter.instance;
    }
    
    // Otherwise, initialize the instance
    this.activeInstances = 0;
    InstanceCounter.instance = this;
  }

  increment() {
    this.activeInstances++;
  }

  getCount() {
    return this.activeInstances;
  }
}

// Usage
const counter1 = new InstanceCounter();
counter1.increment();
counter1.increment();

const counter2 = new InstanceCounter();
counter2.increment();

// Both variables point to the exact same object in memory
console.log(`Total active instances: ${counter1.getCount()}`); 

console.log(counter1 === counter2); 
console.log("-----------------------------");
console.log("-----------------------------");
