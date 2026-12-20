import { useEffect, useState } from 'react';
import { getPosts, type Post } from "./wp";
import { clean, htmlToText } from "./html";
import './App.css'

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selected, setSelected] = useState<Post | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPosts().then(setPosts).catch((e: Error) => setError(e.message)); 
  }, []);
  if (error) return <p>Error: {error}</p>;
  if (selected) {
    return (
      <article>
        <button onClick={() => setSelected(null)}> Back</button>
        <h1 dangerouslySetInnerHTML={{ __html: clean(selected.title) }} />
        <div dangerouslySetInnerHTML={{ __html: clean(selected.content) }} />
      </article>
    )
  }
    return (
      <main>
        <h1> Leslie Hurtado Blog</h1>
        {posts.map((p) => (
          <section key={p.ID}>
            <h2 style={{ cursor: "pointer" }}
            onClick={() => setSelected(p)}
            dangerouslySetInnerHTML={{ __html: clean(p.title) }} />
          <div dangerouslySetInnerHTML={{ __html: clean(p.excerpt) }} />
          </section>
        ))}
      </main>
    );
  }

export default App
