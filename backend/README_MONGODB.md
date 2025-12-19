# MongoDB Setup Instructions

## Prerequisites
1. Install MongoDB on your system
   - Windows: Download from https://www.mongodb.com/try/download/community
   - Mac: `brew install mongodb-community`
   - Linux: Follow MongoDB installation guide

2. Start MongoDB service
   - Windows: MongoDB should start automatically as a service
   - Mac/Linux: `mongod` (or `brew services start mongodb-community` on Mac)

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create a `.env` file in the `backend` directory:
```
MONGODB_URI=mongodb://localhost:27017/gymjunkies
```

Or use MongoDB Atlas (cloud):
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gymjunkies
```

## Import Data

1. Make sure MongoDB is running

2. Run the import script:
```bash
node data/import-data.js
```

This will:
- Connect to MongoDB
- Import exercises from `data/exercises.json`
- Import sample users from `data/users.json`
- Create default admin and test user accounts

## Default Login Credentials

After importing data, you can login with:
- **Admin**: username: `admin`, password: `password123`
- **User**: username: `testuser`, password: `password123`

## Manual Data Import (Alternative)

If you prefer to import manually using MongoDB Compass or mongoimport:

### Using mongoimport:
```bash
# Import exercises
mongoimport --db gymjunkies --collection exercises --file data/exercises.json --jsonArray

# Import users (Note: passwords are already hashed)
mongoimport --db gymjunkies --collection users --file data/users.json --jsonArray
```

### Using MongoDB Compass:
1. Open MongoDB Compass
2. Connect to your MongoDB instance
3. Select the `gymjunkies` database
4. For each collection (exercises, users):
   - Click "Add Data" → "Import File"
   - Select the corresponding JSON file from `backend/data/`
   - Choose "JSON or CSV file"
   - Click "Import"

## Data Files Structure

- `data/exercises.json` - Exercise data (name, category, instructions, videoLink, image)
- `data/users.json` - User accounts (username, hashed password, email, role)

## Notes

- Passwords in `users.json` are already hashed using bcrypt
- Default password for all test users is: `password123`
- You can add more exercises to `exercises.json` following the same format
- The database will be created automatically when you first connect

