const express = require('express');
const router = express.Router();

// Mock data for projects
const mockProjects = [
  {
    _id: '1',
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
    _id: '2',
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
    _id: '3',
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
    _id: '4',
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
  }
];

// Get all projects
router.get('/', async (req, res) => {
  try {
    const { category, featured, limit = 10, page = 1, sort = 'date' } = req.query;
    
    // Build query
    let filteredProjects = [...mockProjects];
    
    if (category && category !== 'all') {
      filteredProjects = filteredProjects.filter(p => p.category === category);
    }
    if (featured === 'true') {
      filteredProjects = filteredProjects.filter(p => p.featured);
    }

    // Build sort options
    let sortedProjects = [...filteredProjects];
    switch (sort) {
      case 'date':
        sortedProjects.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'title':
        sortedProjects.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'featured':
        sortedProjects.sort((a, b) => {
          if (a.featured === b.featured) {
            return new Date(b.date) - new Date(a.date);
          }
          return b.featured ? 1 : -1;
        });
        break;
      default:
        sortedProjects.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const paginatedProjects = sortedProjects.slice(skip, skip + parseInt(limit));

    res.json({
      success: true,
      data: paginatedProjects,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(sortedProjects.length / parseInt(limit)),
        total: sortedProjects.length
      }
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching projects'
    });
  }
});

// Get single project by ID
router.get('/:id', async (req, res) => {
  try {
    const project = mockProjects.find(p => p._id === req.params.id);
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching project'
    });
  }
});

// Create new project (mock implementation)
router.post('/', async (req, res) => {
  try {
    const newProject = {
      _id: String(mockProjects.length + 1),
      ...req.body,
      date: req.body.date || new Date().toISOString().slice(0, 7)
    };

    mockProjects.push(newProject);

    res.status(201).json({
      success: true,
      data: newProject,
      message: 'Project created successfully (mock)'
    });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating project'
    });
  }
});

// Update project (mock implementation)
router.put('/:id', async (req, res) => {
  try {
    const index = mockProjects.findIndex(p => p._id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    mockProjects[index] = { ...mockProjects[index], ...req.body };

    res.json({
      success: true,
      data: mockProjects[index],
      message: 'Project updated successfully (mock)'
    });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating project'
    });
  }
});

// Delete project (mock implementation)
router.delete('/:id', async (req, res) => {
  try {
    const index = mockProjects.findIndex(p => p._id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    mockProjects.splice(index, 1);

    res.json({
      success: true,
      message: 'Project deleted successfully (mock)'
    });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting project'
    });
  }
});

// Search projects
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const searchResults = mockProjects.filter(project => 
      project.title.toLowerCase().includes(query.toLowerCase()) ||
      project.description.toLowerCase().includes(query.toLowerCase()) ||
      project.technologies.some(tech => tech.toLowerCase().includes(query.toLowerCase()))
    );

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const paginatedResults = searchResults.slice(skip, skip + parseInt(limit));

    res.json({
      success: true,
      data: paginatedResults,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(searchResults.length / parseInt(limit)),
        total: searchResults.length
      }
    });
  } catch (error) {
    console.error('Error searching projects:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching projects'
    });
  }
});

module.exports = router;
