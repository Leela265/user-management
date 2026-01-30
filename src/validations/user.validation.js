const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateUser = (req, res, next) => {
  const { name, email, password, age } = req.body;
  const errors = [];

  if (!name || typeof name !== "string" || name.trim() === "") {
    errors.push("Name is required and must be a non-empty string.");
  }

  if (!email || !emailRegex.test(email)) {
    errors.push("Valid email is required.");
  }

  if (!password || password.length < 8) {
    errors.push("Password is required and must be at least 8 characters long.");
  }

  if (age !== undefined) {
    if (typeof age !== "number" || age < 18) {
      errors.push("Age must be a number and at least 18.");
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

module.exports = { validateUser };
