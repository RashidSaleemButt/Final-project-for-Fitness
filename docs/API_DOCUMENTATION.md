# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": []  // Optional validation errors
}
```

## HTTP Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "64a1b2c3d4e5f6g7h8i9j0",
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Validation Rules:**
- `fullName`: 2-100 characters
- `email`: Valid email format
- `password`: Min 6 characters, must contain uppercase, lowercase, and number

---

### Login
**POST** `/auth/login`

Authenticate a user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "64a1b2c3d4e5f6g7h8i9j0",
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### Get Current User
**GET** `/auth/me`

Get authenticated user details.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "64a1b2c3d4e5f6g7h8i9j0",
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "enrolledCourses": []
  }
}
```

---

## Course Endpoints

### Get All Courses
**GET** `/courses`

Retrieve all published courses (or all courses for admin/developer).

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `category`: Filter by category
- `level`: Filter by level
- `search`: Text search
- `sortBy`: Sort field (default: -createdAt)

**Example:**
```
GET /courses?page=1&limit=10&category=Fitness&level=Beginner
```

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 10,
  "total": 25,
  "page": 1,
  "pages": 3,
  "data": [
    {
      "_id": "64a1b2c3d4e5f6g7h8i9j0",
      "title": "Beginner Fitness Program",
      "slug": "beginner-fitness-program",
      "description": "Complete fitness program for beginners",
      "shortDescription": "Start your fitness journey",
      "category": "Fitness",
      "level": "Beginner",
      "duration": {
        "weeks": 12,
        "hoursPerWeek": 5
      },
      "price": {
        "amount": 99.99,
        "currency": "USD",
        "discount": 0
      },
      "instructor": {
        "name": "Jane Smith",
        "credentials": ["Certified Trainer", "Nutritionist"]
      },
      "enrollmentCount": 150,
      "rating": {
        "average": 4.5,
        "count": 80
      },
      "status": "published",
      "isFeatured": true
    }
  ]
}
```

---

### Get Single Course
**GET** `/courses/:id`

Get detailed information about a specific course.

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "64a1b2c3d4e5f6g7h8i9j0",
    "title": "Beginner Fitness Program",
    "description": "Complete fitness program...",
    "syllabus": [
      {
        "week": 1,
        "title": "Introduction to Fitness",
        "topics": ["Basic exercises", "Nutrition basics"],
        "description": "Learn the fundamentals"
      }
    ],
    "requirements": ["No prior experience", "Basic equipment"],
    "whatYouWillLearn": [
      "Proper form and technique",
      "Nutrition fundamentals"
    ]
  }
}
```

---

### Create Course (Admin/Developer)
**POST** `/courses`

Create a new course.

**Headers:**
```
Authorization: Bearer <admin_or_developer_token>
```

**Request Body:**
```json
{
  "title": "Advanced Yoga Course",
  "description": "Master advanced yoga techniques...",
  "shortDescription": "Take your yoga to the next level",
  "category": "Yoga",
  "level": "Advanced",
  "duration": {
    "weeks": 8,
    "hoursPerWeek": 4
  },
  "instructor": {
    "name": "Sarah Johnson",
    "bio": "20 years of yoga experience",
    "credentials": ["RYT-500", "E-RYT-200"]
  },
  "price": {
    "amount": 149.99,
    "currency": "USD"
  },
  "image": "https://example.com/images/course.jpg",
  "syllabus": [],
  "requirements": ["Intermediate yoga experience"],
  "whatYouWillLearn": ["Advanced poses", "Breathing techniques"],
  "tags": ["yoga", "advanced", "flexibility"]
}
```

**Response:** `201 Created`

---

### Update Course (Admin/Developer)
**PUT** `/courses/:id`

Update an existing course.

**Headers:**
```
Authorization: Bearer <admin_or_developer_token>
```

**Request Body:** (partial update supported)
```json
{
  "price": {
    "amount": 129.99,
    "discount": 10
  },
  "status": "published"
}
```

**Response:** `200 OK`

---

### Delete Course (Admin/Developer)
**DELETE** `/courses/:id`

Delete a course.

**Headers:**
```
Authorization: Bearer <admin_or_developer_token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Course deleted successfully",
  "data": {}
}
```

---

## Enrollment Endpoints

### Enroll in Course
**POST** `/enrollments`

