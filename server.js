import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// In-memory database (for testing)
let feedbacks = [
  {
    id: 1,
    studentName: 'John Smith',
    courseCode: 'BIWA2110',
    comments: 'Excellent course with practical examples!',
    rating: 5,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    studentName: 'Sarah Johnson',
    courseCode: 'CS101',
    comments: 'Good content but could use more exercises',
    rating: 4,
    createdAt: new Date().toISOString()
  }
];

let nextId = 3;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Student Feedback API is running!',
    database: 'In-Memory',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/feedback', (req, res) => {
  res.json({
    success: true,
    data: feedbacks,
    count: feedbacks.length
  });
});

app.post('/api/feedback', (req, res) => {
  const { studentName, courseCode, comments, rating } = req.body;
  
  if (!studentName || !courseCode || !comments || !rating) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const newFeedback = {
    id: nextId++,
    studentName,
    courseCode,
    comments,
    rating,
    createdAt: new Date().toISOString()
  };

  feedbacks.unshift(newFeedback); // Add to beginning

  res.status(201).json({
    success: true,
    message: '✅ Feedback submitted successfully!',
    data: newFeedback
  });
});

app.delete('/api/feedback/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = feedbacks.length;
  
  feedbacks = feedbacks.filter(feedback => feedback.id !== parseInt(id));
  
  if (feedbacks.length === initialLength) {
    return res.status(404).json({ error: 'Feedback not found' });
  }

  res.json({ 
    success: true,
    message: '🗑️ Feedback deleted successfully' 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});