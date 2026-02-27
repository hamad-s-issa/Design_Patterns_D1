class ITIStudent {
  constructor(name) {
    this.name = name;
    this.type = "ITI Grant Student";
    this.commitments = "Full-time intensive training";
  }
  getDetails() {
    return `${this.name} is an ${this.type} doing ${this.commitments}.`;
  }
}

class SelfStudyStudent {
  constructor(name) {
    this.name = name;
    this.type = "Self-Taught Developer";
    this.commitments = "Flexible schedule";
  }
  getDetails() {
    return `${this.name} is a ${this.type} doing ${this.commitments}.`;
  }
}

// The Factory
class StudentFactory {
  createStudent(name, type) {
    switch (type.toLowerCase()) {
      case 'iti':
        return new ITIStudent(name);
      case 'self-study':
        return new SelfStudyStudent(name);
      default:
        throw new Error("Student type not recognized.");
    }
  }
}

// Usage
const factory = new StudentFactory();
const student1 = factory.createStudent("Hamad", "iti");
const student2 = factory.createStudent("Ahmed", "self-study");

console.log(student1.getDetails()); 
console.log(student2.getDetails()); 
console.log("-----------------------------");
console.log("-----------------------------");
