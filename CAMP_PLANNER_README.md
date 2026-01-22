# Summer Camp Planner

A comprehensive web application to help families coordinate and plan the perfect summer camp experience for their children. Built specifically for families in Oakland, CA planning for Summer 2026.

## Features

### For Families
- **Family Profiles**: Manage family information including location, budget, and preferences
- **Camper Management**: Track multiple children with their ages, grades, and interests
- **Smart Recommendations**: AI-powered camp recommendations based on:
  - Distance from home (30% weight)
  - Cost vs budget (25% weight)
  - Camp ratings and reviews (20% weight)
  - Age appropriateness (15% weight)
  - Interest matching (10% weight)

### Camp Discovery
- **Browse 10+ Oakland Summer Camps**: Pre-loaded with real Oakland area camps
- **Advanced Filtering**: Search by category, cost, activities, and age range
- **Detailed Information**: View camp descriptions, locations, schedules, and reviews
- **Session Management**: See all available weekly sessions for Summer 2026

### Schedule Coordination
- **Visual Schedule**: See all camp enrollments across all campers
- **Conflict Detection**: Automatically identifies scheduling conflicts
- **Cost Tracking**: Real-time budget tracking and cost summaries
- **Multiple Status Levels**: Track camps as "interested", "enrolled", or "waitlist"

### Smart Features
- Distance calculation from home to each camp
- Automatic conflict detection for overlapping dates
- Budget vs actual cost comparisons
- Review aggregation and ratings

## Technology Stack

### Backend
- **Node.js** with Express
- **SQLite** database for data persistence
- RESTful API architecture

### Frontend
- **React** 18 with modern hooks
- Responsive design for desktop and mobile
- Clean, intuitive user interface

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. **Install backend dependencies**
```bash
npm install
```

2. **Install frontend dependencies**
```bash
cd client
npm install
cd ..
```

3. **Initialize the database with sample data**
```bash
npm run init-db
```

This creates a SQLite database with:
- 2 sample families (Johnson & Smith families)
- 3 sample campers (Emma, 7; Olivia, 7; Liam, 9)
- 10 Oakland-area summer camps with real locations
- 8 weeks of camp sessions (June 15 - August 7, 2026)
- Sample reviews and ratings

### Running the Application

**Option 1: Run backend and frontend separately**

Terminal 1 - Backend:
```bash
npm start
# Server runs on http://localhost:5000
```

Terminal 2 - Frontend:
```bash
cd client
npm start
# React app opens at http://localhost:3000
```

**Option 2: Run both with one command** (requires concurrently package)
```bash
npm run dev:all
```

## Using the Application

### 1. Dashboard
View an overview of your family's summer camp planning:
- Number of campers
- Enrolled weeks
- Total costs
- Quick actions to browse camps and view recommendations

### 2. Family Profile
- View family information
- Add and manage campers
- Set each camper's age, grade, and interests

### 3. Browse Camps
- Explore all available camps
- Filter by category, cost, or activities
- Click any camp for detailed information
- Add camps to your interested list for each camper

### 4. Recommendations
- View personalized camp recommendations
- See match scores (0-100) for each camp
- Understand why each camp is recommended
- Recommendations consider location, budget, ratings, age fit, and interests

### 5. Schedule
- See all camp enrollments in one place
- Identify scheduling conflicts
- Track total costs vs budget
- Change enrollment status (interested → enrolled)
- Remove camps from schedule

## Sample Data

### Included Camps
1. **Oakland Parks & Recreation Day Camp** - Traditional day camp ($275/week)
2. **Chabot Space & Science Center Camp** - STEM-focused ($450/week)
3. **Oakland Zoo Wild Explorers Camp** - Wildlife education ($395/week)
4. **Destiny Arts Center** - Performing arts ($350/week)
5. **East Bay Sports Camp** - Multi-sport ($325/week)
6. **Tech Kids Unlimited** - Coding and gaming ($475/week)
7. **Lake Temescal Day Camp** - Outdoor adventure ($295/week)
8. **Young Artists Studio** - Visual arts ($380/week)
9. **Oakland Adventure Camp** - Rock climbing and kayaking ($425/week)
10. **Music & Arts Summer Workshop** - Musical instruments ($410/week)

### Sample Families
- **Johnson Family**: 1 camper, Emma (age 7, interests: arts, swimming, nature)
- **Smith Family**: 2 campers, Olivia (age 7, interests: sports, dance, science) and Liam (age 9, interests: robotics, sports, gaming)

## API Endpoints

### Families
- `GET /api/families` - Get all families
- `GET /api/families/:id` - Get family by ID
- `POST /api/families` - Create new family
- `PUT /api/families/:id` - Update family

### Campers
- `GET /api/campers` - Get all campers
- `GET /api/families/:familyId/campers` - Get campers for a family
- `POST /api/campers` - Create new camper
- `PUT /api/campers/:id` - Update camper

### Camps
- `GET /api/camps` - Get all camps (with optional filters)
- `GET /api/camps/:id` - Get camp by ID
- `GET /api/camps/:campId/sessions` - Get camp sessions
- `GET /api/camps/:campId/reviews` - Get camp reviews

### Recommendations
- `GET /api/families/:familyId/recommendations` - Get personalized recommendations

### Schedule
- `GET /api/families/:familyId/schedule` - Get family schedule
- `GET /api/families/:familyId/conflicts` - Check for scheduling conflicts
- `POST /api/enrollments` - Add enrollment
- `PUT /api/enrollments/:id` - Update enrollment
- `DELETE /api/enrollments/:id` - Remove enrollment

## Customization

### Adding Your Own Family
1. Go to Family Profile
2. Click "Add Camper"
3. Enter camper details (name, age, grade, interests)
4. Interests should be comma-separated (e.g., "sports,arts,science")

### Adding Real Camps
You can add real camps by inserting data into the SQLite database:
```sql
INSERT INTO camps (name, organization, description, address, city, latitude, longitude,
                  age_min, age_max, cost_per_week, activities, category)
VALUES ('Camp Name', 'Organization', 'Description', 'Address', 'Oakland',
        37.8044, -122.2712, 5, 12, 300, 'sports,swimming', 'Sports');
```

### Recommendation Algorithm Tuning
Edit `server/index.js` line ~240 to adjust recommendation weights:
- Distance weight: Currently 30%
- Cost weight: Currently 25%
- Rating weight: Currently 20%
- Age appropriateness: Currently 15%
- Interest matching: Currently 10%

## Database Schema

### Main Tables
- **families**: Family information and preferences
- **campers**: Individual children with ages and interests
- **camps**: Summer camp details and locations
- **camp_sessions**: Weekly sessions for each camp
- **enrollments**: Tracking which campers are enrolled in which sessions
- **reviews**: Camp reviews and ratings
- **preferences**: Family and camper preferences

## Future Enhancements

Potential features to add:
- Email notifications for enrollment deadlines
- Shared planning between multiple families
- Export schedule to calendar (iCal format)
- Integration with camp registration websites
- Waitlist management
- Carpool coordination
- Photo galleries from past years
- Camp comparison tool

## Support

For issues or questions:
1. Check the console for error messages
2. Verify the database was initialized correctly
3. Ensure both backend and frontend are running
4. Check that ports 3000 and 5000 are available

## License

MIT License - feel free to use and modify for your family's needs!

## Acknowledgments

Built with love for families trying to navigate the complex world of summer camp planning. Special thanks to the Oakland community for inspiring this project.
