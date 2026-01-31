import React, { useState } from 'react';
import { postsAPI } from '../api';
import '../styles/Post.css';

function Post({ post, onLike, onComment, onDelete, onEdit }) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(post.text || '');
  const [editImage, setEditImage] = useState(post.image || '');
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLike = () => {
    onLike(post._id);
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setLoading(true);
    try {
      const response = await postsAPI.addComment(post._id, commentText, token);
      onComment(post._id, response.data);
      setCommentText('');
    } catch (err) {
      console.error('Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    if (!editText.trim() && !editImage.trim()) {
      alert('Post must contain text or image');
      return;
    }

    setLoading(true);
    try {
      const response = await postsAPI.editPost(post._id, editText, editImage, token);
      onEdit(post._id, response.data);
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to edit post');
      alert('Failed to edit post');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this post?')) {
      try {
        await postsAPI.deletePost(post._id, token);
        onDelete(post._id);
      } catch (err) {
        console.error('Failed to delete post');
      }
    }
  };

  const isOwner = user?.id === post.userId;
  const isLiked = post.likes.includes(user?.id);

  if (isEditing && isOwner) {
    return (
      <div className="post">
        <div className="post-header">
          <img src="https://via.placeholder.com/40" alt="avatar" className="avatar" />
          <div className="post-info">
            <span className="username">{post.username}</span>
            <span className="date">Editing...</span>
          </div>
        </div>

        <div className="post-content">
          <form onSubmit={handleEdit} className="edit-form">
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              placeholder="What's on your mind?"
              className="edit-textarea"
            />
            <input
              type="text"
              value={editImage}
              onChange={(e) => setEditImage(e.target.value)}
              placeholder="Image URL (optional)"
              className="edit-input"
            />
            <div className="edit-actions">
              <button type="button" className="cancel-btn" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
              <button type="submit" className="save-btn" disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="post">
      <div className="post-header">
        <img src="https://via.placeholder.com/40" alt="avatar" className="avatar" />
        <div className="post-info">
          <span className="username">{post.username}</span>
          <span className="date">
            {new Date(post.createdAt).toLocaleDateString()}
          </span>
        </div>
        {isOwner && (
          <div className="post-actions-menu">
            <button className="edit-btn" onClick={() => setIsEditing(true)} title="Edit">
              ✏️
            </button>
            <button className="delete-btn" onClick={handleDelete} title="Delete">
              ×
            </button>
          </div>
        )}
      </div>

      <div className="post-content">
        {post.text && <p>{post.text}</p>}
        {post.image && <img src={post.image} alt="post" className="post-image" />}
      </div>

      <div className="post-stats">
        <span>{post.likes.length} likes</span>
        <span>{post.comments.length} comments</span>
      </div>

      <div className="post-actions">
        <button
          className={`action-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          ❤️ Like
        </button>
        <button
          className="action-btn"
          onClick={() => setShowComments(!showComments)}
        >
          💬 Comment
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <div className="comments-list">
            {post.comments.map((comment, idx) => (
              <div key={idx} className="comment">
                <strong>{comment.username}</strong>
                <p>{comment.text}</p>
              </div>
            ))}
          </div>
          <form onSubmit={handleAddComment} className="comment-form">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="comment-input"
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Posting...' : 'Post'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Post;
