exports.validateUsername = (username) => {
  const regex = /^[a-zA-Z0-9]{1,18}$/;
  return regex.test(username);
};

exports.validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

exports.validatePassword = (password) => {
  // Minimum 6 chars, at least 1 letter & 1 number
  const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
  return regex.test(password);
};
