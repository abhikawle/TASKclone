import React, { useState } from 'react';
import { postsAPI } from '../api';
import '../styles/CreatePost.css';

function CreatePost({ onPostCreated }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text && !image) {
      setError('Post must contain text or image');
      return;
    }

    setLoading(true);
    setError('');
    try {
      console.log('Submitting post with:', { text, image: image || null, token: token ? 'exists' : 'missing' });
      // Only send image if it has a value
      const response = await postsAPI.createPost(text, image || '', token);
      console.log('Post created:', response.data);
      onPostCreated(response.data);
      setText('');
      setImage('');
      setError('');
    } catch (err) {
      console.error('Post creation error:', err);
      const errorMsg = err.response?.data?.error || err.message || 'Failed to create post';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post">
      <div className="post-header">
        <img src="https://via.placeholder.com/40" alt="avatar" className="avatar" />
        <span className="username">{user?.username}</span>
      </div>
      <form onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind?"
          className="post-textarea"
        />
        <input
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Image URL (optional)"
          className="post-input"
        />
        {error && <div className="error">{error}</div>}
        <button type="submit" disabled={loading}>
          {loading ? 'Posting...' : 'Post'}
        </button>
      </form>
    </div>
  );
}

export default CreatePost;
