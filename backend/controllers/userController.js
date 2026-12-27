import * as userService from "../services/userService.js";

export const createUsersTable = async (req, res) => {
  try {
    await userService.createUsersTable();

    res.status(200).json({
      message: "Table created successfully",
    });
  } catch (error) {
    console.error("Error creating table:", error);
    res.status(500).json({ error: error.message });
  }
};

export const signUp = async (req, res) => {
  try {
    const { name, email } = req.body;

    const { user, token } = await userService.signUp(name, email);

    res.status(201).json({
      message: "Signup successful",
      token,
      userData: user,
    });
  } catch (error) {
    console.error("Signup error:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};
