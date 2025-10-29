import React, { useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import Dashboard from './components/Dashboard';
import './App.css';

interface Feedback {
  id: number;
  studentName: string;
  courseCode: string;
  comments: string;
  rating: number;
  date: string;
}

function App() {
  const [activeTab, setActiveTab] = useState<string>('form');
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([
    {
      id: 1,
      studentName: 'John Doe',
      courseCode: 'BIWA2110',
      comments: 'Great course with practical examples!',
      rating: 5,
      date: '2024-01-15'
    },
    {
      id: 2,
      studentName: 'Jane Smith',
      courseCode: 'COMP2101',
      comments: 'Good content but assignments were challenging.',
      rating: 4,
      date: '2024-01-14'
    }
  ]);

  const addFeedback = (newFeedback: Omit<Feedback, 'id' | 'date'>) => {
    const feedback: Feedback = {
      id: feedbacks.length + 1,
      ...newFeedback,
      date: new Date().toISOString().split('T')[0]
    };
    setFeedbacks([feedback, ...feedbacks]);
  };

  const deleteFeedback = (id: number) => {
    setFeedbacks(feedbacks.filter(feedback => feedback.id !== id));
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Student Feedback System</h1>
        <nav className="nav-tabs">
          <button 
            className={activeTab === 'form' ? 'active' : ''} 
            onClick={() => setActiveTab('form')}
          >
            Submit Feedback
          </button>
          <button 
            className={activeTab === 'list' ? 'active' : ''} 
            onClick={() => setActiveTab('list')}
          >
            View Feedback
          </button>
          <button 
            className={activeTab === 'dashboard' ? 'active' : ''} 
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'form' && (
          <FeedbackForm onSubmit={addFeedback} />
        )}
        {activeTab === 'list' && (
          <FeedbackList feedbacks={feedbacks} onDelete={deleteFeedback} />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard feedbacks={feedbacks} />
        )}
      </main>
    </div>
  );
}

export default App;