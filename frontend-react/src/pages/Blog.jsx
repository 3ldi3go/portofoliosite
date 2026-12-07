import { useEffect, useState, useMemo } from 'react';
import Header from '../components/Header.jsx';
import NavBar from '../components/NavBar.jsx';
import BlogPost from '../components/BlogPost.jsx';
import FormModal from '../components/FormModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { 
  getAllePosts,
  maakPost,  
  wijzigPost,
  verwijderPost
} from '../services/postsApi.js';
import '../css/blog.css';

const POST_VELDEN = [
  { name: 'title', label: 'Titel', type: 'text', required: true },
  { name: 'description', label: 'Beschrijving', type: 'textarea', required: true },
  { name: 'date', label: 'Datum', type: 'date', required: true },
];

export default function Blog() {
  const { kanBewerken } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  //modal is of null of create, edit of delete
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

    const shown = useMemo(
  () => [...posts].sort((a, b) => a.title.localeCompare(b.title)),
  [posts]
  );

  async function handleSubmit(values) {
    if (modal.mode === 'create') await maakPost(values);
    else if (modal.mode === 'edit') await wijzigPost(modal.post.id, values);
    else await verwijderPost(modal.post.id);

    await setReload((r) => r + 1); // trigger a re-render and a new fetch
  }

  const modalTitel = { create: 'Nieuwe blogpost', edit: 'Bewerk blogpost', delete: 'Verwijder blogpost' };

  return (
    <div className="page-blog">
      <Header title="Welkom op de eigen Blog" />
      <NavBar />

      <main>
        {kanBewerken && (
          <button id="aanpassen" type="button" onClick={() => setModal({ mode: 'create' })}>
            Nieuwe blogpost
          </button>
        )}
        
        {loading && <p>Blogposts worden ingeladen...</p>}
        {loadError && <p role="alert">Posts laden is mislukt</p>}

        <ul id="blogPosts">
          {!loading && !loadError && shown.length === 0 && (
            <li>Er zijn geen posts ingeladen</li>)}
          {shown.map((p) => (
          <BlogPost 
            key={p.id} 
            post={p}
            onEdit={kanBewerken ? (post) => setModal({mode: 'edit', post}) : undefined}
            onDelete={kanBewerken ? (post) => setModal({mode: 'delete', post}) : undefined}
             />
            ))}
           
        </ul>
      </main>

      {modal && (
        <FormModal
        mode={modal.mode}
        title={modalTitel[modal.mode]}
        fields={POST_VELDEN}
        initial={modal.post}
        onSubmit={handleSubmit}
        onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
