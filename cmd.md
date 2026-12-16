Run npm run db:init once to create the tables.

Run npm run dev. You should see "Connected to PostgreSQL".



Signup: POST /api/auth/signup

{ "name": "Abhi", "email": "abhi@test.com", "password": "123456" }



Login: POST /api/auth/login

{ "email": "abhi@test.com", "password": "123456" }
  