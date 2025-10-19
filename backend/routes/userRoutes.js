const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const parser = require('../middlewares/multer');
const { updateProfile, changeProfilePic } = require('../controllers/userController');

router.put('/update', protect, updateProfile);
router.put('/profile-pic', protect, parser.single('profilePic'), changeProfilePic);

module.exports = router;
