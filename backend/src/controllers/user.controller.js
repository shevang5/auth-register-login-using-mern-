const userSchema = require("../models/user.model");
const bcrypt = require("bcryptjs");

// Controller for registering a user
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await userSchema.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create a new user
    const hashedPassword = await bcrypt.hash(password.toString(), 10);

const user = new userSchema({ name, email, password: hashedPassword });
    
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const user = await userSchema.findOne({ email });
if (!user) return res.status(401).json({ message: "Invalid credentials" });

const isMatch = await bcrypt.compare(password.toString(), user.password);



if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });


    // Login successful
    res.status(200).json({ message: "Login successful", userId: user._id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
// Export the controller
module.exports = { registerUser,loginUser };
