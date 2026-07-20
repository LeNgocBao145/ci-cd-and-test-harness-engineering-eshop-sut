function parseBearerToken(authHeader) {
  if (!authHeader || typeof authHeader !== "string") {
    return null;
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]) {
    return null;
  }

  return parts[1];
}

/**
 * Validates password strength per FR-01:
 * - Min 8 chars
 * - At least 1 uppercase, 1 lowercase, 1 digit, 1 special char (@$!%*?&)
 */
function isStrongPassword(password) {
  if (typeof password !== "string") return false;
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);
}

module.exports = {
  parseBearerToken,
  isStrongPassword,
};