Enroll the authenticated user in a course.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "courseId": "64a1b2c3d4e5f6g7h8i9j0",
  "healthAssessment": {
    "fitnessLevel": "beginner",
    "goals": ["Weight loss", "Muscle gain"],
    "medicalHistory": "None",
    "injuryHistory": "None"
  },
  "paymentDetails": {
    "amount": 99.99,
    "paymentMethod": "credit_card",
    "transactionId": "txn_123456"
  }
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Successfully enrolled in course",
  "data": {
    "_id": "64a1b2c3d4e5f6g7h8i9j0",
    "user": {
      "fullName": "John Doe",
      "email": "john@example.com"
    },
    "course": {
      "title": "Beginner Fitness Program"
    },
    "enrollmentDate": "2024-01-01T00:00:00.000Z",
    "status": "active",
    "progress": 0
  }
}
```

---

### Get My Enrollments
**GET** `/enrollments/my-enrollments`

Get all courses the authenticated user is enrolled in.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "64a1b2c3d4e5f6g7h8i9j0",
      "course": {
        "title": "Beginner Fitness Program",
        "image": "https://example.com/course.jpg"
      },
      "enrollmentDate": "2024-01-01T00:00:00.000Z",
      "progress": 35,
      "status": "active"
    }
  ]
}
```

---

### Update Enrollment Progress
**PUT** `/enrollments/:id/progress`

Update the progress of an enrollment.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "progress": 50,
  "status": "active"
}
```

**Response:** `200 OK`

---

## User Management Endpoints (Admin/Developer)

### Get All Users
**GET** `/users`

Get list of all users.

**Headers:**
```
Authorization: Bearer <admin_or_developer_token>
```

**Query Parameters:**
- `page`, `limit`: Pagination
- `role`: Filter by role (user/admin/developer)
- `isActive`: Filter by status (true/false)
- `search`: Search by name or email

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 10,
  "total": 100,
  "page": 1,
  "pages": 10,
  "data": [
    {
      "_id": "64a1b2c3d4e5f6g7h8i9j0",
      "fullName": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isActive": true,
      "enrolledCourses": [],
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Toggle User Status
**PUT** `/users/:id/toggle-status`

Activate or deactivate a user account.

**Headers:**
```
Authorization: Bearer <admin_or_developer_token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "User deactivated successfully",
  "data": {
    "_id": "64a1b2c3d4e5f6g7h8i9j0",
    "isActive": false
  }
}
```

---

### Update User Role (Developer Only)
**PUT** `/users/:id/role`

Change a user's role.

**Headers:**
```
Authorization: Bearer <developer_token>
```

**Request Body:**
```json
{
  "role": "admin"
}
```

**Response:** `200 OK`

---

## Website Content Management

### Get Content by Page
**GET** `/content/page/:page`

Get all visible content for a specific page.

**Example:**
```
GET /content/page/home
```

**Response:** `200 OK`
```json
{
  "success": true,
  "page": "home",
  "data": {
    "hero": [
      {
        "_id": "64a1b2c3d4e5f6g7h8i9j0",
        "key": "home.hero.title",
        "type": "heading",
        "value": "Welcome to Edusity",
        "isVisible": true
      }
    ],
    "features": [...]
  }
}
```

---

### Update Content (Admin/Developer)
**PUT** `/content/:id`

Update a content item.

**Headers:**
```
Authorization: Bearer <admin_or_developer_token>
```

**Request Body:**
```json
{
  "value": "Updated content value"
}
```

**Response:** `200 OK`

---

### Bulk Update Content (Admin/Developer)
**PUT** `/content/bulk-update`

Update multiple content items at once.

**Headers:**
```
Authorization: Bearer <admin_or_developer_token>
```

**Request Body:**
```json
{
  "updates": [
    {
      "id": "64a1b2c3d4e5f6g7h8i9j0",
      "value": "New value 1"
    },
    {
      "id": "64a1b2c3d4e5f6g7h8i9j1",
      "value": "New value 2"
    }
  ]
}
```

**Response:** `200 OK`

---

## Error Handling

### Validation Error Example
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    },
    {
      "field": "password",
      "message": "Password must be at least 6 characters"
    }
  ]
}
```

### Authentication Error
```json
{
  "success": false,
  "message": "Not authorized to access this route. Please login."
}
```

### Authorization Error
```json
{
  "success": false,
  "message": "User role 'user' is not authorized to access this route"
}
```

---

## Rate Limiting

Currently not implemented. Consider adding rate limiting for production:
- Authentication endpoints: 5 requests per 15 minutes
- General API: 100 requests per 15 minutes

## Pagination

For endpoints that support pagination:
- Default `page`: 1
- Default `limit`: 10
- Max `limit`: 100

Response includes:
- `count`: Items in current page
- `total`: Total items
- `page`: Current page
- `pages`: Total pages

## Best Practices

1. **Always include Authorization header** for protected routes
2. **Validate input** on client-side before sending
3. **Handle errors gracefully** with user-friendly messages
4. **Store tokens securely** (consider httpOnly cookies for production)
5. **Implement token refresh** mechanism
6. **Use HTTPS** in production
7. **Sanitize user input** to prevent XSS attacks
8. **Implement rate limiting** to prevent abuse
