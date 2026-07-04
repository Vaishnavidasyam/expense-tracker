const AuthService = require('../services/AuthService');

exports.register = async (req, res) => {
  try {
    const user = await AuthService.register(req.body);
    res.status(201).json({ message: 'User registered successfully', user: { id: user._id, email: user.email, name: user.name } });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await AuthService.login(email, password);
    res.json({ 
      token, 
      user: { id: user._id, email: user.email, name: user.name, preferences: user.preferences } 
    });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};
