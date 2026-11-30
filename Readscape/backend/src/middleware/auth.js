const jwt = require("jsonwebtoken");

// Protects a route: requires "Authorization: Bearer <token>".
// On success, sets req.user = { id, email }.
function requireAuth(req, res, next) {

  console.log("[NODE AUTH] Middleware reached: ", req.originalUrl);

  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  console.log("[NODE AUTH] Authorization header existsL ", !!header);
  console.log("[NODE AUTH] Token exists:", !!token);

  if (scheme !== "Bearer" || !token) {
    console.log("[NODE AUTH] Missing Bearer token");

    return res.status(401).json({ message: "Please log in to continue." });
  }

  try {

    console.log("[NODE AUTH] Secret configured:", Boolean(process.env.JWT_SECRET));

    console.log("[NODE AUTH] Secret length:", process.env.JWT_SECRET?.length);

    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });

    console.log("[NODE AUTH] JWT verified successfully");

    const userId = Number(payload.sub);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      console.error("[NODE AUTH] Invalid user ID");

      return res.status(401).json({
        message: "Invalid user identity."
      });
    }

    req.user = { id: Number(payload.sub), email: payload.email };

    console.log("[NODE AUTH] User ID:", req.user.id);

  } catch {

    console.error("[NODE AUTH] Verification failed:", {
      name: err.name, message: err.message
    });

    return res.status(401).json({ message: "Your session has expired. Please log in again." });
  }

  next();
  
}

module.exports = requireAuth;
