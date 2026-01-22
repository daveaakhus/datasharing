# Summer Camp Planner

A comprehensive web application designed to help families coordinate and plan the perfect summer camp experience for their children.

## Overview

Planning summer camps for multiple children can be overwhelming. This application helps families:
- Discover and compare summer camps in Oakland, CA
- Get personalized recommendations based on location, budget, interests, and reviews
- Coordinate schedules across multiple children
- Track costs and stay within budget
- Avoid scheduling conflicts

## Quick Start

```bash
# Install dependencies
npm install
cd client && npm install && cd ..

# Initialize database with sample data
npm run init-db

# Run the application
# Terminal 1: Start backend
npm start

# Terminal 2: Start frontend
cd client && npm start
```

The application will open at `http://localhost:3000`

## Features

- **Smart Recommendations**: AI-powered suggestions based on distance, cost, ratings, age fit, and interests
- **10+ Oakland Camps**: Pre-loaded with real Oakland area summer camps
- **Schedule Management**: Visual calendar with conflict detection
- **Budget Tracking**: Real-time cost monitoring against your budget
- **Multi-Child Support**: Manage camps for multiple children simultaneously
- **Detailed Camp Info**: Full descriptions, reviews, sessions, and contact information

## Sample Data

The application comes pre-loaded with:
- 2 sample families with 3 campers (ages 7, 7, and 9)
- 10 Oakland-area summer camps across various categories
- 8 weeks of camp sessions (June-August 2026)
- Sample reviews and ratings

## Technology

- **Frontend**: React 18 with modern hooks
- **Backend**: Node.js + Express
- **Database**: SQLite
- **API**: RESTful architecture

## Use Case

Built for two families in Oakland, CA planning summer 2026 camps for:
- Two 7-year-olds
- One 9-year-old

The app helps coordinate schedules, compare costs, find camps that match children's interests, and optimize for convenient drop-off locations.

## Documentation

For detailed documentation, see [CAMP_PLANNER_README.md](CAMP_PLANNER_README.md)

## License

MIT
