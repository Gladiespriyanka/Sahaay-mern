// frontend/src/Memories.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Memories() {
  const [memories, setMemories] = useState([]);
  const [familyMemories, setFamilyMemories] = useState([]);

  const uid = 'test_user_123';

  useEffect(() => {
    // Fetch all memories
    axios
      .get(`/api/memories/get-memories/${uid}`)
      .then(response => {
        setMemories(response.data);
      })
      .catch(error => {
        console.error('Error fetching memories:', error);
      });

    // Fetch family memories
    axios
      .get(`/api/memories/get-memories-by-topic/${uid}/family`)
      .then(response => {
        setFamilyMemories(response.data);
      })
      .catch(error => {
        console.error('Error fetching family memories:', error);
      });
  }, [uid]);

  return (
    <div>
      <h2>📚 All Memories:</h2>
      {memories.map((memory, index) => (
        <div key={index}>
          <h3>📖 MEMORY</h3>
          <p>🏷 Topic: {memory.topic}</p>
          <p>📝 Text: {memory.text}</p>
          <p>🗂 Summary: {memory.summary}</p>
          <p>🏷 Tags: {memory.tags.join(', ')}</p>
          <p>
            📅 Date: {memory.date} at {memory.time}
          </p>
          <hr />
        </div>
      ))}

      <h2>👨‍👩‍👧‍👦 Family Memories:</h2>
      {familyMemories.map((memory, index) => (
        <div key={index}>
          <h3>📖 MEMORY</h3>
          <p>🏷 Topic: {memory.topic}</p>
          <p>📝 Text: {memory.text}</p>
          <p>🗂 Summary: {memory.summary}</p>
          <p>🏷 Tags: {memory.tags.join(', ')}</p>
          <p>
            📅 Date: {memory.date} at {memory.time}
          </p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Memories;
