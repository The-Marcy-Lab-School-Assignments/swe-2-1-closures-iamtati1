const makeIdFunc = () => {
  let count = 0;
  const ID = () => {
    count += 1; //increments
    return count; //then returns a new value
  };
  return ID; //return the inner function
};

const idMaker1 = makeIdFunc();

console.log(idMaker1()); // 1
console.log(idMaker1()); // 2
console.log(idMaker1()); // 3

const idMaker2 = makeIdFunc();

console.log(idMaker2()); // 1
console.log(idMaker2()); // 2
console.log(idMaker2()); // 3



const makePasswordChecker = (correctPassword) => { //outer creates and returns the check password function.
  let failedAttempts = 0;                          //the closure closes over the variables failedAttempts and isLocked.
  let isLocked = false;

  const checkPassword = (attempt) => { //Inner the one that actually checks the passwords
    if (isLocked) {
      return "Account locked";
    }
    if (attempt === correctPassword) {
      return true;
    }
    failedAttempts++;

    if (failedAttempts >= 3) {
      isLocked = true;
    }
    return false;
  };

  return checkPassword;
};

const checkPassword = makePasswordChecker("secret123");

console.log(checkPassword("wrong")); // false
console.log(checkPassword("incorrect")); // false
console.log(checkPassword("secret123")); // true

const anotherChecker = makePasswordChecker("pass456");
console.log(anotherChecker("wrong1")); // false
console.log(anotherChecker("wrong2")); // false
console.log(anotherChecker("wrong3")); // false
console.log(anotherChecker("pass456")); // "Account locked"



const makeMultiplier = (multiplier) => {
  const arrOfNums = (arr) => {
    return arr.map((number) => number * multiplier);
  };
  return arrOfNums;
};

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double([1, 2, 3, 4])); // [2, 4, 6, 8]
console.log(triple([1, 2, 3, 4])); // [3, 6, 9, 12]
console.log(double([5, 10, 15])); // [10, 20, 30]




const makeFilterByLength = (maxLength) => {
  const filterByLength = (arr) => {
    return arr.filter((str) => str.length <= maxLength);
  };
  return filterByLength;
};

const getShorterThan4 = makeFilterByLength(4);
const getShorterThan6 = makeFilterByLength(6);

const animals = ['cat', 'dog', 'elephant', 'bird', 'llama'];
console.log(getShorterThan4(animals)); // ['cat', 'dog', 'bird']
console.log(getShorterThan6(animals)); // ['cat', 'dog', 'bird', 'llama']



const makeGradeTracker = () => {
  const grades = []; // private array (closure)

  const addGrade = (grade) => {
    if (grade >= 0 && grade <= 100) {
      grades.push(grade);
      return true;
    }
    return false;
  };

  const getAverage = () => {
    if (grades.length === 0) {
      return 0;
    }
    const sum = grades.reduce((total, grade) => total + grade, 0);
    return sum / grades.length;
  };

  return {
    addGrade,
    getAverage,
  };
};

const studentGrades = makeGradeTracker();

console.log(studentGrades.addGrade(90)); // true
console.log(studentGrades.addGrade(85)); // true
console.log(studentGrades.addGrade(80)); // true

console.log(studentGrades.getAverage()); // 85

console.log(studentGrades.addGrade(150)); // false
console.log(studentGrades.getAverage()); // 85 (still the same)

console.log(studentGrades.grades); // undefined

const makeShoppingList = () => {
  const items = [];

  return {
    getItems: () => [...items],

    addItem: (item) => {
      items.push(item);
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`);
      return items.length;
    },

    removeItem: (item) => {
      const index = items.indexOf(item);
      if (index !== -1) {
        items.splice(index, 1);
        console.log(`${item} successfully removed. You now have ${items.length} item(s).`);
        return true;
      } else {
        console.log(`${item} not found.`);
        return false;
      }
    }
  };
};

const myList = makeShoppingList();

console.log(myList.getItems()); // []

myList.addItem('eggs'); // prints "eggs successfully added! Now you have 1 item(s)."
myList.addItem('milk'); // prints "milk successfully added! Now you have 2 item(s)."
myList.addItem('bread'); // prints "bread successfully added! Now you have 3 item(s)."

console.log(myList.getItems()); // ['eggs', 'milk', 'bread']

myList.removeItem('milk'); // prints "milk successfully removed. You now have 2 item(s).
console.log(myList.getItems()); // ['eggs', 'bread']

const wasRemoved = myList.removeItem('apples'); // prints "apples not found."
console.log(wasRemoved); // false

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
