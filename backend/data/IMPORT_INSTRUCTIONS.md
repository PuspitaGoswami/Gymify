# 📦 MongoDB Data Import Instructions

## ✅ Available JSON Files

All JSON files are ready in `backend/data/` directory:

1. ✅ **exercises.json** - 57 exercises (ready to import)
2. ✅ **users.json** - 4 user accounts (ready to import)
3. ✅ **favorites.json** - Sample favorites (use automated script)
4. ✅ **workoutplans.json** - Sample workout plans (use automated script)

## 🚀 Quick Start - Automated Import (Easiest Method)

Run this single command to import everything:

```bash
cd backend
npm run import-data
```

This will automatically:
- ✅ Import all 57 exercises
- ✅ Import 4 users (admin, testuser, john_doe, jane_smith)
- ✅ Create sample favorites with proper ObjectId relationships
- ✅ Create sample workout plans with proper ObjectId relationships

## 📋 Manual Import (Using MongoDB Compass)

### Step 1: Import Exercises
1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Select database: `gymjunkies`
4. Click "Add Data" → "Import File"
5. Select: `backend/data/exercises.json`
6. Collection name: `exercises`
7. Click "Import"

### Step 2: Import Users
1. In MongoDB Compass, same database
2. Click "Add Data" → "Import File"
3. Select: `backend/data/users.json`
4. Collection name: `users`
5. Click "Import"

### Step 3: Import Favorites (Optional)
**Note:** You need to replace ObjectIds first. See instructions below.

### Step 4: Import Workout Plans (Optional)
**Note:** You need to replace ObjectIds first. See instructions below.

## 🔑 Default Login Credentials

After importing, you can login with:

| Username | Password | Role |
|----------|----------|------|
| admin | password123 | admin |
| testuser | password123 | user |
| john_doe | password123 | user |
| jane_smith | password123 | user |

## 📊 Data Summary

- **Exercises**: 57 exercises across multiple categories
- **Users**: 4 accounts (1 admin, 3 users)
- **Categories**: Strength, Cardio, Yoga, Flexibility, General

## 📝 File Locations

All files are in: `backend/data/`

- `exercises.json` - Complete exercise database
- `users.json` - User accounts with hashed passwords
- `favorites.json` - Sample favorites (needs ObjectId replacement for manual import)
- `workoutplans.json` - Sample workout plans (needs ObjectId replacement for manual import)
- `import-all-data.js` - Automated import script (handles ObjectIds automatically)

## ⚠️ Important Notes

1. **Use the automated script** (`npm run import-data`) for easiest import - it handles all ObjectId relationships
2. For manual import, import exercises and users first, then note their ObjectIds
3. All passwords are pre-hashed (bcrypt) - default password is `password123`
4. The automated script creates sample favorites and workout plans automatically

## 🎯 Recommended Approach

**Use the automated script:**
```bash
npm run import-data
```

This is the easiest and most reliable method!

