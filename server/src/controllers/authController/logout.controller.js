
const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/"
  });

  return res.status(200).json({
    success: true,
    message: "Logout Successfully"
  });
};

module.exports = logout;
