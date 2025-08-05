// src/pages/Feed.js
import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import './Feed.css';

const dummyPosts = [
  {
    id: 'dummy1',
    username: 'Meiyammai',
    avatar: 'https://i.pravatar.cc/150?img=2',
    image: '/Tech.jpg',
    caption: 'Exploring new tech!',
  },
  {
    id: 'dummy2',
    username: 'Mathi',
    avatar: 'https://i.pravatar.cc/150?img=10',
    image: '/Nature.jpg',
    caption: 'Nature refreshes the soul!',
  },
];

const Feed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const firebasePosts = snapshot.docs.map(doc => ({
        id: doc.id,
        username: 'Meena', // or retrieve from auth if available
        avatar: 'https://i.pravatar.cc/150?img=5',
        ...doc.data()
      }));
      setPosts([...firebasePosts, ...dummyPosts]); // Combine Firebase and dummy posts
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="feed-wrapper">
      <h2 className="feed-title">Latest Posts</h2>
      <div className="post-grid">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <img className="avatar" src={post.avatar} alt="profile" />
              <span className="username">{post.username}</span>
            </div>
            <img className="post-image" src={post.image} alt="post" />
            <div className="post-caption">{post.caption}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;
