const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  console.log("inside Jwt middleware");

  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json("Authorization header missing");
    }

    const token = authHeader.split(" ")[1];

    const jwtVerification = jwt.verify(token, process.env.jwtKey);

    // ✅ attach FULL payload (important)
    req.payload = jwtVerification;

    next();
  } catch (err) {
    return res.status(401).json("Authentication failed");
  }
};

module.exports = jwtMiddleware;
