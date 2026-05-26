# Which Form - Scalable Architecture

## Goals

- Dynamic form templates
- Stable PDF generation
- Modular backend
- Strong validation
- Better UX states

## Recommended Stack

### Frontend
- Next.js
- Tailwind CSS
- React Hook Form
- Zod

### Backend
- Express.js
- MongoDB
- Mongoose

### PDF
- @react-pdf/renderer

---

## Dynamic Template Structure

```json
{
  "title": "Scholarship Form",
  "fields": [
    {
      "label": "Student Name",
      "name": "studentName",
      "type": "text",
      "required": true
    },
    {
      "label": "CGPA",
      "name": "cgpa",
      "type": "number"
    }
  ]
}
```

---

## Backend Structure

```txt
backend/
 ├── controllers/
 ├── routes/
 ├── services/
 ├── middleware/
 ├── validators/
 ├── models/
 ├── utils/
 └── config/
```

---

## Database Collections

### users
```js
{
  name,
  email,
  password
}
```

### templates
```js
{
  title,
  fields,
  category,
  createdBy
}
```

### submissions
```js
{
  templateId,
  submittedBy,
  answers,
  createdAt
}
```

### generated_pdfs
```js
{
  submissionId,
  pdfUrl,
  generatedAt
}
```

---

## UX Improvements

- Loading spinners
- Upload progress bars
- Toast notifications
- Form validation errors
- Real-time PDF preview

---

## PDF Flow

```txt
Template JSON
   ↓
React Preview Renderer
   ↓
React PDF Renderer
   ↓
Downloadable PDF
```
