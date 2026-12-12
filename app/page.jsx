"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export default function Home() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [entries, setEntries] = useState([]);
  const [passage, setPassage] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("bible-study-entries");
    if (saved) setEntries(JSON.parse(saved));
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => listener.subscription.unsubscribe();
  }, []);

  function saveEntries(next) {
    setEntries(next);
    localStorage.setItem("bible-study-entries", JSON.stringify(next));
  }

  async function signIn(event) {
    event.preventDefault();
    if (!supabase) return setAuthMessage("Sign-in is not configured. Check the Supabase environment variables in Vercel.");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setAuthMessage(error ? error.message : "Signed in successfully.");
  }

  async function signUp() {
    if (!supabase) return setAuthMessage("Sign-in is not configured. Check the Supabase environment variables in Vercel.");
    const { error } = await supabase.auth.signUp({ email, password });
    setAuthMessage(error ? error.message : "Account created. Check your email if confirmation is required.");
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setSession(null);
  }

  function addEntry(event) {
    event.preventDefault();
    if (!passage.trim()) return;
    saveEntries([{ id: Date.now(), passage: passage.trim(), date, notes: notes.trim() }, ...entries]);
    setPassage("");
    setNotes("");
  }

  function deleteEntry(id) {
    saveEntries(entries.filter((entry) => entry.id !== id));
  }

  return (
    <main className="page">
      <header className="top">
        <div className="mark">✦</div>
        <p className="eyebrow">YOUR PERSONAL STUDY SPACE</p>
        <h1>My Bible Journey</h1>
        <p className="intro">Make time for the Word. Keep track of what you learn.</p>
      </header>

      <section className="panel auth">
        <div className="section-head">
          <div><p className="eyebrow">YOUR ACCOUNT</p><h2>{session ? "Welcome back" : "Sign in or create an account"}</h2></div>
          {session && <button className="quiet" onClick={signOut}>Sign out</button>}
        </div>
        {session ? <p className="muted">Signed in as {session.user.email}</p> : (
          <form onSubmit={signIn} className="auth-form">
            <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required minLength={6} /></label>
            <div className="actions"><button type="submit">Sign in</button><button type="button" className="secondary" onClick={signUp}>Create account</button></div>
            {authMessage && <p className="notice">{authMessage}</p>}
          </form>
        )}
      </section>

      <section className="panel">
        <p className="eyebrow">STUDY JOURNAL</p>
        <h2>Add a study session</h2>
        <form onSubmit={addEntry} className="study-form">
          <label>Bible passage<input value={passage} onChange={(e) => setPassage(e.target.value)} placeholder="e.g. Psalm 23:1-6" required /></label>
          <label>Study date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
          <label>What did you learn?<textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Write your thoughts, lessons, and points to remember..." rows={4} /></label>
          <button type="submit">Save study session</button>
        </form>
      </section>

      <section className="journal">
        <div className="section-head"><div><p className="eyebrow">YOUR RECORD</p><h2>Study history</h2></div><span className="count">{entries.length} {entries.length === 1 ? "session" : "sessions"}</span></div>
        {entries.length === 0 ? <div className="empty"><span>📖</span><h3>Your journey starts here</h3><p>Your saved study sessions will appear here.</p></div> : (
          <div className="entries">{entries.map((entry) => <article className="entry" key={entry.id}><div className="entry-top"><div><p className="entry-date">{entry.date}</p><h3>{entry.passage}</h3></div><button className="delete" onClick={() => deleteEntry(entry.id)} aria-label="Delete entry">Delete</button></div>{entry.notes && <p className="entry-notes">{entry.notes}</p>}</article>)}</div>
        )}
      </section>
      <footer>One day at a time. One lesson at a time. <span>✦</span></footer>
    </main>
  );
}