const express = require('express');
const router = express.Router();

// Mock data for contact messages
const mockMessages = [];

// Create new contact message
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Create contact message
    const newMessage = {
      _id: String(mockMessages.length + 1),
      name,
      email,
      subject,
      message,
      status: 'pending',
      priority: 'medium',
      createdAt: new Date().toISOString()
    };

    mockMessages.push(newMessage);

    console.log('New contact message received:', newMessage);

    res.status(201).json({
      success: true,
      message: 'Message sent successfully! I\'ll get back to you soon. (Mock implementation)'
    });
  } catch (error) {
    console.error('Error creating contact message:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending message. Please try again later.'
    });
  }
});

// Get all contact messages (mock implementation)
router.get('/', async (req, res) => {
  try {
    const { status, page = 1, limit = 10, sort = 'createdAt' } = req.query;
    
    // Build query
    let filteredMessages = [...mockMessages];
    if (status && status !== 'all') {
      filteredMessages = filteredMessages.filter(m => m.status === status);
    }

    // Build sort options
    let sortedMessages = [...filteredMessages];
    switch (sort) {
      case 'createdAt':
        sortedMessages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'name':
        sortedMessages.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'email':
        sortedMessages.sort((a, b) => a.email.localeCompare(b.email));
        break;
      default:
        sortedMessages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const paginatedMessages = sortedMessages.slice(skip, skip + parseInt(limit));

    res.json({
      success: true,
      data: paginatedMessages,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(sortedMessages.length / parseInt(limit)),
        total: sortedMessages.length
      }
    });
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching contact messages'
    });
  }
});

// Get single contact message by ID (mock implementation)
router.get('/:id', async (req, res) => {
  try {
    const message = mockMessages.find(m => m._id === req.params.id);
    
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.json({
      success: true,
      data: message
    });
  } catch (error) {
    console.error('Error fetching contact message:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching contact message'
    });
  }
});

// Update contact message status (mock implementation)
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['pending', 'read', 'replied'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const messageIndex = mockMessages.findIndex(m => m._id === req.params.id);
    
    if (messageIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    mockMessages[messageIndex].status = status;

    res.json({
      success: true,
      data: mockMessages[messageIndex],
      message: 'Message status updated successfully (mock)'
    });
  } catch (error) {
    console.error('Error updating message status:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating message status'
    });
  }
});

// Delete contact message (mock implementation)
router.delete('/:id', async (req, res) => {
  try {
    const messageIndex = mockMessages.findIndex(m => m._id === req.params.id);
    
    if (messageIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    mockMessages.splice(messageIndex, 1);

    res.json({
      success: true,
      message: 'Message deleted successfully (mock)'
    });
  } catch (error) {
    console.error('Error deleting contact message:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting contact message'
    });
  }
});

module.exports = router;
