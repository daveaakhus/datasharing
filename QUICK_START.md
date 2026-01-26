# Quick Start Guide - Summer Camp Planner

## Installation Complete! ✅

Your Summer Camp Planner application has been successfully installed with:
- ✓ 10 Oakland summer camps
- ✓ 2 sample families (Johnson & Smith)
- ✓ 3 sample campers (Emma, 7; Olivia, 7; Liam, 9)
- ✓ 80 camp sessions (8 weeks from June-August 2026)
- ✓ 8 sample reviews

## How to Run the Application

### Option 1: Run Backend and Frontend Separately (Recommended)

**Terminal 1 - Start the Backend Server:**
```bash
cd /home/user/datasharing
npm start
```
Server will run at: http://localhost:5000

**Terminal 2 - Start the Frontend:**
```bash
cd /home/user/datasharing/client
npm start
```
React app will open at: http://localhost:3000

### Option 2: Run Both Simultaneously

If you have `concurrently` installed (included in dev dependencies):
```bash
cd /home/user/datasharing
npm run dev:all
```

## First Steps in the App

1. **Dashboard** - Overview of your family's summer camp planning
2. **Family Profile** - Add/edit campers and their interests
3. **Browse Camps** - Explore 10 Oakland summer camps
4. **Recommendations** - See smart recommendations based on your preferences
5. **Schedule** - Manage enrollments and track conflicts

## Sample Families Included

### Johnson Family
- Location: 123 Main St, Oakland, CA
- Budget: $500/week
- Max Drive Time: 20 minutes
- Camper: Emma (7 years old) - interested in arts, swimming, nature

### Smith Family
- Location: 456 Oak Ave, Oakland, CA
- Budget: $450/week
- Max Drive Time: 25 minutes
- Campers:
  - Olivia (7 years old) - interested in sports, dance, science
  - Liam (9 years old) - interested in robotics, sports, gaming

## Sample Camps Loaded

1. Oakland Parks & Recreation Day Camp - $275/week
2. Chabot Space & Science Center Camp - $450/week (STEM)
3. Oakland Zoo Wild Explorers Camp - $395/week (Nature)
4. Destiny Arts Center - $350/week (Performing Arts)
5. East Bay Sports Camp - $325/week (Sports)
6. Tech Kids Unlimited - $475/week (Technology)
7. Lake Temescal Day Camp - $295/week (Outdoor)
8. Young Artists Studio - $380/week (Visual Arts)
9. Oakland Adventure Camp - $425/week (Adventure)
10. Music & Arts Summer Workshop - $410/week (Music)

## Key Features to Try

### 1. Browse and Filter Camps
- Filter by category (Sports, STEM, Arts, etc.)
- Set maximum cost per week
- Search by activity keywords

### 2. Get Smart Recommendations
The recommendation algorithm considers:
- Distance from home (30%)
- Cost vs budget (25%)
- Camp ratings (20%)
- Age appropriateness (15%)
- Interest matching (10%)

### 3. Build Your Schedule
- Add camps to your interested list
- Enroll campers in specific weeks
- Automatically detect scheduling conflicts
- Track total costs vs budget

### 4. Coordinate Between Families
- Switch between Johnson and Smith families
- See which camps work for multiple campers
- Plan carpooling opportunities

## API Endpoints

If you want to interact with the API directly:

- `GET http://localhost:5000/api/families` - List all families
- `GET http://localhost:5000/api/camps` - List all camps
- `GET http://localhost:5000/api/families/1/recommendations` - Get recommendations
- `GET http://localhost:5000/api/families/1/schedule` - View schedule
- `GET http://localhost:5000/api/families/1/conflicts` - Check conflicts

## Troubleshooting

**Port already in use:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use a different port
PORT=5001 npm start
```

**Database issues:**
```bash
# Reinitialize the database
rm summer_camp_planner.db
node server/initDatabase.js
```

**Clear node_modules and reinstall:**
```bash
rm -rf node_modules client/node_modules
npm install
cd client && npm install
```

## Next Steps

1. Start the application using the instructions above
2. Explore the sample data
3. Add your own campers with their preferences
4. Browse camps and add them to your schedule
5. Check the recommendations for the best matches!

Enjoy planning your Summer 2026 camps! 🏕️☀️
