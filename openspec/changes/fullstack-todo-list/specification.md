# Technical Specification: Full-Stack Todo List Application

## System Architecture

### High-Level Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Frontend  │────▶│   Backend   │────▶│  Database   │
│  (Vue 3)    │◀────│  (NestJS)   │◀────│  (SQLite)   │
└─────────────┘     └─────────────┘     └─────────────┘
```

### Technology Stack

- **Frontend**: Vue 3 (Composition API), Vite, TypeScript
- **Backend**: NestJS, TypeScript, TypeORM
- **Database**: SQLite
- **API**: RESTful HTTP/JSON

## Data Model

### Todo Entity

```
┌─────────────────────────────────────┐
│              Todo                   │
├─────────────────────────────────────┤
│ id: number (PK, auto-increment)     │
│ title: string (1-255 chars)         │
│ is_completed: boolean (default: false)│
│ due_date: Date (required)           │
│ created_at: Date (auto-generated)   │
└─────────────────────────────────────┘
```

### Constraints

- `title`: Required, 1-255 characters
- `due_date`: Required, must be a valid date
- `is_completed`: Boolean flag, defaults to false
- `created_at`: Auto-generated timestamp on creation

## API Specification

### Base URL

```
/api/todos
```

### Endpoints

#### 1. Get All Todos

- **Method**: GET
- **Endpoint**: `/api/todos`
- **Response**: Array of Todo objects
- **Status Codes**: 200 (Success)

#### 2. Get Single Todo

- **Method**: GET
- **Endpoint**: `/api/todos/:id`
- **Response**: Single Todo object
- **Status Codes**: 200 (Success), 404 (Not Found)

#### 3. Create Todo

- **Method**: POST
- **Endpoint**: `/api/todos`
- **Request Body**:
  ```json
  {
    "title": "string (required, 1-255 chars)",
    "due_date": "ISO date string (required)"
  }
  ```
- **Response**: Created Todo object
- **Status Codes**: 201 (Created), 400 (Bad Request)

#### 4. Update Todo

- **Method**: PATCH
- **Endpoint**: `/api/todos/:id`
- **Request Body**: Partial Todo object (any field can be updated)
- **Response**: Updated Todo object
- **Status Codes**: 200 (Success), 400 (Bad Request), 404 (Not Found)

#### 5. Toggle Completion

- **Method**: PATCH
- **Endpoint**: `/api/todos/:id/toggle`
- **Response**: Updated Todo object with toggled `is_completed` status
- **Status Codes**: 200 (Success), 404 (Not Found)

#### 6. Delete Todo

- **Method**: DELETE
- **Endpoint**: `/api/todos/:id`
- **Response**: No content
- **Status Codes**: 204 (No Content), 404 (Not Found)

## Frontend Architecture

### Component Structure

```
src/
├── components/
│   ├── TodoList.vue       # Main list container
│   ├── TodoItem.vue       # Individual todo component
│   ├── TodoForm.vue       # Create/edit form
│   └── DateDisplay.vue    # Date formatting component
├── composables/
│   ├── useTodos.ts        # Todo logic and state
│   └── useDateUtils.ts    # Date formatting utilities
├── types/
│   └── todo.ts            # TypeScript interfaces
└── services/
    └── api.ts             # API communication
```

### State Management

- Use Vue 3 Composition API with `ref` and `reactive`
- Centralized todo state in `useTodos` composable
- Optimistic updates for better UX

### UI/UX Requirements

- Clean, minimalist design
- Clear visual distinction between completed and active tasks
- Due date prominently displayed
- Visual indicators for overdue tasks
- Responsive layout for mobile and desktop
- Loading states for async operations
- Error handling with user-friendly messages

## Backend Architecture

### Module Structure

```
src/
├── todo/
│   ├── todo.controller.ts   # Request handling
│   ├── todo.service.ts      # Business logic
│   ├── todo.entity.ts       # Database entity
│   ├── todo.module.ts       # Module definition
│   └── dto/
│       ├── create-todo.dto.ts
│       └── update-todo.dto.ts
├── app.module.ts
└── main.ts
```

### Validation

- DTO validation using class-validator
- Required fields enforcement
- Date format validation
- String length constraints

### Error Handling

- Consistent error response format
- Proper HTTP status codes
- Validation error details
- 404 handling for non-existent resources

## Database Configuration

### SQLite Setup

- File-based database: `database.sqlite`
- Auto-migration on application startup
- Single-user, single-database design

### Connection Configuration

- TypeORM integration with NestJS
- Synchronize schema on development
- Migrations for production

## API Response Format

### Success Response

```json
{
  "data": {
    /* resource data */
  },
  "message": "Success message"
}
```

### Error Response

```json
{
  "error": "Error type",
  "message": "Detailed error message",
  "statusCode": 400
}
```

### Validation Error Response

```json
{
  "error": "Validation Error",
  "message": "Validation failed",
  "statusCode": 400,
  "details": [
    {
      "field": "title",
      "constraints": {
        "length": "Title must be between 1 and 255 characters"
      }
    }
  ]
}
```

## Security Considerations

### Input Validation

- All user inputs validated and sanitized
- SQL injection prevention via TypeORM
- XSS prevention via frontend escaping

### CORS Configuration

- Allow requests from frontend origin only
- Proper header configuration

## Performance Considerations

### Frontend

- Lazy loading of components
- Optimistic UI updates
- Debounced search/filter operations
- Efficient reactivity with computed properties

### Backend

- Database indexing on frequently queried fields
- Efficient query building with TypeORM
- Proper error handling to prevent memory leaks

## Testing Strategy

### Backend Tests

- Unit tests for services
- Integration tests for API endpoints
- Database operation tests

### Frontend Tests

- Component unit tests
- Composable logic tests
- Integration tests for user flows

## Deployment Considerations

### Environment Variables

- Database path configuration
- API port configuration
- CORS origin configuration

### Build Process

- Frontend: Vite build to static files
- Backend: TypeScript compilation
- SQLite database file included in deployment

## Future Enhancements (Out of Scope)

- User authentication and multi-user support
- Task categories and tags
- Recurring tasks
- Email notifications for due dates
- Task priority levels
- Search and advanced filtering
- Export/import functionality
