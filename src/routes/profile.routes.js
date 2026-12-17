const express = require('express');
const auth = require('../middlewares/auth');
const profileController = require('../controllers/profile.controller');

const router = express.Router();

router.post('/', auth, profileController.saveProfile);
router.get('/', auth, profileController.getProfile);

module.exports = router;
