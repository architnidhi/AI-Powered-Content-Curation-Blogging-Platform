import { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [draft, setDraft] = useState({ title:'', body:'', tags:''});
  const [ideas, setIdeas] = useState([]);

  useEffect(() => { fetchPosts() }, []);

  async function fetchPosts(){
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/api/posts`);
      setPosts(res.data);
    } finally { setLoading(false) }
  }

  async function login(){
    if (!username) return alert('enter username (append -writer for writer role)');
    const res = await axios.post(`${API_BASE}/api/auth/login`, { username });
    setUser(res.data.user);
  }

  async function publish(){
    if (!user || user.role !== 'writer') return alert('you must be a writer to publish');
    const res = await axios.post(`${API_BASE}/api/posts`, {
      title: draft.title,
      body: draft.body,
      author: user.name,
      tags: draft.tags.split(',').map(s=>s.trim()).filter(Boolean)
    });
    setDraft({ title:'', body:'', tags:''});
    fetchPosts();
  }

  async function getAiIdeas(){
    const res = await axios.post(`${API_BASE}/api/ai/generate`, { prompt: draft.title || 'Blog ideas', maxIdeas: 5 });
    setIdeas(res.data.ideas || []);
  }

  return (
    <div style={{ fontFamily:'Inter, system-ui, sans-serif', padding:20, maxWidth:1000, margin:'0 auto' }}>
      <header style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h1>AI Blogging — Demo</h1>
        <div>
          {user ? <div>Signed in: {user.name} ({user.role})</div> :
            <div style={{ display:'flex', gap:8 }}>
              <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
              <button onClick={login}>Sign in</button>
            </div>
          }
        </div>
      </header>

      <main style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:20, marginTop:20 }}>
        <section>
          <div style={{ marginBottom:12 }}>
            <input placeholder="Search by title, tag, or author" />
          </div>

          <h2>For You</h2>
          {loading && <div>Loading...</div>}
          {!loading && posts.map(p=>(
            <article key={p.id} style={{ padding:12, border:'1px solid #eee', marginBottom:8 }}>
              <h3>{p.title}</h3>
              <div style={{ fontSize:12, color:'#666' }}>by {p.author} • {p.likes} likes</div>
            </article>
          ))}

          {user && user.role === 'writer' && (
            <div style={{ marginTop:20, padding:12, border:'1px solid #ddd' }}>
              <h3>Write a post</h3>
              <input placeholder="Title" value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})} style={{ width:'100%', marginBottom:8 }} />
              <textarea placeholder="Body" value={draft.body} onChange={e=>setDraft({...draft,body:e.target.value})} style={{ width:'100%', height:120 }} />
              <input placeholder="tags comma separated" value={draft.tags} onChange={e=>setDraft({...draft,tags:e.target.value})} style={{ width:'100%', marginTop:8 }} />
              <div style={{ marginTop:8 }}>
                <button onClick={publish}>Publish</button>
                <button onClick={getAiIdeas} style={{ marginLeft:8 }}>Get AI ideas</button>
              </div>
              {ideas.length > 0 && <ul>{ideas.map((it,idx)=><li key={idx}>{it}</li>)}</ul>}
            </div>
          )}
        </section>

        <aside>
          <div style={{ padding:12, border:'1px solid #eee' }}>
            <h4>Trending</h4>
            <ol>
              {posts.slice(0,5).map(p=> <li key={p.id}>{p.title}</li>)}
            </ol>
          </div>

          <div style={{ padding:12, border:'1px solid #eee', marginTop:12 }}>
            <h4>Profile</h4>
            {user ? <div>{user.name} • {user.role}</div> : <div>Not signed in</div>}
          </div>
        </aside>
      </main>
    </div>
  )
}
