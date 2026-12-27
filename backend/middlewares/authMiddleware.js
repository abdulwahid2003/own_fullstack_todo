import jwt from "jsonwebtoken";

export const verifyJWT = (req, res, next) => {
  const token = req.headers.authorization; // Assuming the token is sent in the Authorization header as "Bearer <token>"
  console.log("Token received:", token);
  if (!token) {
    return res.status(403).json({ message: "No token provided" });
  }

  jwt.verify(token, "secretKey", (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    req.userId = decoded.id;
    next();
  });
};
