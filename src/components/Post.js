// src/components/Post.js
import React from "react";
import "./Post.css";

function Post({ username, caption, imageUrl }) {
  return (
    <div className="post">
      <div className="post__header">
        <img
          className="post__avatar"
          alt={username}
          src={`https://i.pravatar.cc/150?u=${username}`}
        />
        <h4>{username}</h4>
      </div>
      <img className="post__image" src={imageUrl} alt="Post" />
      <div className="post__text">
        <strong>{username}</strong> {caption}
      </div>
    </div>
  );
}

export default Post;
