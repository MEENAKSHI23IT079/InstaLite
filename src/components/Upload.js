// src/components/Upload.js
import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

function Upload() {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState('');
  const [preview, setPreview] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result); // base64 string
      setPreview(reader.result);
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!image || !caption) {
      alert('Please select an image and enter a caption');
      return;
    }

    try {
      await addDoc(collection(db, 'posts'), {
        caption,
        image,
        timestamp: serverTimestamp()
      });
      alert('Post uploaded!');
      setCaption('');
      setImage('');
      setPreview('');
    } catch (error) {
      console.error("Error uploading post: ", error);
    }
  };

  return (
    <div className="upload-box">
      <h2>Create Post</h2>
      <input
        type="text"
        placeholder="Enter caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {preview && <img src={preview} alt="preview" width="200px" />}
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default Upload;
