import jwt from "jsonwebtoken";


// Returns a JWT token upon successful authentication.
const login = (req, res) => {
  try {
    // Extract username and password from the request body
    const { username, password } = req.body;

    // Check if both username and password are provided
    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

   
    const user = {
      username: "admin",
      password: "pass1234",
    };

    // Verify that the provided credentials match the stored user
    if (username !== user.username || password !== user.password) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Prepare the payload for the JWT token containing user information
    const payload = {
      username: user.username,
    };

    // Generate a JWT token with the payload, secret key, and expiration time
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    });

    // Return a successful response with the generated token
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (err) {
    // Log any errors that occur during the login process
    console.error("Error in login controller", err);
    // Return an internal server error response
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export { login };
