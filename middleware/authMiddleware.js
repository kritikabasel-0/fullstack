const authMiddleware = (request, response, next) => {
  try {
    const token = request.headers.authorization.split(" ")[1];
  } catch (error) {
    return response.status(500).json({ message: "Internal server error" });
  }
};
