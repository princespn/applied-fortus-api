/**
 * This middleware is used for provide role base access to a route.
 */
const authorizeRole = (roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Forbidden: insufficient rights" });
  }
  next();
};

export default authorizeRole;
