/**
 * Validate username rules:
 * - Only letters and numbers
 * - No special characters or spaces
 * - Length between 3 and 18 characters
 *
 * @param {string} username
 * @returns {boolean} true if valid, false otherwise
 */
const validateUsername = (username) => {
  if (!username) return false;
  const regex = /^[a-zA-Z0-9]{3,18}$/;
  return regex.test(username);
};

module.exports = validateUsername;
