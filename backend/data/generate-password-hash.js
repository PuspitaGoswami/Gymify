const bcrypt = require("bcrypt");

// Generate password hash for "password123"
const password = "password123";
const hash = bcrypt.hashSync(password, 10);

console.log("Password:", password);
console.log("Hash:", hash);

// Verify the hash
const isValid = bcrypt.compareSync(password, hash);
console.log("Hash verification:", isValid ? "✅ Valid" : "❌ Invalid");

