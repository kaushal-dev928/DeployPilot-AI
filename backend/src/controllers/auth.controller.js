
import {
  registerUser,
  loginUser
} from "../services/auth.service.js";


export const registerController = async (req, res) => {
  try {
    const { name, email, password, companyName } = req.body;

    if (!name || !email || !password || !companyName) {
      return res.status(400).json({
        success: false,
        message: "Name, email, password and company name are required",
      });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof companyName !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields must be valid strings",
      });
    }

    if (
      !name.trim() ||
      !email.trim() ||
      !companyName.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Fields cannot be empty",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const result = await registerUser({
      name,
      email,
      password,
      companyName,
    });

    return res.status(201).json({
      success: true,
      message: "Organization and admin account created successfully",
      data: result,
    });

  } catch (error) {
    console.error("Registration error:", error.message);

    if (
      error.message === "Email already registered" ||
      error.message === "Company name already registered"
    ) {
      return res.status(409).json({
        success: false,
        message: error.message,
      });
    }

    if (error.message === "Invalid company name") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
};




export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const result = await loginUser({
      email,
      password,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });

  } catch (error) {
    console.error("Login error:", error.message);

    if (error.message === "Invalid email or password") {
      return res.status(401).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};
