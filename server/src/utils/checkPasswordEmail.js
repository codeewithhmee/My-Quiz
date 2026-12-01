const checkPassword = function (password) {
  const messageLength =
    "Password length must be greater than 4 and smaller than 15.";
  const upper_lower =
    "Password must contain at least one uppercase, one lowercase and one number";

  if (password.length <= 4 || password.length >= 15) {
    return messageLength;
  }

  let hasUpper = false;
  let hasLower = false;
  let hasNumber = false;

  for (let i = 0; i < password.length; i++) {
    const ch = password.charAt(i);

    if (ch >= "A" && ch <= "Z") hasUpper = true;
    else if (ch >= "a" && ch <= "z") hasLower = true;
    else if (ch >= "0" && ch <= "9") hasNumber = true;
  }

  if (!hasUpper || !hasLower || !hasNumber) {
    return upper_lower;
  }

  return null; // null means the password is valid
};

const checkValidEmail = function (email) {
  const message = "Please enter a valid email address.";

  if (typeof email !== "string") return message;

  const trimmed = email.trim();

  if (trimmed.length === 0 || trimmed.length > 254) return message;

  // something@something.something, with no spaces
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!emailRegex.test(trimmed)) return message;

  return null; // null means the email is valid
};

module.exports = { checkPassword, checkValidEmail };