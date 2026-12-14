import { useEffect, useMemo, useState } from 'react';
import Header from '../components/Header.jsx';
import NavBar from '../components/NavBar.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import FormModal from '../components/FormModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  getAlleProjecten,
  maakProject,
  wijzigProject,
  verwijderProject,
} from '../services/projectApi.js';
import '../css/projecten.css';

const PROJECT_VELDEN = [
  { name: 'title', label: 'Titel', type: 'text', required: true },
  { name: 'description', label: 'Beschrijving', type: 'textarea', required: true },
  { name: 'image', label: 'Afbeelding', type: 'text' },
  { name: 'link', label: 'Link', type: 'url' },
  { name: 'date', label: 'Datum', type: 'date', required: true },
];

export default function Projecten() {
  const { kanBewerken } = useAuth();
  const [sorted, setSorted] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  // modal is null (gesloten) of { mode: 'create' | 'edit' | 'delete', project }
  const [modal, setModal] = useState(null);

  //poging voor een betere useeffect
  const [reload, setReload] = useState(0);

  useEffect(() => {

    async function laad() {
    try {
      setLoadError('');
      setProjects(await getAlleProjecten());
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
    }

    laad();
    return () => {reload && setReload(0)}; // cleanup function to reset reload state when component unmounts
  }, [reload]); // reload is een dependency, zodat we de lijst opnieuw kunnen laden na een wijziging

  const shown = useMemo(() => {
    return sorted
      ? [...projects].sort((a, b) => a.title.localeCompare(b.title))
      : projects;
  }, [projects, sorted]);

  async function handleSubmit(values) {
    if (modal.mode === 'create') await maakProject(values);
    else if (modal.mode === 'edit') await wijzigProject(modal.project.id, values);
    else await verwijderProject(modal.project.id);

    await setReload((r) => r + 1); // trigger a re-render and a new fetch
  }

  const modalTitel = {
    create: 'Project toevoegen',
    edit: 'Project bewerken',
    delete: 'Project verwijderen',
  };

  return (
    <div className="page-projecten">
      <Header title="Projecten" />
      <NavBar />

      <main>
        <h2>Een lijst van alle projecten waar ik aan gewerkt heb:</h2>

        <button id="alfabet" type="button" onClick={() => setSorted((s) => !s)}>
          {sorted ? 'Originele volgorde' : 'Op alfabetische volgorde'}
        </button>
        {kanBewerken && (
          <button id="aanpassen" type="button" onClick={() => setModal({ mode: 'create' })}>
            Project toevoegen
          </button>
        )}

        {loading && <p>Projecten laden...</p>}
        {loadError && <p role="alert">Projecten laden is mislukt: {loadError}</p>}

        <ul id="projecten">
          {!loading && !loadError && shown.length === 0 && (
            <li>Er zijn geen projecten ingeladen.</li>
          )}
          {shown.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onEdit={kanBewerken ? (project) => setModal({ mode: 'edit', project }) : undefined}
              onDelete={kanBewerken ? (project) => setModal({ mode: 'delete', project }) : undefined}
            />
          ))}
        </ul>
      </main>

      {modal && (
        <FormModal
          mode={modal.mode}
          title={modalTitel[modal.mode]}
          fields={PROJECT_VELDEN}
          initial={modal.project}
          onSubmit={handleSubmit}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}