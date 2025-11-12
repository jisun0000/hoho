import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Screen1 from './pages/Screen1';
import Screen2 from './pages/Screen2';
import Screen3 from './pages/Screen3';
import Screen4 from './pages/Screen4';
import Screen5 from './pages/Screen5';

function App() {
  return (
    <Router>
      <div className="bg-background-dark text-white p-4">
        <h1 className="text-2xl font-bold mb-4">Navigation</h1>
        <nav>
          <ul className="flex flex-col gap-2">
            <li><Link to="/screen1" className="text-primary hover:underline">Screen 1 - Video Main</Link></li>
            <li><Link to="/screen2" className="text-primary hover:underline">Screen 2 - Video Playback</Link></li>
            <li><Link to="/screen3" className="text-primary hover:underline">Screen 3 - Corporate Blog</Link></li>
            <li><Link to="/screen4" className="text-primary hover:underline">Screen 4 - Article Detail</Link></li>
            <li><Link to="/screen5" className="text-primary hover:underline">Screen 5 - Articles Page</Link></li>
          </ul>
        </nav>
      </div>
      <Routes>
        <Route path="/screen1" element={<Screen1 />} />
        <Route path="/screen2" element={<Screen2 />} />
        <Route path="/screen3" element={<Screen3 />} />
        <Route path="/screen4" element={<Screen4 />} />
        <Route path="/screen5" element={<Screen5 />} />
      </Routes>
    </Router>
  );
}

export default App;
