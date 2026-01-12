import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectEditor } from './pages/ProjectEditor';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProjectsPage />} />
        <Route path="/project/:projectId" element={<ProjectEditor />} />
      </Routes>
    </BrowserRouter>
  );
}