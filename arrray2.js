let numbers = [10, 20, 30, 40, 50];
console.log("Original array:", numbers);

// 1. push() → add element at the end
numbers.push(60);
console.log("After push(60):", numbers);

// 2. pop() → remove the last element
numbers.pop();
console.log("After pop():", numbers);

// 3. shift() → remove the first element
numbers.shift();
console.log("After shift():", numbers);

// 4. unshift() → add element at the start
numbers.unshift(5);
console.log("After unshift(5):", numbers);
