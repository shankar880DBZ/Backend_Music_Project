const jwt = require("jsonwebtoken");

const AuthUser = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(403).json({
      message: "Unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    console.error(error.message);
    return res.status(403).json({ message: "Unauthorized " });
  }
};

module.exports = {AuthUser}