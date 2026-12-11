class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  introduce(name, age) {
    console.log(`Hello! I'm ${name} and I'm ${age} years old`);
  }
}
mark = new Person("Mark", "37");
mark.introduce("Mark", "37");

// Question 2
class Counter {
  count;

  constructor(initialValue = 0) {
    this.count = initialValue;
  }

  increment() {
    this.count++;
    return this.count;
  }

  decrement() {
    if (this.count > 0) {
      this.count--;
    }
    return this.count;
  }

  reset(value = 0) {
    this.count = value;
    return this.count;
  }

  getValue(count) {
    return this.count;
  }
}
const myCounter = new Counter(10);

console.log(myCounter.increment());
console.log(myCounter.increment());
console.log(myCounter.decrement());

console.log(myCounter.reset(0));

// Question 3----vv

class BankAccount {
  constructor(firstName, lastName, initialBalance = 0) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) {
      console.log("Deposit amount must be positive.");
      return;
    }
    this.balance += amount;
    console.log(`Deposited: $${amount}. New Balance: $${this.balance}`);
  }

  withdraw(amount) {
    if (amount <= 0) {
      console.log("Withdrawal amount must be positive.");
      return;
    }
    if (amount > this.balance) {
      console.log("Insufficient funds.");
      return;
    }
    this.balance -= amount;
    console.log(`Withdrew: $${amount}. Remaining Balance: $${this.balance}`);
  }

  getBalance() {
    return this.balance;
  }
}
const myAccount = new BankAccount("John", "Doe", 100);
console.log(`Initial Balance: $${myAccount.getBalance()}`);
myAccount.deposit(50);
myAccount.withdraw(30);
