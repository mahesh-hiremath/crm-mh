# Synergific Software CRM

A comprehensive Customer Relationship Management (CRM) system built with modern web technologies. Features include lead management, contact tracking, company profiles, task management, and detailed analytics.

## 🚀 Features

### Core Functionality
- **Dashboard** - Interactive analytics with charts and real-time statistics
- **Companies** - Complete company profile management with industry tracking
- **Contacts** - Contact database with social media integration
- **Leads** - Kanban-style lead pipeline with drag-and-drop functionality
- **Deals** - Deal tracking with probability and value management
- **Tasks** - Task management with priorities and due dates
- **Notes** - Rich text notes with tagging and relationships
- **Files** - File upload and management system

### Authentication & Security
- JWT-based authentication with refresh tokens
- Role-based access control (Admin, Manager, Staff)
- Password hashing with bcrypt
- Rate limiting and security headers
- Input validation and sanitization

### User Experience
- **Responsive Design** - Mobile-first approach with tablet and desktop optimization
- **Dark/Light Mode** - Persistent theme switching with system preference detection
- **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **Real-time Updates** - Live data synchronization
- **Search & Filtering** - Advanced search capabilities across all modules

### Technical Features
- **Type Safety** - Full TypeScript implementation
- **State Management** - Zustand for global state
- **Form Handling** - React Hook Form with Zod validation
- **API Integration** - Axios with interceptors and error handling
- **Testing** - Comprehensive test coverage with Jest and Vitest
- **Docker Support** - Multi-stage builds and container orchestration

## 🛠️ Tech Stack

### Frontend
- **React 18** - Latest React with concurrent features
- **TypeScript** - Full type safety
- **Vite** - Lightning-fast development and build
- **TailwindCSS** - Utility-first styling with dark mode
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Zustand** - Lightweight state management
- **React Hook Form** - Performant form handling
- **Zod** - Schema validation
- **Recharts** - Beautiful, customizable charts
- **Axios** - HTTP client with interceptors

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type-safe server code
- **MongoDB** - NoSQL database
- **Mongoose** - ODM with schema validation
- **JWT** - Secure authentication
- **bcrypt** - Password hashing
- **Winston** - Structured logging
- **Multer** - File upload handling
- **Helmet** - Security middleware

### DevOps & Deployment
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Nginx** - Reverse proxy and static file serving
- **GitHub Actions** - CI/CD pipeline
- **PM2** - Process management

## 📋 Prerequisites

- **Node.js** 18.x or higher
- **npm** or **yarn**
- **Docker** and **Docker Compose** (for containerized setup)
- **MongoDB** 7.x (if running locally)

## 🚀 Quick Start

### Option 1: Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd synergific-crm
   ```

2. **Start the application**
   ```bash
   docker-compose up -d
   ```

3. **Seed the database** (optional)
   ```bash
   docker-compose exec server npm run seed
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - MongoDB: mongodb://localhost:27017

### Option 2: Local Development

#### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```

5. **Seed the database** (optional)
   ```bash
   npm run seed
   ```

#### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

## 🔧 Environment Variables

### Backend (.env)
```bash
# Database
MONGO_URI=mongodb://localhost:27017/synergific-crm

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-refresh-secret-here

# Server
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=noreply@synergificsoftware.com
FROM_NAME=Synergific Software

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=uploads
```

### Frontend (.env)
```bash
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Synergific Software CRM
VITE_APP_VERSION=1.0.0
```

## 👥 Demo Users

After running the seed script, you can login with these demo accounts:

- **Admin**: admin@synergificsoftware.com / admin123
- **Manager**: manager@synergificsoftware.com / manager123
- **Staff**: staff@synergificsoftware.com / staff123

## 🧪 Testing

### Backend Tests
```bash
cd server
npm test
npm run test:watch
```

### Frontend Tests
```bash
cd client
npm test
npm run test:ui
```

## 📦 Production Deployment

### Docker Production Build
```bash
# Build and run in production mode
docker-compose --profile production up -d
```

### Manual Production Setup

1. **Build the frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Build the backend**
   ```bash
   cd server
   npm run build
   ```

3. **Start with PM2**
   ```bash
   npm install -g pm2
   pm2 start ecosystem.config.js
   ```

## 📊 API Documentation

The API follows RESTful conventions with the following main endpoints:

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Companies
- `GET /api/companies` - List companies (with pagination, search, filters)
- `POST /api/companies` - Create company
- `GET /api/companies/:id` - Get company details
- `PUT /api/companies/:id` - Update company
- `DELETE /api/companies/:id` - Delete company

### Leads
- `GET /api/leads` - List leads
- `POST /api/leads` - Create lead
- `GET /api/leads/:id` - Get lead details
- `PUT /api/leads/:id` - Update lead
- `PATCH /api/leads/:id/stage` - Update lead stage
- `DELETE /api/leads/:id` - Delete lead

## 🎨 Branding Customization

The application uses a centralized branding system. To customize:

1. **Edit brand configuration**
   ```typescript
   // client/src/theme/brand.ts
   export const brand = {
     name: 'Your Company Name',
     tagline: 'Your Tagline',
     colors: {
       primary: '#your-primary-color',
       accent: '#your-accent-color'
     }
   };
   ```

2. **Replace logo**
   - Replace `client/src/assets/logo.svg` with your logo
   - Update logo paths in brand configuration

3. **Update localization**
   ```typescript
   // client/src/locales/en.ts
   export const en = {
     // Customize all text strings here
   };
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support & Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill processes on ports 3000 or 5000
   npx kill-port 3000 5000
   ```

2. **Database connection issues**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify database user permissions

3. **Docker issues**
   ```bash
   # Clean up containers and volumes
   docker-compose down -v
   docker system prune -a
   ```

4. **Build failures**
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules and reinstall
   - Check Node.js version compatibility

### Getting Help

- Check the [Issues](../../issues) page for known problems
- Create a new issue with detailed information
- Join our community discussions

## 🗺️ Roadmap

- [ ] Advanced reporting and analytics
- [ ] Email integration and automation
- [ ] Calendar integration
- [ ] Mobile app development
- [ ] Advanced role permissions
- [ ] API rate limiting dashboard
- [ ] Webhook support
- [ ] Advanced search with Elasticsearch
- [ ] Real-time notifications
- [ ] Export to multiple formats

---

Made with ❤️ by the Synergific Software team