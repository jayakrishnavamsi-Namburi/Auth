const User = require('../models/User');
const cloudinary = require('../config/cloudinary');
const { hashPassword } = require('../utils/hashPassword');
const { validateUsername } = require('../middlewares/validateInput');

// Update profile info (name, username)
exports.updateProfile = async (req, res) => {
  try {
    const { name, username } = req.body;
    const user = await User.findById(req.user._id);

    if (username) {
      if (!validateUsername(username)) return res.status(400).json({ msg: 'Invalid username' });
      const existingUsername = await User.findOne({ username });
      if (existingUsername && existingUsername._id.toString() !== req.user._id.toString()) {
        return res.status(400).json({ msg: 'Username already exists' });
      }
      user.username = username;
    }

    if (name) user.name = name;
    await user.save();
    res.status(200).json({ msg: 'Profile updated successfully', user });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Change profile picture
exports.changeProfilePic = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });

    // Delete old profile pic from Cloudinary if exists
    if (user.profilePic) {
      const publicId = user.profilePic.split('/').pop().split('.')[0];
      await cloudinary.uploader.destroy(`profilePics/${publicId}`);
    }

    user.profilePic = req.file.path; // Cloudinary file path
    await user.save();

    res.status(200).json({ msg: 'Profile picture updated', profilePic: user.profilePic });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
