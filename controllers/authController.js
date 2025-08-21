//actual logic is written here 

import bcrypt from "bcrypt"
import User from "../models/User"

// Signup
export const signup = async (req , res) => {
    try {
        const { username , email, password } = req.body

        // Check if user exists
        const existingUser = await User.findOne({ email })
        if (existingUser) return res.status(400).json({ msg: "User already exists" });

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Save the user
        const newUser = new User({ username, email, password: hashedPassword})
        await newUser.save()

        res.status(201).json({ msg: "User created successfully" });
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });

    }
}

// Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check user
        const user = await User.findOne({email})
        if(!user) return res.status(400).json({ msg: "Invalid credentials" });

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

        res.json({ msg: "Login successful" });
    } catch (error) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
}