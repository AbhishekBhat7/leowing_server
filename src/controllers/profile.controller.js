const profileService = require('../services/profile.service');

const saveProfile = async (req, res, next) => {
  try {
    const { dateOfBirth, email, gender, phoneNumber, location } = req.body;

    if (!dateOfBirth || !email || !gender || !phoneNumber || !location) {
      return res.status(400).json({
        success: false,
        message: 'dateOfBirth, email, gender, phoneNumber and location are required',
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth) || isNaN(Date.parse(dateOfBirth))) {
      return res.status(400).json({ success: false, message: 'dateOfBirth must be in YYYY-MM-DD format' });
    }

    const profile = await profileService.saveProfile(req.user.id, {
      dateOfBirth,
      email: email.toLowerCase(),
      gender,
      phoneNumber: String(phoneNumber),
      location,
    });

    res.json({ success: true, message: 'Profile saved successfully', data: profile });
  } catch (err) {
    next(err);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const profile = await profileService.getProfile(req.user.id);
    res.json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
};

module.exports = { saveProfile, getProfile };
