import React, { useState, useEffect } from 'react';
import { postsAPI } from '../api';
import Post from './Post';
import CreatePost from './CreatePost';
import '../styles/Feed.css';

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await postsAPI.getPosts();
      setPosts(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError(err.response?.data?.error || 'Failed to load posts. Make sure backend is running on port 5001');
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleLike = async (postId) => {
    try {
      const response = await postsAPI.likePost(postId, token);
      setPosts(posts.map(p => p._id === postId ? response.data : p));
    } catch (err) {
      console.error('Failed to like post');
    }
  };

  const handleComment = (postId, updatedPost) => {
    setPosts(posts.map(p => p._id === postId ? updatedPost : p));
  };

  const handleEdit = (postId, updatedPost) => {
    setPosts(posts.map(p => p._id === postId ? updatedPost : p));
  };

  const handleDelete = (postId) => {
    setPosts(posts.filter(p => p._id !== postId));
  };

  if (loading) return <div className="feed-container">Loading...</div>;

  return (
    <div className="feed-container">
      <div className="feed-header">
        <h1>Social Feed</h1>
      </div>
      
      <CreatePost onPostCreated={handlePostCreated} />

      {error && <div className="error">{error}</div>}

      <div className="posts-list">
        {posts.map(post => (
          <Post
            key={post._id}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default Feed;
