const mongoose = require('mongoose');
const Project = require('./models/Project');
require('dotenv').config();

const seedProjects = async () => {
  try {
    // Clear existing projects
    await Project.deleteMany({});
    console.log('🗑️  Cleared existing projects');

    // Sample projects
    const projects = [
      {
        title: 'E-Commerce Platform',
        description: 'A full-stack e-commerce solution with user authentication, payment processing, and admin dashboard.',
        image: 'https://via.placeholder.com/600x400/3b82f6/ffffff?text=E-Commerce',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'TailwindCSS'],
        githubUrl: 'https://github.com/example/ecommerce',
        liveUrl: 'https://example-ecommerce.com',
        date: '2024-01',
        featured: true,
        category: 'fullstack',
        status: 'completed'
      },
      {
        title: 'Task Management App',
        description: 'A collaborative task management application with real-time updates and team collaboration features.',
        image: 'https://via.placeholder.com/600x400/10b981/ffffff?text=Task+Manager',
        technologies: ['Vue.js', 'Express', 'PostgreSQL', 'Socket.io', 'Vuex'],
        githubUrl: 'https://github.com/example/taskmanager',
        liveUrl: 'https://example-tasks.com',
        date: '2023-11',
        featured: true,
        category: 'fullstack',
        status: 'completed'
      },
      {
        title: 'Weather Dashboard',
        description: 'A responsive weather dashboard with location-based forecasts and interactive weather maps.',
        image: 'https://via.placeholder.com/600x400/06b6d4/ffffff?text=Weather+Dashboard',
        technologies: ['React', 'TypeScript', 'Weather API', 'Chart.js', 'Geolocation'],
        githubUrl: 'https://github.com/example/weather',
        liveUrl: 'https://example-weather.com',
        date: '2023-09',
        featured: false,
        category: 'web',
        status: 'completed'
      },
      {
        title: 'Social Media Analytics',
        description: 'Analytics dashboard for social media metrics with data visualization and reporting features.',
        image: 'https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Analytics',
        technologies: ['Angular', 'Python', 'Django', 'D3.js', 'PostgreSQL'],
        githubUrl: 'https://github.com/example/analytics',
        liveUrl: 'https://example-analytics.com',
        date: '2023-07',
        featured: false,
        category: 'web',
        status: 'completed'
      },
      {
        title: 'Mobile Banking App',
        description: 'A secure mobile banking application with biometric authentication and real-time transactions.',
        image: 'https://via.placeholder.com/600x400/ef4444/ffffff?text=Banking+App',
        technologies: ['React Native', 'Node.js', 'MongoDB', 'JWT', 'Biometric API'],
        githubUrl: 'https://github.com/example/banking',
        liveUrl: '#',
        date: '2024-02',
        featured: false,
        category: 'mobile',
        status: 'in-progress'
      },
      {
        title: 'AI Content Generator',
        description: 'An AI-powered content generation tool with multiple language models and templates.',
        image: 'https://via.placeholder.com/600x400/f59e0b/ffffff?text=AI+Generator',
        technologies: ['Next.js', 'OpenAI API', 'Prisma', 'PostgreSQL', 'TailwindCSS'],
        githubUrl: 'https://github.com/example/ai-generator',
        liveUrl: 'https://example-ai.com',
        date: '2024-03',
        featured: true,
        category: 'web',
        status: 'completed'
      }
    ];

    // Insert projects
    await Project.insertMany(projects);
    console.log(`✅ Seeded ${projects.length} projects`);

    console.log('🎉 Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📴 Database connection closed');
  }
};

// Connect and seed
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('📊 Connected to MongoDB');
  seedProjects();
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});
