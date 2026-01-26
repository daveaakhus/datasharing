const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Utility function to calculate distance between two points (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 3959; // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// ============ FAMILIES ============

// Get all families
app.get('/api/families', async (req, res) => {
  try {
    const families = await db.all('SELECT * FROM families');
    res.json(families);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get family by ID
app.get('/api/families/:id', async (req, res) => {
  try {
    const family = await db.get('SELECT * FROM families WHERE id = ?', [req.params.id]);
    if (!family) {
      return res.status(404).json({ error: 'Family not found' });
    }
    res.json(family);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create family
app.post('/api/families', async (req, res) => {
  try {
    const { name, address, city, state, zip_code, latitude, longitude, max_drive_time, budget_per_week } = req.body;
    const result = await db.run(
      `INSERT INTO families (name, address, city, state, zip_code, latitude, longitude, max_drive_time, budget_per_week)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, address, city || 'Oakland', state || 'CA', zip_code, latitude, longitude, max_drive_time || 30, budget_per_week]
    );
    res.json({ id: result.id, message: 'Family created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update family
app.put('/api/families/:id', async (req, res) => {
  try {
    const { name, address, city, state, zip_code, latitude, longitude, max_drive_time, budget_per_week } = req.body;
    await db.run(
      `UPDATE families
       SET name = ?, address = ?, city = ?, state = ?, zip_code = ?,
           latitude = ?, longitude = ?, max_drive_time = ?, budget_per_week = ?
       WHERE id = ?`,
      [name, address, city, state, zip_code, latitude, longitude, max_drive_time, budget_per_week, req.params.id]
    );
    res.json({ message: 'Family updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ CAMPERS ============

// Get all campers for a family
app.get('/api/families/:familyId/campers', async (req, res) => {
  try {
    const campers = await db.all('SELECT * FROM campers WHERE family_id = ?', [req.params.familyId]);
    res.json(campers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all campers
app.get('/api/campers', async (req, res) => {
  try {
    const campers = await db.all('SELECT * FROM campers');
    res.json(campers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create camper
app.post('/api/campers', async (req, res) => {
  try {
    const { family_id, first_name, age, grade, interests, special_needs } = req.body;
    const result = await db.run(
      `INSERT INTO campers (family_id, first_name, age, grade, interests, special_needs)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [family_id, first_name, age, grade, interests, special_needs]
    );
    res.json({ id: result.id, message: 'Camper created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update camper
app.put('/api/campers/:id', async (req, res) => {
  try {
    const { first_name, age, grade, interests, special_needs } = req.body;
    await db.run(
      `UPDATE campers SET first_name = ?, age = ?, grade = ?, interests = ?, special_needs = ?
       WHERE id = ?`,
      [first_name, age, grade, interests, special_needs, req.params.id]
    );
    res.json({ message: 'Camper updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ CAMPS ============

// Get all camps with optional filtering
app.get('/api/camps', async (req, res) => {
  try {
    const { category, age, maxCost, activities } = req.query;
    let query = 'SELECT * FROM camps WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (age) {
      query += ' AND age_min <= ? AND age_max >= ?';
      params.push(age, age);
    }

    if (maxCost) {
      query += ' AND cost_per_week <= ?';
      params.push(maxCost);
    }

    if (activities) {
      query += ' AND activities LIKE ?';
      params.push(`%${activities}%`);
    }

    const camps = await db.all(query, params);
    res.json(camps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get camp by ID
app.get('/api/camps/:id', async (req, res) => {
  try {
    const camp = await db.get('SELECT * FROM camps WHERE id = ?', [req.params.id]);
    if (!camp) {
      return res.status(404).json({ error: 'Camp not found' });
    }
    res.json(camp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create camp
app.post('/api/camps', async (req, res) => {
  try {
    const {
      name, organization, description, address, city, state, zip_code,
      latitude, longitude, website, phone, age_min, age_max,
      cost_per_week, activities, category
    } = req.body;

    const result = await db.run(
      `INSERT INTO camps (
        name, organization, description, address, city, state, zip_code,
        latitude, longitude, website, phone, age_min, age_max,
        cost_per_week, activities, category
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name, organization, description, address, city || 'Oakland', state || 'CA', zip_code,
        latitude, longitude, website, phone, age_min, age_max,
        cost_per_week, activities, category
      ]
    );

    res.json({ id: result.id, message: 'Camp created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get camp sessions
app.get('/api/camps/:campId/sessions', async (req, res) => {
  try {
    const sessions = await db.all('SELECT * FROM camp_sessions WHERE camp_id = ? ORDER BY start_date', [req.params.campId]);
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all camp sessions
app.get('/api/sessions', async (req, res) => {
  try {
    const sessions = await db.all(`
      SELECT cs.*, c.name as camp_name, c.organization, c.cost_per_week
      FROM camp_sessions cs
      JOIN camps c ON cs.camp_id = c.id
      ORDER BY cs.start_date
    `);
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ REVIEWS ============

// Get reviews for a camp
app.get('/api/camps/:campId/reviews', async (req, res) => {
  try {
    const reviews = await db.all('SELECT * FROM reviews WHERE camp_id = ? ORDER BY created_at DESC', [req.params.campId]);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add review
app.post('/api/reviews', async (req, res) => {
  try {
    const { camp_id, family_id, rating, comment, year } = req.body;
    const result = await db.run(
      `INSERT INTO reviews (camp_id, family_id, rating, comment, year)
       VALUES (?, ?, ?, ?, ?)`,
      [camp_id, family_id, rating, comment, year]
    );

    // Update camp average rating
    const stats = await db.get(
      'SELECT AVG(rating) as avg_rating, COUNT(*) as num_reviews FROM reviews WHERE camp_id = ?',
      [camp_id]
    );
    await db.run(
      'UPDATE camps SET avg_rating = ?, num_reviews = ? WHERE id = ?',
      [stats.avg_rating, stats.num_reviews, camp_id]
    );

    res.json({ id: result.id, message: 'Review added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ PREFERENCES ============

// Get preferences for a family
app.get('/api/families/:familyId/preferences', async (req, res) => {
  try {
    const preferences = await db.all('SELECT * FROM preferences WHERE family_id = ?', [req.params.familyId]);
    res.json(preferences);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add preference
app.post('/api/preferences', async (req, res) => {
  try {
    const { family_id, camper_id, preference_type, preference_value, priority } = req.body;
    const result = await db.run(
      `INSERT INTO preferences (family_id, camper_id, preference_type, preference_value, priority)
       VALUES (?, ?, ?, ?, ?)`,
      [family_id, camper_id, preference_type, preference_value, priority || 1]
    );
    res.json({ id: result.id, message: 'Preference added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ ENROLLMENTS ============

// Get enrollments for a camper
app.get('/api/campers/:camperId/enrollments', async (req, res) => {
  try {
    const enrollments = await db.all(`
      SELECT e.*, cs.start_date, cs.end_date, cs.name as session_name,
             c.name as camp_name, c.cost_per_week
      FROM enrollments e
      JOIN camp_sessions cs ON e.camp_session_id = cs.id
      JOIN camps c ON cs.camp_id = c.id
      WHERE e.camper_id = ?
      ORDER BY cs.start_date
    `, [req.params.camperId]);
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add enrollment
app.post('/api/enrollments', async (req, res) => {
  try {
    const { camper_id, camp_session_id, status, priority, notes } = req.body;
    const result = await db.run(
      `INSERT INTO enrollments (camper_id, camp_session_id, status, priority, notes)
       VALUES (?, ?, ?, ?, ?)`,
      [camper_id, camp_session_id, status || 'interested', priority, notes]
    );
    res.json({ id: result.id, message: 'Enrollment added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update enrollment status
app.put('/api/enrollments/:id', async (req, res) => {
  try {
    const { status, priority, notes } = req.body;
    await db.run(
      `UPDATE enrollments SET status = ?, priority = ?, notes = ? WHERE id = ?`,
      [status, priority, notes, req.params.id]
    );
    res.json({ message: 'Enrollment updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete enrollment
app.delete('/api/enrollments/:id', async (req, res) => {
  try {
    await db.run('DELETE FROM enrollments WHERE id = ?', [req.params.id]);
    res.json({ message: 'Enrollment deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ RECOMMENDATIONS ============

// Get camp recommendations for a family
app.get('/api/families/:familyId/recommendations', async (req, res) => {
  try {
    const familyId = req.params.familyId;

    // Get family info
    const family = await db.get('SELECT * FROM families WHERE id = ?', [familyId]);
    if (!family) {
      return res.status(404).json({ error: 'Family not found' });
    }

    // Get all campers for this family
    const campers = await db.all('SELECT * FROM campers WHERE family_id = ?', [familyId]);

    // Get all camps
    const camps = await db.all('SELECT * FROM camps');

    // Calculate recommendations
    const recommendations = camps.map(camp => {
      let score = 0;
      let reasons = [];

      // Distance score (30% weight)
      if (family.latitude && family.longitude && camp.latitude && camp.longitude) {
        const distance = calculateDistance(
          family.latitude, family.longitude,
          camp.latitude, camp.longitude
        );
        const distanceScore = Math.max(0, 30 - (distance * 2));
        score += distanceScore;

        if (distance <= 5) {
          reasons.push(`Very close (${distance.toFixed(1)} miles)`);
        } else if (distance <= 10) {
          reasons.push(`Nearby (${distance.toFixed(1)} miles)`);
        }
      }

      // Cost score (25% weight)
      if (family.budget_per_week && camp.cost_per_week) {
        if (camp.cost_per_week <= family.budget_per_week) {
          const costScore = 25 * (1 - (camp.cost_per_week / family.budget_per_week) * 0.5);
          score += costScore;

          if (camp.cost_per_week <= family.budget_per_week * 0.7) {
            reasons.push('Great value for budget');
          } else {
            reasons.push('Within budget');
          }
        } else {
          score -= 10;
          reasons.push('Over budget');
        }
      }

      // Rating score (20% weight)
      if (camp.avg_rating) {
        const ratingScore = (camp.avg_rating / 5) * 20;
        score += ratingScore;

        if (camp.avg_rating >= 4.5) {
          reasons.push('Excellent reviews');
        } else if (camp.avg_rating >= 4.0) {
          reasons.push('Highly rated');
        }
      }

      // Age appropriateness (15% weight)
      let ageAppropriate = 0;
      campers.forEach(camper => {
        if (camper.age >= camp.age_min && camper.age <= camp.age_max) {
          ageAppropriate++;
        }
      });
      if (ageAppropriate > 0) {
        score += 15 * (ageAppropriate / campers.length);
        if (ageAppropriate === campers.length) {
          reasons.push('Perfect age fit for all campers');
        } else {
          reasons.push(`Good fit for ${ageAppropriate} of ${campers.length} campers`);
        }
      }

      // Interest matching (10% weight)
      let interestMatches = 0;
      campers.forEach(camper => {
        if (camper.interests && camp.activities) {
          const camperInterests = camper.interests.split(',');
          const campActivities = camp.activities.split(',');
          camperInterests.forEach(interest => {
            if (campActivities.some(activity => activity.includes(interest.trim()))) {
              interestMatches++;
            }
          });
        }
      });
      if (interestMatches > 0) {
        score += Math.min(10, interestMatches * 2);
        reasons.push(`Matches ${interestMatches} interests`);
      }

      return {
        ...camp,
        recommendation_score: Math.round(score),
        reasons: reasons
      };
    });

    // Sort by score and return top recommendations
    recommendations.sort((a, b) => b.recommendation_score - a.recommendation_score);
    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ SCHEDULE COORDINATION ============

// Get schedule overview for a family
app.get('/api/families/:familyId/schedule', async (req, res) => {
  try {
    const familyId = req.params.familyId;

    // Get all campers
    const campers = await db.all('SELECT * FROM campers WHERE family_id = ?', [familyId]);

    // Get all enrollments for all campers
    const schedule = [];
    for (const camper of campers) {
      const enrollments = await db.all(`
        SELECT e.*, cs.start_date, cs.end_date, cs.name as session_name,
               c.name as camp_name, c.address, c.cost_per_week
        FROM enrollments e
        JOIN camp_sessions cs ON e.camp_session_id = cs.id
        JOIN camps c ON cs.camp_id = c.id
        WHERE e.camper_id = ? AND e.status IN ('interested', 'enrolled')
        ORDER BY cs.start_date
      `, [camper.id]);

      schedule.push({
        camper: camper,
        enrollments: enrollments
      });
    }

    // Calculate total cost
    let totalCost = 0;
    schedule.forEach(s => {
      s.enrollments.forEach(e => {
        if (e.status === 'enrolled') {
          totalCost += e.cost_per_week || 0;
        }
      });
    });

    res.json({
      schedule: schedule,
      total_cost: totalCost
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check for schedule conflicts
app.get('/api/families/:familyId/conflicts', async (req, res) => {
  try {
    const familyId = req.params.familyId;

    const campers = await db.all('SELECT * FROM campers WHERE family_id = ?', [familyId]);
    const conflicts = [];

    for (const camper of campers) {
      const enrollments = await db.all(`
        SELECT e.*, cs.start_date, cs.end_date, c.name as camp_name
        FROM enrollments e
        JOIN camp_sessions cs ON e.camp_session_id = cs.id
        JOIN camps c ON cs.camp_id = c.id
        WHERE e.camper_id = ? AND e.status = 'enrolled'
        ORDER BY cs.start_date
      `, [camper.id]);

      // Check for overlapping dates
      for (let i = 0; i < enrollments.length - 1; i++) {
        for (let j = i + 1; j < enrollments.length; j++) {
          const e1 = enrollments[i];
          const e2 = enrollments[j];

          const start1 = new Date(e1.start_date);
          const end1 = new Date(e1.end_date);
          const start2 = new Date(e2.start_date);
          const end2 = new Date(e2.end_date);

          if ((start1 <= end2 && start2 <= end1)) {
            conflicts.push({
              camper: camper,
              camp1: e1.camp_name,
              camp2: e2.camp_name,
              dates1: `${e1.start_date} to ${e1.end_date}`,
              dates2: `${e2.start_date} to ${e2.end_date}`
            });
          }
        }
      }
    }

    res.json(conflicts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Summer Camp Planner API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
