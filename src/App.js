import { useEffect, useState } from 'react';
import Main from './navigation/Main';
import Landing from './pages/Landing';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);


  return (
   <div>
      {loading ?
        <Landing />
        : <Main />
      }
    </div>
  );
}

export default App;
