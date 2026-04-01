
// Returns the sum of the two numbers along with the operation details.

const add = (req, res) => {
  try {
    // Extract the two numbers from the request body
    const { num1, num2 } = req.body;

    // Check if both numbers are provided
    if (num1 === undefined || num2 === undefined) {
      return res
        .status(400)
        .json({ message: "Both num1 and num2 are required" });
    }

    // Validate numeric inputs
    const a = Number(num1);
    const b = Number(num2);
    if (isNaN(a) || isNaN(b)) {
      return res
        .status(400)
        .json({ message: "num1 and num2 must be valid numbers" });
    }

    // Perform the addition operation
    const result = a + b;

    // Return the result with operation details
    return res.status(200).json({
      operation: "addition",
      result,
      performedBy: req.user.username,
    });
  } catch (err) {
    // Log any errors that occur during addition
    console.error("Error in addition controller", err);
    // Return an internal server error response
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


// Returns the difference of num1 - num2.

const subtract = (req, res) => {
  try {
    // Extract the two numbers from the request body
    const { num1, num2 } = req.body;

    // Check if both numbers are provided
    if (num1 === undefined || num2 === undefined) {
      return res
        .status(400)
        .json({ message: "Both num1 and num2 are required" });
    }

    // Validate numeric inputs
    const a = Number(num1);
    const b = Number(num2);
    if (isNaN(a) || isNaN(b)) {
      return res
        .status(400)
        .json({ message: "num1 and num2 must be valid numbers" });
    }

    // Perform the subtraction operation
    const result = a - b;

    // Return the result with operation details
    return res.status(200).json({
      operation: "subtraction",
      result,
      performedBy: req.user.username,
    });
  } catch (err) {
    // Log any errors that occur during subtraction
    console.error("Error in subtraction controller", err);
    // Return an internal server error response
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


// Returns the product of the two numbers.
const multiply = (req, res) => {
  try {
    // Extract the two numbers from the request body
    const { num1, num2 } = req.body;

    // Check if both numbers are provided
    if (num1 === undefined || num2 === undefined) {
      return res
        .status(400)
        .json({ message: "Both num1 and num2 are required" });
    }

    // Validate numeric inputs
    const a = Number(num1);
    const b = Number(num2);
    if (isNaN(a) || isNaN(b)) {
      return res
        .status(400)
        .json({ message: "num1 and num2 must be valid numbers" });
    }

    // Perform the multiplication operation
    const result = a * b;

    // Return the result with operation details
    return res.status(200).json({
      operation: "multiplication",
      result,
      performedBy: req.user.username,
    });
  } catch (err) {
    // Log any errors that occur during multiplication
    console.error("Error in multiplication controller", err);
    // Return an internal server error response
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


// Returns the quotient of num1 divided by num2, with check for division by zero.
const divide = (req, res) => {
  try {
    // Extract the two numbers from the request body
    const { num1, num2 } = req.body;

    // Check if both numbers are provided
    if (num1 === undefined || num2 === undefined) {
      return res
        .status(400)
        .json({ message: "Both num1 and num2 are required" });
    }

    // Validate numeric inputs
    const a = Number(num1);
    const b = Number(num2);
    if (isNaN(a) || isNaN(b)) {
      return res
        .status(400)
        .json({ message: "num1 and num2 must be valid numbers" });
    }

    // Check for division by zero
    if (b === 0) {
      return res
        .status(400)
        .json({ message: "Division by zero is not allowed" });
    }

    // Perform the division operation
    const result = a / b;

    // Return the result with operation details
    return res.status(200).json({
      operation: "division",
      result,
      performedBy: req.user.username,
    });
  } catch (err) {
    // Log any errors that occur during division
    console.error("Error in division controller", err);
    // Return an internal server error response
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export { add, subtract, multiply, divide };
