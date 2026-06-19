// User Management System

// User Class
class User {
    #userName;
    #mobileNum;
    #age;

    constructor(userName, mobileNum, age) {
        this.#userName = userName;
        this.#mobileNum = mobileNum;
        this.#age = age;
    }

    // Method to get user details
    getUserDetails() {
        return `Username: ${this.#userName}
Mobile: ${this.#mobileNum}
Age: ${this.#age}`;
    }

    // Method to check if user is adult
    isAdult() {
        return this.#age >= 18;
    }
}

// Creating User Objects
const user1 = new User("Alice", "9876543210", 25);
const user2 = new User("Bob", "9123456780", 30);
const user3 = new User("Charlie", "9001122334", 17);

// Storing Users in an Array
const users = [user1, user2, user3];

for (let i = 0; i < users.length; i++) {
    console.log(users[i].getUserDetails());
    console.log("Adult:", users[i].isAdult());
    console.log("----------------");
}


//  Working with JSON Data
console.log("\nWorking with JSON Data\n");
// Create JSON Data
const jsonData = `[
    { "username": "Alice", "mobileNum": "9876543210", "age": 25 },
    { "username": "Bob", "mobileNum": "9123456780", "age": 30 },
    { "username": "Charlie", "mobileNum": "9001122334", "age": 17 }
]`;

// Convert JSON to JavaScript Object
const jsonUsers = JSON.parse(jsonData);

jsonUsers.forEach(user => {
    console.log(`${user.username} - ${user.mobileNum} - ${user.age}`);
});

// Convert Object Back to JSON
const jsonOutput = JSON.stringify(jsonUsers,null,2)

console.log(jsonOutput);