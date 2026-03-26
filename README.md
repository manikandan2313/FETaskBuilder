# Task Board Application

## Tech Stack
- React (Vite)
- Axios for API calls
- Tailwind CSS for styling
- React hooks for state management

## Features
- **Task Board UI**: 3 columns (Todo, InProgress, Done)
- **Task CRUD Operations**: Create, Edit, Delete (soft delete), Change status
- **API Integration**: Service layer (taskService.js) connecting to .NET backend
- **Optimistic UI Updates**: UI updates before API response with rollback on failure
- **Activity Timeline**: Shows task activity history
- **Error Handling**: Toast notifications for user feedback
- **Loading States**: Loading spinners and empty states
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure
```
/src
  /components
    - TaskCard.jsx
    - TaskColumn.jsx
    - CreateTaskForm.jsx
    - ActivityTimeline.jsx
    - Toast.jsx
    - LoadingSpinner.jsx
  /pages
    - TaskBoard.jsx
  /services
    - taskService.js
  /hooks
    - useTasks.js
    - useActivities.js
    - useToast.js
  - App.jsx
  - main.jsx
  - index.css
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Backend Configuration
The application is configured to connect to a .NET backend running on `http://localhost:5000`. 

To connect to your backend:
1. Ensure your .NET API is running on port 5000
2. The API should have the following endpoints:
   - `GET /api/tasks` - Get all tasks
   - `POST /api/tasks` - Create a new task
   - `PUT /api/tasks/{id}` - Update a task
   - `DELETE /api/tasks/{id}` - Delete a task (soft delete)
   - `GET /api/tasks/activities` - Get task activities

If your backend is running on a different port, update the `vite.config.js` file:

```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:YOUR_PORT', // Change this
      changeOrigin: true,
      secure: false,
    },
  },
},
```

## API Integration

### Task Model
```javascript
{
  id: string,
  title: string,
  description: string,
  status: 'Todo' | 'InProgress' | 'Done',
  createdAt: string,
  updatedAt: string
}
```

### Activity Model
```javascript
{
  id: string,
  taskId: string,
  taskTitle: string,
  action: 'created' | 'updated' | 'deleted' | 'status_changed',
  oldStatus?: string,
  newStatus?: string,
  timestamp: string
}
```

## Features Implementation

### Optimistic Updates
- UI updates immediately when user performs actions
- API calls happen in the background
- Automatic rollback if API call fails
- User feedback via toast notifications

### Error Handling
- Network errors are caught and displayed
- Validation errors are shown to users
- Toast notifications for all user actions

### Activity Timeline
- Real-time activity tracking
- Visual indicators for different action types
- Timestamp formatting
- Auto-refresh on task changes

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Design Decisions
- **Clean Architecture**: Separation of concerns with services, hooks, and components
- **Optimistic UI**: Better user experience with immediate feedback
- **Toast Notifications**: Non-intrusive error and success messages
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Component Reusability**: Modular components for maintainability

## Limitations
- No authentication/authorization
- Minimal UI styling (focus on functionality)
- No real-time updates (polling-based refresh)
- No drag-and-drop functionality
- No task prioritization or due dates

## Future Enhancements
- User authentication
- Drag-and-drop task movement
- Real-time updates with WebSockets
- Task categories and labels
- Due dates and reminders
- Advanced filtering and search
- Team collaboration features
