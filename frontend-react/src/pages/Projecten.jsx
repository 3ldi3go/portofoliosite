import { useEffect, useMemo, useState } from 'react';
import Header from '../components/Header.jsx';
import NavBar from '../components/NavBar.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { getAlleProjecten } from '../services/projectApi.js';
import '../css/projecten.css';

export default function Projecten() {
  const [sorted, setSorted] = useState(false);

  const [projects, setProjects] = useState([]);
  useEffect(() => {
    getAlleProjecten().then((data) => setProjects(data));
  }, []);

  const shown = useMemo(() => {
    return sorted
      ? [...projects].sort((a, b) => a.title.localeCompare(b.title))
      : projects;
  }, [projects, sorted]);

  return (
    <div className="page-projecten">
      <Header title="Projecten" />
      <NavBar />

      <main>
        <h2>Een lijst van alle projecten waar ik aan gewerkt heb:</h2>
        <button id="alfabet" type="button" onClick={() => setSorted((s) => !s)}>
          {sorted ? 'Originele volgorde' : 'Op alfabetische volgorde'}
        </button>
        <ul id="projecten">
          {}
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </ul>
      </main>
    </div>
  );
}