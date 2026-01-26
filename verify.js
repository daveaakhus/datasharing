const db = require('./server/database');

async function verify() {
  try {
    console.log('🔍 Verifying database...\n');

    const camps = await db.all('SELECT COUNT(*) as count FROM camps');
    console.log(`✓ Camps: ${camps[0].count} loaded`);

    const families = await db.all('SELECT COUNT(*) as count FROM families');
    console.log(`✓ Families: ${families[0].count} loaded`);

    const campers = await db.all('SELECT COUNT(*) as count FROM campers');
    console.log(`✓ Campers: ${campers[0].count} loaded`);

    const sessions = await db.all('SELECT COUNT(*) as count FROM camp_sessions');
    console.log(`✓ Camp Sessions: ${sessions[0].count} loaded`);

    const reviews = await db.all('SELECT COUNT(*) as count FROM reviews');
    console.log(`✓ Reviews: ${reviews[0].count} loaded`);

    console.log('\n✅ Database verification complete!');
    console.log('\nSample data:');

    const sampleFamilies = await db.all('SELECT name FROM families');
    console.log(`\nFamilies: ${sampleFamilies.map(f => f.name).join(', ')}`);

    const sampleCampers = await db.all('SELECT first_name, age FROM campers');
    console.log(`Campers: ${sampleCampers.map(c => `${c.first_name} (${c.age})`).join(', ')}`);

    const sampleCamps = await db.all('SELECT name, category, cost_per_week FROM camps LIMIT 5');
    console.log('\nSample Camps:');
    sampleCamps.forEach(camp => {
      console.log(`  - ${camp.name} (${camp.category}) - $${camp.cost_per_week}/week`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error verifying database:', error);
    process.exit(1);
  }
}

verify();
