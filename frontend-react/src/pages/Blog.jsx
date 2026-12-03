import { useEffect, useState, useMemo } from 'react';
import Header from '../components/Header.jsx';
import NavBar from '../components/NavBar.jsx';
import BlogPost from '../components/BlogPost.jsx';
import { getAllePosts } from '../services/postsApi.js';
import '../css/blog.css';

export default function Blog() {

    const [posts, setPosts] = useState([]);
    useEffect(() => {
      getAllePosts().then((data) => setPosts(data));
    }, []); 

    const shown = useMemo(
  () => [...posts].sort((a, b) => a.title.localeCompare(b.title)),
  [posts]
);

  return (
    <div className="page-blog">
      <Header title="Welkom op mijn eigen Blog" />
      <NavBar />

      <main>
        <ul id="blogPosts">
          {shown.length > 0 ? (
            shown.map((p) => <BlogPost key={p.id} post={p} />)
          ) : (
            <li>Er zijn geen blogposts ingeladen.</li>
          )}
        </ul>
      </main>
    </div>
  );
}
