# Personal Portfolio Website

A full-stack personal portfolio to showcase projects and skills with modern UI and comprehensive functionality.

## 🚀 Features

### Frontend
- **React.js** with TypeScript for type safety
- **TailwindCSS** for modern, responsive styling
- **Lucide React** for beautiful icons
- **React Router** for smooth navigation
- **Contact Form** with validation and feedback
- **Project Gallery** with filtering and search
- **Skills Section** with progress bars
- **Admin Panel** for content management
- **Responsive Design** for all devices

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT Authentication** for admin access
- **Email Notifications** via Nodemailer
- **RESTful API** with proper validation
- **Rate Limiting** for security
- **CORS** enabled for frontend integration
- **Error Handling** and logging

### Additional Features
- **Project Management** (CRUD operations)
- **Contact Message Handling** with status tracking
- **Database Seeding** for initial data
- **Environment Configuration** for different deployments
- **Security Best Practices** (Helmet, rate limiting, input validation)

## 📁 Project Structure

```
portfolio/
├── frontend/                 # React.js frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── AdminPanel.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Projects.tsx
│   │   │   └── Skills.tsx
│   │   ├── App.tsx          # Main App component
│   │   ├── index.tsx        # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   └── tsconfig.json
├── backend/                  # Node.js backend API
│   ├── config/              # Database configuration
│   ├── models/             # Mongoose models
│   │   ├── Project.js
│   │   └── Contact.js
│   ├── routes/             # API routes
│   │   ├── auth.js
│   │   ├── contact.js
│   │   └── projects.js
│   ├── middleware/         # Custom middleware
│   ├── seeds.js            # Database seeding script
│   ├── server.js           # Express server
│   └── package.json
├── README.md               # Project documentation
├── .gitignore            # Git ignore file
├── vercel.json           # Vercel deployment config
└── package.json           # Root package.json
```

## 🛠️ Tech Stack

### Frontend Technologies
- **React 18** - UI framework
- **TypeScript** - Type safety
- **TailwindCSS** - CSS framework
- **React Router** - Navigation
- **Lucide React** - Icons

### Backend Technologies
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Nodemailer** - Email service

### Development Tools
- **Nodemon** - Development server
- **Concurrently** - Run multiple scripts
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   # Backend
   cd backend
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

5. **Seed the database** (optional)
   ```bash
   cd backend
   node seeds.js
   ```

6. **Run the development servers**
   ```bash
   # From root directory
   npm run dev
   
   # Or separately:
   npm run dev:frontend  # Frontend on http://localhost:3000
   npm run dev:backend   # Backend on http://localhost:5000
   ```

## 📡 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (protected)
- `PUT /api/projects/:id` - Update project (protected)
- `DELETE /api/projects/:id` - Delete project (protected)
- `GET /api/projects/search/:query` - Search projects

### Contact
- `POST /api/contact` - Send contact message
- `GET /api/contact` - Get all messages (protected)
- `GET /api/contact/:id` - Get single message (protected)
- `PATCH /api/contact/:id/status` - Update message status (protected)
- `DELETE /api/contact/:id` - Delete message (protected)

### Authentication
- `POST /api/auth/register` - Register admin user
- `POST /api/auth/login` - Login admin user
- `GET /api/auth/me` - Get current user (protected)

### Health Check
- `GET /api/health` - API health status

## 🎨 Admin Panel

Access the admin panel by navigating to `/admin` on your frontend. 

**Default Admin Credentials** (after running seeds):
- Email: admin@example.com
- Password: admin123

**Features:**
- Project management (CRUD)
- Contact message management
- Status tracking
- Real-time updates

## 🌐 Deployment

### Vercel (Recommended)
1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Set Environment Variables** in Vercel dashboard:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `EMAIL_HOST`
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `FRONTEND_URL`

### Manual Deployment
1. **Build frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy backend** to your preferred hosting (Heroku, Render, etc.)
3. **Deploy frontend** to static hosting (Netlify, Vercel, etc.)

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/portfolio

# JWT
JWT_SECRET=your-super-secret-jwt-key

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# CORS
FRONTEND_URL=http://localhost:3000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The UI framework
- [TailwindCSS](https://tailwindcss.com/) - The CSS framework
- [MongoDB](https://www.mongodb.com/) - The database
- [Lucide](https://lucide.dev/) - The icon library
- [Express.js](https://expressjs.com/) - The backend framework

## 📞 Contact

- Portfolio: [Your Portfolio URL]
- Email: contact@example.com
- GitHub: [Your GitHub Profile]
- LinkedIn: [Your LinkedIn Profile]

---

**Built with love by Kavya using modern web technologies**
