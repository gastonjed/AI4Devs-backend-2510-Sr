# LTI Backend API Documentation

Base URL: `http://localhost:3010`

## Endpoints

### Candidates

#### Create Candidate
```
POST /candidates
```

Creates a new candidate with optional education, work experience, and resume.

**Request Body:**
```json
{
    "firstName": "Albert",
    "lastName": "Saelices",
    "email": "albert.saelices@gmail.com",
    "phone": "656874937",
    "address": "Calle Sant Dalmir 2, 5B. Barcelona",
    "educations": [
        {
            "institution": "UC3M",
            "title": "Computer Science",
            "startDate": "2006-12-31",
            "endDate": "2010-12-26"
        }
    ],
    "workExperiences": [
        {
            "company": "Coca Cola",
            "position": "SWE",
            "description": "",
            "startDate": "2011-01-13",
            "endDate": "2013-01-17"
        }
    ],
    "cv": {
        "filePath": "uploads/1715760936750-cv.pdf",
        "fileType": "application/pdf"
    }
}
```

**Response:** `201 Created`
```json
{
    "id": 1,
    "firstName": "Albert",
    "lastName": "Saelices",
    "email": "albert.saelices@gmail.com",
    "phone": "656874937",
    "address": "Calle Sant Dalmir 2, 5B. Barcelona"
}
```

**Errors:**
| Status | Description |
|--------|-------------|
| `400` | Validation error (invalid name, email, phone, etc.) |
| `400` | Email already exists in the database |

---

#### Get Candidate by ID
```
GET /candidates/:id
```

Retrieves a candidate by their ID, including education, work experience, resumes, and applications.

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| `id` | number | Candidate ID |

**Response:** `200 OK`
```json
{
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@gmail.com",
    "phone": "1234567890",
    "address": "123 Main St",
    "education": [...],
    "workExperience": [...],
    "resumes": [...],
    "applications": [...]
}
```

**Errors:**
| Status | Description |
|--------|-------------|
| `400` | Invalid ID format |
| `404` | Candidate not found |
| `500` | Internal server error |

---

#### Update Candidate Interview Stage
```
PUT /candidates/:id/stage
```

Updates the current interview stage for a candidate's application to a specific position.

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| `id` | number | Candidate ID |

**Request Body:**
```json
{
    "positionId": 1,
    "newInterviewStepId": 3
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `positionId` | number | Yes | The position ID for the application to update |
| `newInterviewStepId` | number | Yes | The new interview step ID to set |

**Response:** `200 OK`
```json
{
    "message": "Interview stage updated successfully",
    "data": {
        "applicationId": 1,
        "candidateId": 1,
        "positionId": 1,
        "previousInterviewStep": 2,
        "currentInterviewStep": 3
    }
}
```

**Errors:**
| Status | Description |
|--------|-------------|
| `400` | Invalid candidate ID format |
| `400` | Missing `positionId` or `newInterviewStepId` |
| `400` | Invalid `positionId` or `newInterviewStepId` format |
| `400` | Interview step is not valid for the application's interview flow |
| `404` | Candidate not found |
| `404` | Application not found for candidate and position combination |
| `500` | Internal server error |

**Example:**
```bash
curl -X PUT http://localhost:3010/candidates/1/stage \
  -H "Content-Type: application/json" \
  -d '{"positionId": 1, "newInterviewStepId": 3}'
```

---

### Positions

#### Get Candidates for Position
```
GET /positions/:id/candidates
```

Retrieves all candidates currently in process for a given position, including their current interview stage and average interview score.

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| `id` | number | Position ID |

**Response:** `200 OK`
```json
[
    {
        "fullName": "John Doe",
        "currentInterviewStep": "Technical Interview",
        "averageScore": 85.5
    },
    {
        "fullName": "Jane Smith",
        "currentInterviewStep": "HR Interview",
        "averageScore": null
    }
]
```

| Field | Type | Description |
|-------|------|-------------|
| `fullName` | string | Candidate's full name (firstName + lastName) |
| `currentInterviewStep` | string | Name of the current interview step |
| `averageScore` | number \| null | Average score from all interviews, or null if no scores |

**Errors:**
| Status | Description |
|--------|-------------|
| `400` | Invalid position ID format |
| `404` | Position not found |
| `500` | Internal server error |

**Example:**
```bash
curl http://localhost:3010/positions/1/candidates
```

---

### File Upload

#### Upload File
```
POST /upload
```

Uploads a CV file (PDF or DOCX only, max 10MB).

**Request:** `multipart/form-data`
| Field | Type | Description |
|-------|------|-------------|
| `file` | file | The file to upload |

**Response:** `200 OK`
```json
{
    "filePath": "uploads/1715760936750-resume.pdf",
    "fileType": "application/pdf"
}
```

**Errors:**
| Status | Description |
|--------|-------------|
| `400` | Invalid file type (only PDF and DOCX allowed) |

---

## Data Models

### Interview Flow

Each position has an associated interview flow that defines the stages candidates go through:

```
Position -> InterviewFlow -> InterviewStep[]
```

When updating a candidate's stage, the `newInterviewStepId` must belong to the position's interview flow.

### Application

An application links a candidate to a position and tracks their progress:

```
Application {
    candidateId: number
    positionId: number
    currentInterviewStep: number (references InterviewStep.id)
    interviews: Interview[]
}
```

A candidate can have multiple applications (one per position they've applied to).
