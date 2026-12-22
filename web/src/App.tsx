import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';

type LearningPath = {
  id: string | number
  title: string
  description: string | null
  level: string | number | null
}

function App() {
  const [paths, setPaths] = useState<LearningPath[]>([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchLearningPaths() {
      const { data, error } = await supabase
        .from('learning_paths')
        .select('*')
        .order('display_order');

      if (error) {
        setError(error.message);
      } else {
        setPaths(data || []);
      }

      setLoading(false);
    }

    fetchLearningPaths();
  }, []);

  return (
    <div style={{ padding: '40px' }}>
      <h1>🌱 Welcome to Rooted</h1>
      <p>Grow in faith, one day at a time.</p>

      <h2>Learning Paths</h2>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {paths.map((path) => (
        <div key={path.id}>
          <h3>{path.title}</h3>
          <p>{path.description}</p>
          <p>Level: {path.level}</p>
        </div>
      ))}
    </div>
  );
  
}

export default App
