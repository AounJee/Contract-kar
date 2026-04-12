import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Browse from './pages/Browse';
import JobListing from './pages/JobListing';
import WorkerProfile from './pages/WorkerProfile';
import PostJob from './pages/PostJob';
import Auth from './pages/Auth';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="browse" element={<Browse />} />
          <Route path="job/:id" element={<JobListing />} />
          <Route path="worker/:id" element={<WorkerProfile />} />
          <Route path="post-job" element={<PostJob />} />
          <Route path="settings" element={<Settings />} />
          <Route path="auth" element={<Auth />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
