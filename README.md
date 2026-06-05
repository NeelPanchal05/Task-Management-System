# Task Manager - Project Structure

## Project Overview

A modern task management application with glassmorphism UI design, dark mode support, and real-time task management features using a REST API.

## Folder Structure

```
Task-3/
├── index.html                 # Entry point (redirects to login)
│
├── src/
│   ├── css/
│   │   ├── dashboard.css      # Dashboard styles
│   │   ├── loginPage.css      # Login page styles
│   │   ├── signupPage.css     # Signup page styles
│   │   └── GlareHover.css     # Glare hover effect styles
│   │
│   ├── js/
│   │   ├── darkMode.js        # Dark mode toggle functionality
│   │   ├── blurText.js        # Blur text animation effect
│   │   └── GlareHover.js      # Glare hover effect class
│   │
│   ├── pages/
│   │   ├── login.html         # Login page
│   │   ├── signup.html        # Sign up page
│   │   └── dashboard.html     # Main dashboard (Kanban board)
│   │
│   └── assets/
│       └── images/
│           └── background-image.jpg  # Background image
```

## File Descriptions

### HTML Pages (src/pages/)

- **login.html** - User login page with dark mode toggle
- **signup.html** - User registration page with dark mode toggle
- **dashboard.html** - Main application with Kanban board, task management, and dark mode

### CSS Files (src/css/)

- **dashboard.css** - Styles for the Kanban board and dashboard components
- **loginPage.css** - Styles for login page with glassmorphism effects
- **signupPage.css** - Styles for signup page with glassmorphism effects
- **GlareHover.css** - CSS for glare hover effects on interactive elements

### JavaScript Files (src/js/)

- **darkMode.js** - Handles dark/light theme switching with localStorage persistence
- **blurText.js** - Text animation effect with blur and fade transitions
- **GlareHover.js** - Glare hover effect for buttons and interactive elements

### Assets (src/assets/)

- **background-image.jpg** - Background image used throughout the application

## Features

✨ **Dark Mode** - Toggle between light and dark themes (persisted in localStorage)
🎨 **Glassmorphism Design** - Modern glass-effect UI components
✅ **Kanban Board** - Drag-and-drop task management
🔐 **User Authentication** - Login and signup with JWT tokens
🎭 **Animations** - Smooth blur text and glare hover effects
📱 **Responsive Design** - Mobile-friendly interface
🔍 **Task Search** - Search tasks by title or description
⚡ **Real-time Updates** - Live task synchronization with API

## Getting Started

1. **Access the Application**
   - Open `index.html` in your browser
   - You'll be automatically redirected to the login page

2. **Create an Account**
   - Click "Sign up" on the login page
   - Fill in your details and create an account

3. **Login**
   - Use your credentials to log in
   - You'll be taken to the dashboard

4. **Manage Tasks**
   - Create new tasks using the "New Task" button
   - Drag and drop tasks between "Pending" and "Completed" columns
   - Edit or delete tasks using the dropdown menu
   - Search tasks using the search bar

5. **Toggle Dark Mode**
   - Click the moon/sun icon in the top right to switch themes

## Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript
- **UI Framework:** Bootstrap 5.3.2
- **Icons:** Bootstrap Icons 1.11.1
- **Font:** Google Fonts (Inter)
- **Backend API:** REST API (https://intern-crud-task-api.onrender.com)
- **Storage:** LocalStorage (for theme and authentication tokens)

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## API Integration

The application connects to a REST API for:

- User authentication (login/signup)
- Task CRUD operations (Create, Read, Update, Delete)
- Task status updates
- User profile management

## Customization

### Change Theme Colors

Edit CSS variables in the respective `.css` files to customize colors and effects.

### Modify Animations

Adjust animation parameters in:

- `blurText.js` - Change delay, easing, and animation direction
- `GlareHover.js` - Modify glare angle, size, and opacity

### Update Background Image

Replace `src/assets/images/background-image.jpg` with your own image.

---

**Created:** 2026  
**Last Updated:** June 5, 2026
