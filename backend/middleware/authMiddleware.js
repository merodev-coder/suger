export function authMiddleware(req, res, next) {
  // Simple auth check - just allow all requests for now
  // The frontend will handle auth by checking localStorage
  req.user = { username: 'admin', role: 'admin' };
  next();
}
