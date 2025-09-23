import User from "../models/users.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json({
      success: true,
      users,
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ 
      success: false,
      message: "Failed to fetch users",
      error: error.message 
    });
  }
};

export const createUser = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      currentCompany,
      experience,
      motivation,
      position,
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User with this email already exists",
      });
    }
    
    // Create new user instance
    const user = new User({
      firstName,
      lastName,
      email,
      phone,
      currentCompany,
      experience,
      motivation,
      position,
    });

    // Save user to database
    const newUser = await user.save();

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      user: newUser,
    });
  } catch (error) {
    console.error('Error creating user:', error);
    
    // Handle specific PostgreSQL errors
    if (error.code === '23505') { // Unique constraint violation
      return res.status(400).json({
        success: false,
        message: "User with this email already exists",
      });
    }

    res.status(500).json({ 
      success: false,
      message: "Failed to submit application",
      error: error.message 
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const updateData = req.body;

    // Convert camelCase to snake_case for database
    const dbUpdateData = {};
    for (const [key, value] of Object.entries(updateData)) {
      switch (key) {
        case 'firstName':
          dbUpdateData.first_name = value;
          break;
        case 'lastName':
          dbUpdateData.last_name = value;
          break;
        case 'currentCompany':
          dbUpdateData.current_company = value;
          break;
        default:
          dbUpdateData[key] = value;
      }
    }

    const updatedUser = await User.updateById(userId, dbUpdateData);
    
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ 
      success: false,
      message: "Failed to update user",
      error: error.message 
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const deletedUser = await User.deleteById(userId);
    
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User deleted successfully",
      user: deletedUser,
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ 
      success: false,
      message: "Failed to delete user",
      error: error.message 
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const userId = req.params.userId;
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ 
      success: false,
      message: "Failed to fetch user",
      error: error.message 
    });
  }
};
