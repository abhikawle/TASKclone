const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/social-post-db');
    console.log('Connected to MongoDB');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Create demo users
    const demoUsers = [
      {
        username: 'demo_user',
        email: 'demo@example.com',
        password: 'Demo@123'
      },
      {
        username: 'john_doe',
        email: 'john@example.com',
        password: 'John@123'
      },
      {
        username: 'jane_smith',
        email: 'jane@example.com',
        password: 'Jane@123'
      }
    ];

    for (const userData of demoUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`✓ Created user: ${userData.username}`);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\nDemo Login Credentials:');
    demoUsers.forEach(user => {
      console.log(`  Email: ${user.email}, Password: ${user.password}`);
    });

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
    process.exit(1);
  }
}

seedDatabase();
