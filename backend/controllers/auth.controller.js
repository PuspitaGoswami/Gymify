const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { User } = require("../src/db");

const SECRET = "aswe-secret-key";

exports.register = async (req, res) => {
  try {
    const { username, password, email } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

    const user = new User({
      username,
      password: hashedPassword,
      email: email || null,
      role: "user",
    });

    await user.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    if (err.code === 11000) {
        return res.status(409).json({ error: "User already exists" });
      }
    res.status(500).json({ error: "Registration failed" });
    }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await User.findOne({ email });

      if (!user) {
      console.log(`Login attempt failed: User with email '${email}' not found`);
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const valid = bcrypt.compareSync(password, user.password);

      if (!valid) {
      console.log(`Login attempt failed: Invalid password for user with email '${email}'`);
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const token = jwt.sign(
      { id: user._id.toString(), username: user.username, role: user.role || "user" },
        SECRET,
      { expiresIn: "24h" }
    );

    console.log(`Login successful for user with email '${email}'`);
    res.json({
      token,
      user: {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role || "user",
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ error: "Username is required" });
    }

    const user = await User.findOne({ username });

    if (!user) {
      // Don't reveal if user exists for security
      return res.json({ message: "If user exists, reset token has been generated" });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = Date.now() + 3600000; // 1 hour

    user.resetToken = resetToken;
    user.resetTokenExpiry = resetTokenExpiry;
    await user.save();

    // In production, send email with resetToken
    res.json({
      message: "Reset token generated",
      resetToken, // In production, remove this and send via email
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to generate reset token" });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;

    if (!resetToken || !newPassword) {
      return res.status(400).json({ error: "Reset token and new password are required" });
    }

    const user = await User.findOne({
      resetToken,
      resetTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ error: "Invalid or expired reset token" });
    }

    const hashedPassword = bcrypt.hashSync(newPassword, 10);

    user.password = hashedPassword;
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await user.save();

    res.json({ message: "Password reset successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to reset password" });
  }
};

exports.resetPasswordSimple = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({ error: "Email and new password are required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const hashedPassword = bcrypt.hashSync(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Password reset successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to reset password" });
  }
};
