

import jwt from "jsonwebtoken";

// Middleware function to authenticate JWT tokens.
// Checks for a valid token in the Authorization header.
// Attaches decoded user information to the request object if valid.
const authenticateToken = (req, res, next) => {
  try {
    // Retrieve the authorization header from the request
    const authHeader = req.headers.authorization;

    // Check if the authorization header is present
    if (!authHeader) {
      return res.status(401).json({
        message: "Access Token missing",
      });
    }

    // Extract the token from the header (assuming 'Bearer <token>' format)
    const token = authHeader.split(" ")[1];

    // Verify that a token was extracted
    if (!token) {
      return res.status(401).json({
        message: "Invalid Token format",
      });
    }

    // Verify the token using the secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the decoded user information to the request object
    req.user = decoded;

    // Proceed to the next middleware or controller
    next();
  } catch (err) {
    // Log any errors during token verification
    console.error("Error in authenticateToken middleware", err);
    // Return a forbidden response for invalid or expired tokens
    return res.status(403).json({
      message: "Invalid or expired token",
    });
  }
};

export { authenticateToken };
