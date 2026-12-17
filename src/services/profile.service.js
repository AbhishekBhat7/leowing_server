const db = require('../config/db');
const AppError = require('../utils/AppError');

const PROFILE_FIELDS = `id, user_id, TO_CHAR(date_of_birth, 'YYYY-MM-DD') AS date_of_birth,
  email, gender, phone_number, location, created_at, updated_at`;

// Creates the profile the first time, updates it after that
const saveProfile = async (userId, { dateOfBirth, email, gender, phoneNumber, location }) => {
  const { rows } = await db.query(
    `INSERT INTO profiles (user_id, date_of_birth, email, gender, phone_number, location)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (user_id) DO UPDATE SET
       date_of_birth = EXCLUDED.date_of_birth,
       email         = EXCLUDED.email,
       gender        = EXCLUDED.gender,
       phone_number  = EXCLUDED.phone_number,
       location      = EXCLUDED.location,
       updated_at    = NOW()
     RETURNING ${PROFILE_FIELDS}`,
    [userId, dateOfBirth, email, gender, phoneNumber, location]
  );

  return rows[0];
};

const getProfile = async (userId) => {
  const { rows } = await db.query(`SELECT ${PROFILE_FIELDS} FROM profiles WHERE user_id = $1`, [userId]);
  if (!rows[0]) throw new AppError('Profile not found', 404);
  return rows[0];
};

module.exports = { saveProfile, getProfile };
