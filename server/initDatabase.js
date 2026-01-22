const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'summer_camp_planner.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Families table
  db.run(`
    CREATE TABLE IF NOT EXISTS families (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      address TEXT,
      city TEXT DEFAULT 'Oakland',
      state TEXT DEFAULT 'CA',
      zip_code TEXT,
      latitude REAL,
      longitude REAL,
      max_drive_time INTEGER DEFAULT 30,
      budget_per_week INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Campers table
  db.run(`
    CREATE TABLE IF NOT EXISTS campers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      family_id INTEGER NOT NULL,
      first_name TEXT NOT NULL,
      age INTEGER NOT NULL,
      grade INTEGER,
      interests TEXT,
      special_needs TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (family_id) REFERENCES families(id)
    )
  `);

  // Camps table
  db.run(`
    CREATE TABLE IF NOT EXISTS camps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      organization TEXT,
      description TEXT,
      address TEXT,
      city TEXT,
      state TEXT DEFAULT 'CA',
      zip_code TEXT,
      latitude REAL,
      longitude REAL,
      website TEXT,
      phone TEXT,
      email TEXT,
      age_min INTEGER,
      age_max INTEGER,
      cost_per_week INTEGER,
      activities TEXT,
      category TEXT,
      avg_rating REAL DEFAULT 0,
      num_reviews INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Camp sessions table
  db.run(`
    CREATE TABLE IF NOT EXISTS camp_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      camp_id INTEGER NOT NULL,
      name TEXT,
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      spots_available INTEGER,
      cost_override INTEGER,
      FOREIGN KEY (camp_id) REFERENCES camps(id)
    )
  `);

  // Reviews table
  db.run(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      camp_id INTEGER NOT NULL,
      family_id INTEGER,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      comment TEXT,
      year INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (camp_id) REFERENCES camps(id),
      FOREIGN KEY (family_id) REFERENCES families(id)
    )
  `);

  // Preferences table
  db.run(`
    CREATE TABLE IF NOT EXISTS preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      family_id INTEGER NOT NULL,
      camper_id INTEGER,
      preference_type TEXT NOT NULL,
      preference_value TEXT NOT NULL,
      priority INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (family_id) REFERENCES families(id),
      FOREIGN KEY (camper_id) REFERENCES campers(id)
    )
  `);

  // Enrollments table
  db.run(`
    CREATE TABLE IF NOT EXISTS enrollments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      camper_id INTEGER NOT NULL,
      camp_session_id INTEGER NOT NULL,
      status TEXT DEFAULT 'interested',
      priority INTEGER,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (camper_id) REFERENCES campers(id),
      FOREIGN KEY (camp_session_id) REFERENCES camp_sessions(id)
    )
  `);

  console.log('Database schema created successfully!');
});

// Add sample data for Oakland, CA
db.serialize(() => {
  // Sample families
  db.run(`
    INSERT OR IGNORE INTO families (id, name, address, latitude, longitude, max_drive_time, budget_per_week)
    VALUES
      (1, 'Johnson Family', '123 Main St, Oakland, CA', 37.8044, -122.2712, 20, 500),
      (2, 'Smith Family', '456 Oak Ave, Oakland, CA', 37.8144, -122.2612, 25, 450)
  `);

  // Sample campers
  db.run(`
    INSERT OR IGNORE INTO campers (id, family_id, first_name, age, grade, interests)
    VALUES
      (1, 1, 'Emma', 7, 2, 'arts,swimming,nature'),
      (2, 2, 'Olivia', 7, 2, 'sports,dance,science'),
      (3, 2, 'Liam', 9, 4, 'robotics,sports,gaming')
  `);

  // Sample camps in Oakland area
  const camps = [
    {
      name: 'Oakland Parks & Recreation Day Camp',
      org: 'City of Oakland',
      desc: 'Traditional day camp with outdoor activities, sports, arts and crafts',
      address: '1520 Lakeside Dr, Oakland, CA',
      lat: 37.8086,
      lon: -122.2630,
      website: 'https://www.oaklandca.gov',
      phone: '510-238-3000',
      age_min: 5,
      age_max: 12,
      cost: 275,
      activities: 'sports,swimming,arts,outdoor',
      category: 'Traditional Day Camp',
      rating: 4.2,
      reviews: 45
    },
    {
      name: 'Chabot Space & Science Center Camp',
      org: 'Chabot Space & Science Center',
      desc: 'STEM-focused camp with astronomy, robotics, and hands-on science',
      address: '10000 Skyline Blvd, Oakland, CA',
      lat: 37.8181,
      lon: -122.1816,
      website: 'https://chabotspace.org',
      phone: '510-336-7300',
      age_min: 6,
      age_max: 14,
      cost: 450,
      activities: 'science,robotics,astronomy,STEM',
      category: 'Science/STEM',
      rating: 4.8,
      reviews: 67
    },
    {
      name: 'Oakland Zoo Wild Explorers Camp',
      org: 'Oakland Zoo',
      desc: 'Wildlife education camp with animal encounters and conservation activities',
      address: '9777 Golf Links Rd, Oakland, CA',
      lat: 37.7503,
      lon: -122.1469,
      website: 'https://www.oaklandzoo.org',
      phone: '510-632-9525',
      age_min: 4,
      age_max: 13,
      cost: 395,
      activities: 'nature,animals,outdoor,science',
      category: 'Nature/Wildlife',
      rating: 4.6,
      reviews: 89
    },
    {
      name: 'Destiny Arts Center',
      org: 'Destiny Arts Center',
      desc: 'Performing arts camp focusing on dance, theater, and self-expression',
      address: '970 Grace Ave, Oakland, CA',
      lat: 37.7899,
      lon: -122.2364,
      website: 'https://destinyarts.org',
      phone: '510-597-3830',
      age_min: 5,
      age_max: 14,
      cost: 350,
      activities: 'dance,theater,arts,performance',
      category: 'Arts/Performance',
      rating: 4.7,
      reviews: 52
    },
    {
      name: 'East Bay Sports Camp',
      org: 'East Bay Community Center',
      desc: 'Multi-sport camp including soccer, basketball, swimming, and more',
      address: '2400 Clement Ave, Oakland, CA',
      lat: 37.7944,
      lon: -122.2580,
      website: 'https://eastbaysports.org',
      phone: '510-654-7878',
      age_min: 6,
      age_max: 13,
      cost: 325,
      activities: 'sports,swimming,soccer,basketball',
      category: 'Sports',
      rating: 4.3,
      reviews: 38
    },
    {
      name: 'Tech Kids Unlimited',
      org: 'Tech Kids Unlimited',
      desc: 'Technology and gaming camp teaching coding, game design, and digital arts',
      address: '4501 Telegraph Ave, Oakland, CA',
      lat: 37.8339,
      lon: -122.2594,
      website: 'https://techkidsunlimited.org',
      phone: '510-555-0199',
      age_min: 7,
      age_max: 15,
      cost: 475,
      activities: 'coding,gaming,technology,robotics',
      category: 'Technology',
      rating: 4.5,
      reviews: 41
    },
    {
      name: 'Lake Temescal Day Camp',
      org: 'East Bay Regional Parks',
      desc: 'Outdoor adventure camp with swimming, hiking, and nature exploration',
      address: '6500 Broadway Terrace, Oakland, CA',
      lat: 37.8389,
      lon: -122.2381,
      website: 'https://www.ebparks.org',
      phone: '510-544-3220',
      age_min: 5,
      age_max: 12,
      cost: 295,
      activities: 'swimming,hiking,nature,outdoor',
      category: 'Outdoor Adventure',
      rating: 4.4,
      reviews: 56
    },
    {
      name: 'Young Artists Studio',
      org: 'Young Artists Studio',
      desc: 'Visual arts camp with painting, sculpture, ceramics, and mixed media',
      address: '1185 65th St, Oakland, CA',
      lat: 37.8467,
      lon: -122.2756,
      website: 'https://youngartistsstudio.org',
      phone: '510-654-1767',
      age_min: 6,
      age_max: 14,
      cost: 380,
      activities: 'arts,painting,sculpture,crafts',
      category: 'Visual Arts',
      rating: 4.6,
      reviews: 33
    },
    {
      name: 'Oakland Adventure Camp',
      org: 'Oakland Recreation',
      desc: 'Adventure-based camp with rock climbing, kayaking, and team challenges',
      address: '5700 Skyline Blvd, Oakland, CA',
      lat: 37.8267,
      lon: -122.1956,
      website: 'https://oaklandadventure.org',
      phone: '510-555-0145',
      age_min: 8,
      age_max: 14,
      cost: 425,
      activities: 'adventure,climbing,outdoor,teambuilding',
      category: 'Adventure',
      rating: 4.7,
      reviews: 44
    },
    {
      name: 'Music & Arts Summer Workshop',
      org: 'Oakland Music Academy',
      desc: 'Music camp offering instruction in various instruments and ensemble playing',
      address: '3233 Grand Ave, Oakland, CA',
      lat: 37.8108,
      lon: -122.2441,
      website: 'https://oaklandmusicacademy.org',
      phone: '510-465-3300',
      age_min: 6,
      age_max: 15,
      cost: 410,
      activities: 'music,arts,performance,creative',
      category: 'Music',
      rating: 4.5,
      reviews: 29
    }
  ];

  const stmt = db.prepare(`
    INSERT OR IGNORE INTO camps (
      id, name, organization, description, address, latitude, longitude,
      website, phone, age_min, age_max, cost_per_week, activities, category,
      avg_rating, num_reviews
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  camps.forEach((camp, idx) => {
    stmt.run(
      idx + 1,
      camp.name,
      camp.org,
      camp.desc,
      camp.address,
      camp.lat,
      camp.lon,
      camp.website,
      camp.phone,
      camp.age_min,
      camp.age_max,
      camp.cost,
      camp.activities,
      camp.category,
      camp.rating,
      camp.reviews
    );
  });

  stmt.finalize();

  // Add camp sessions for summer 2026
  const sessionStmt = db.prepare(`
    INSERT OR IGNORE INTO camp_sessions (camp_id, name, start_date, end_date, spots_available)
    VALUES (?, ?, ?, ?, ?)
  `);

  // Create 8 weeks of sessions for each camp (June 16 - August 7, 2026)
  const weeks = [
    { name: 'Week 1', start: '2026-06-15', end: '2026-06-19' },
    { name: 'Week 2', start: '2026-06-22', end: '2026-06-26' },
    { name: 'Week 3', start: '2026-06-29', end: '2026-07-03' },
    { name: 'Week 4', start: '2026-07-06', end: '2026-07-10' },
    { name: 'Week 5', start: '2026-07-13', end: '2026-07-17' },
    { name: 'Week 6', start: '2026-07-20', end: '2026-07-24' },
    { name: 'Week 7', start: '2026-07-27', end: '2026-07-31' },
    { name: 'Week 8', start: '2026-08-03', end: '2026-08-07' }
  ];

  for (let campId = 1; campId <= camps.length; campId++) {
    weeks.forEach(week => {
      sessionStmt.run(campId, week.name, week.start, week.end, 20);
    });
  }

  sessionStmt.finalize();

  // Add sample reviews
  const reviewStmt = db.prepare(`
    INSERT OR IGNORE INTO reviews (camp_id, rating, comment, year)
    VALUES (?, ?, ?, ?)
  `);

  const sampleReviews = [
    { camp_id: 1, rating: 4, comment: 'Great value for the money. Kids had a blast!', year: 2025 },
    { camp_id: 2, rating: 5, comment: 'Amazing STEM program. My son learned so much about robotics!', year: 2025 },
    { camp_id: 3, rating: 5, comment: 'The animal encounters were incredible. Very educational!', year: 2025 },
    { camp_id: 4, rating: 5, comment: 'My daughter grew so much in confidence through dance and theater.', year: 2025 },
    { camp_id: 5, rating: 4, comment: 'Good sports program with enthusiastic counselors.', year: 2025 },
    { camp_id: 6, rating: 5, comment: 'Perfect for tech-loving kids. Great balance of learning and fun.', year: 2025 },
    { camp_id: 7, rating: 4, comment: 'Beautiful location and wonderful outdoor activities.', year: 2025 },
    { camp_id: 8, rating: 5, comment: 'Excellent art instruction. Kids created amazing projects!', year: 2025 }
  ];

  sampleReviews.forEach(review => {
    reviewStmt.run(review.camp_id, review.rating, review.comment, review.year);
  });

  reviewStmt.finalize();

  console.log('Sample data inserted successfully!');
});

db.close((err) => {
  if (err) {
    console.error('Error closing database:', err);
  } else {
    console.log('Database initialization complete!');
  }
});
