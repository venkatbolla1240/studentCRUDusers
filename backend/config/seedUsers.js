const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Creates the two demo accounts once. Existing accounts/passwords are never overwritten.
async function seedUsers() {
    const accounts = [
        { username: process.env.ADMIN_USERNAME || "Administrator", email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, role: "admin" },
        { username: process.env.USER_USERNAME || "Student User", email: process.env.USER_EMAIL, password: process.env.USER_PASSWORD, role: "user" }
    ];

    for (const account of accounts) {
        if (!account.email || !account.password) {
            throw new Error("Set ADMIN_EMAIL, ADMIN_PASSWORD, USER_EMAIL and USER_PASSWORD in backend environment variables");
        }
        const existing = await User.findOne({ email: account.email.toLowerCase() });
        if (!existing) {
            const hashedPassword = await bcrypt.hash(account.password, 12);
            await User.create({ username: account.username, email: account.email, password: hashedPassword, role: account.role });
            console.log(`${account.role} account created: ${account.email}`);
        }
    }
}

module.exports = seedUsers;
