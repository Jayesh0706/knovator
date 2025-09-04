import React, { useEffect, useState } from 'react';
export default function App() {
  const [msg, setMsg] = useState('Loading...');
  useEffect(() => {
    fetch('/api/message')
      .then(r => r.json()).then(d => setMsg(d.message))
      .catch(() => setMsg('Failed to reach backend'));
  }, []);
  return (
    <main style={{fontFamily:'system-ui', padding: 24}}>
      <h1>React Frontend</h1>
      <p>From backend: <b>{msg}</b></p>
    </main>
  );
}
