"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const BIBLE_BOOKS = [["Genesis","genesis",50],["Exodus","exodus",40],["Leviticus","leviticus",27],["Numbers","numbers",36],["Deuteronomy","deuteronomy",34],["Joshua","joshua",24],["Judges","judges",21],["Ruth","ruth",4],["1 Samuel","1-samuel",31],["2 Samuel","2-samuel",24],["1 Kings","1-kings",22],["2 Kings","2-kings",25],["1 Chronicles","1-chronicles",29],["2 Chronicles","2-chronicles",36],["Ezra","ezra",10],["Nehemiah","nehemiah",13],["Esther","esther",10],["Job","job",42],["Psalms","psalms",150],["Proverbs","proverbs",31],["Ecclesiastes","ecclesiastes",12],["Song of Solomon","song-of-solomon",8],["Isaiah","isaiah",66],["Jeremiah","jeremiah",52],["Lamentations","lamentations",5],["Ezekiel","ezekiel",48],["Daniel","daniel",12],["Hosea","hosea",14],["Joel","joel",3],["Amos","amos",9],["Obadiah","obadiah",1],["Jonah","jonah",4],["Micah","micah",7],["Nahum","nahum",3],["Habakkuk","habakkuk",3],["Zephaniah","zephaniah",3],["Haggai","haggai",2],["Zechariah","zechariah",14],["Malachi","malachi",4],["Matthew","matthew",28],["Mark","mark",16],["Luke","luke",24],["John","john",21],["Acts","acts",28],["Romans","romans",16],["1 Corinthians","1-corinthians",16],["2 Corinthians","2-corinthians",13],["Galatians","galatians",6],["Ephesians","ephesians",6],["Philippians","philippians",4],["Colossians","colossians",4],["1 Thessalonians","1-thessalonians",5],["2 Thessalonians","2-thessalonians",3],["1 Timothy","1-timothy",6],["2 Timothy","2-timothy",4],["Titus","titus",3],["Philemon","philemon",1],["Hebrews","hebrews",13],["James","james",5],["1 Peter","1-peter",5],["2 Peter","2-peter",3],["1 John","1-john",5],["2 John","2-john",1],["3 John","3-john",1],["Jude","jude",1],["Revelation","revelation",22]];

const DAILY_SCRIPTURES = [
  {ref:"Psalm 23:1",book:"Psalms",chapter:23,thought:"Jehovah cares for and guides those who trust in him."},
  {ref:"Proverbs 3:5, 6",book:"Proverbs",chapter:3,thought:"Trust Jehovah and look to him for direction in every part of life."},
  {ref:"Isaiah 41:10",book:"Isaiah",chapter:41,thought:"Jehovah offers strength and support when we feel afraid."},
  {ref:"Matthew 6:33",book:"Matthew",chapter:6,thought:"Keep spiritual things first while trusting Jehovah to care for your needs."},
  {ref:"Philippians 4:6, 7",book:"Philippians",chapter:4,thought:"Prayer can help us find peace when we are anxious."},
  {ref:"Romans 12:12",book:"Romans",chapter:12,thought:"Stay hopeful, endure difficulties, and keep praying."},
  {ref:"Psalm 37:5",book:"Psalms",chapter:37,thought:"Commit your way to Jehovah and rely on him."}
];
const STARTER_PLAN = [
  {day:1,book:"Genesis",chapter:1,focus:"Jehovah is the Creator"},
  {day:2,book:"Psalm",chapter:19,focus:"Appreciating Jehovah's works"},
  {day:3,book:"Proverbs",chapter:3,focus:"Trusting Jehovah"},
  {day:4,book:"Matthew",chapter:5,focus:"Jesus' Sermon on the Mount"},
  {day:5,book:"Matthew",chapter:6,focus:"Putting spiritual things first"},
  {day:6,book:"Luke",chapter:15,focus:"Jehovah's mercy"},
  {day:7,book:"John",chapter:17,focus:"Getting to know Jehovah"}
];

export default function Home() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [entries, setEntries] = useState([]);
  const [passage, setPassage] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState("");
  const [loadingEntries, setLoadingEntries] = useState(false);
  const [saving, setSaving] = useState(false);
  const [cloudReady, setCloudReady] = useState(false);
  const [selectedBook, setSelectedBook] = useState("Genesis");
  const [selectedChapter, setSelectedChapter] = useState("1");
  const [readChapters, setReadChapters] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [bookmarkNote, setBookmarkNote] = useState("");
  const [meetingDate, setMeetingDate] = useState(new Date().toISOString().slice(0, 10));
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingScripture, setMeetingScripture] = useState("");
  const [meetingNotes, setMeetingNotes] = useState("");
  const [meetingRecords, setMeetingRecords] = useState([]);
  const [dailyReflection, setDailyReflection] = useState("");
  const [journalQuestion, setJournalQuestion] = useState("");
  const [journalApplication, setJournalApplication] = useState("");




  useEffect(() => {
    const savedBookmarks = localStorage.getItem("bible-bookmarks");
    const savedMeetings = localStorage.getItem("bible-meeting-prep");
    if (savedBookmarks) { try { setBookmarks(JSON.parse(savedBookmarks)); } catch { localStorage.removeItem("bible-bookmarks"); } }
    if (savedMeetings) { try { setMeetingRecords(JSON.parse(savedMeetings)); } catch { localStorage.removeItem("bible-meeting-prep"); } }
    const savedRead = localStorage.getItem("bible-read-chapters");
    if (savedRead) { try { setReadChapters(JSON.parse(savedRead)); } catch { localStorage.removeItem("bible-read-chapters"); } }
    const saved = localStorage.getItem("bible-study-entries");
    if (saved) {
      try { setEntries(JSON.parse(saved)); } catch { localStorage.removeItem("bible-study-entries"); }
    }
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session || !supabase) {
      setCloudReady(false);
      setLoadingEntries(false);
      return;
    }
    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    async function loadCloudEntries() {
      setLoadingEntries(true);
      setCloudReady(false);
      setAuthMessage("");
      try {
        const { data, error } = await supabase.from("study_entries")
          .select("id, passage, study_date, notes, created_at")
          .order("study_date", { ascending: false })
          .abortSignal(controller.signal);
        if (!active) return;
        if (error) throw error;

        const cloudEntries = (data || []).map(row => ({
          id: row.id, passage: row.passage, date: row.study_date, notes: row.notes || ""
        }));
        const local = JSON.parse(localStorage.getItem("bible-study-entries") || "[]");
        const cloudIds = new Set(cloudEntries.map(entry => entry.id));
        const pendingLocal = local.filter(entry => !cloudIds.has(entry.id)).map(entry => ({
          ...entry, id: crypto.randomUUID()
        }));
        if (pendingLocal.length) {
          const { error: uploadError } = await supabase.from("study_entries").insert(
            pendingLocal.map(entry => ({
              id: entry.id, user_id: session.user.id, passage: entry.passage,
              study_date: entry.date, notes: entry.notes || ""
            }))
          ).abortSignal(controller.signal);
          if (uploadError) throw uploadError;
          cloudEntries.push(...pendingLocal);
        }
        let extraDataMessage = "";
        const { data: journeyData, error: journeyError } = await supabase
          .from("user_study_data")
          .select("bookmarks, read_chapters, meeting_records")
          .eq("user_id", session.user.id)
          .maybeSingle();
        if (journeyError) {
          extraDataMessage = " Study tools are still saved on this device. Run the latest database setup in Supabase to enable cloud backup.";
        } else if (journeyData) {
          setBookmarks(Array.isArray(journeyData.bookmarks) ? journeyData.bookmarks : []);
          setReadChapters(Array.isArray(journeyData.read_chapters) ? journeyData.read_chapters : []);
          setMeetingRecords(Array.isArray(journeyData.meeting_records) ? journeyData.meeting_records : []);
          localStorage.setItem("bible-bookmarks", JSON.stringify(journeyData.bookmarks || []));
          localStorage.setItem("bible-read-chapters", JSON.stringify(journeyData.read_chapters || []));
          localStorage.setItem("bible-meeting-prep", JSON.stringify(journeyData.meeting_records || []));
        }

        if (active) {
          cloudEntries.sort((a, b) => b.date.localeCompare(a.date));
          setEntries(cloudEntries);
          localStorage.setItem("bible-study-entries", JSON.stringify(cloudEntries));
          setCloudReady(true);
          setAuthMessage("Your study history is synced with the cloud." + extraDataMessage);
        }
      } catch (error) {
        if (active) {
          const timedOut = error?.name === "AbortError";
          setAuthMessage(timedOut
            ? "Cloud sync is taking too long. Check your internet connection and try refreshing."
            : "Cloud sync could not finish: " + (error?.message || "Please refresh and try again."));
        }
      } finally {
        clearTimeout(timeout);
        if (active) setLoadingEntries(false);
      }
    }
    loadCloudEntries();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [session]);

  useEffect(() => {
    if (!session || !supabase || !cloudReady) return;
    localStorage.setItem("bible-bookmarks", JSON.stringify(bookmarks));
    localStorage.setItem("bible-read-chapters", JSON.stringify(readChapters));
    localStorage.setItem("bible-meeting-prep", JSON.stringify(meetingRecords));
    const saveJourneyData = async () => {
      const { error } = await supabase.from("user_study_data").upsert({
        user_id: session.user.id,
        bookmarks,
        read_chapters: readChapters,
        meeting_records: meetingRecords,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
      if (error) setAuthMessage("Your study history is synced, but Bible tools cloud backup failed: " + error.message);
    };
    saveJourneyData();
  }, [session, cloudReady, bookmarks, readChapters, meetingRecords]);

  async function saveDailyReflection(event) {
    event.preventDefault();
    if (!dailyReflection.trim()) return;
    const today = new Date().toISOString().slice(0, 10);
    const scripture = DAILY_SCRIPTURES[Math.floor(new Date(today + "T00:00:00").getTime() / 86400000) % DAILY_SCRIPTURES.length];
    const entry = { id: crypto.randomUUID(), passage: scripture.ref, date: today, notes: "Daily Scripture reflection: " + dailyReflection.trim() };
    const next = [entry, ...entries];
    saveLocal(next);
    setDailyReflection("");
    if (session && supabase) {
      setSaving(true);
      const { error } = await supabase.from("study_entries").insert({
        id: entry.id, user_id: session.user.id, passage: entry.passage,
        study_date: entry.date, notes: entry.notes
      });
      setAuthMessage(error ? "Reflection saved on this device, but cloud sync failed: " + error.message : "Daily reflection saved and synced.");
      setSaving(false);
    } else {
      setAuthMessage("Daily reflection saved on this device. Sign in to sync it across devices.");
    }
  }

  function saveLocal(next) {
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
    setCloudReady(false);
  }

  async function addEntry(event) {
    event.preventDefault();
    if (!passage.trim()) return;
    const combinedNotes = [notes.trim(), journalQuestion.trim() ? "Question to research: " + journalQuestion.trim() : "", journalApplication.trim() ? "Personal application: " + journalApplication.trim() : ""].filter(Boolean).join("\\n\\n");
    const entry = { id: crypto.randomUUID(), passage: passage.trim(), date, notes: combinedNotes };
    const next = [entry, ...entries];
    saveLocal(next);
    setPassage("");
    setNotes("");
    setJournalQuestion("");
    setJournalApplication("");
    if (session && supabase) {
      setSaving(true);
      const { error } = await supabase.from("study_entries").insert({
        id: entry.id, user_id: session.user.id, passage: entry.passage,
        study_date: entry.date, notes: entry.notes
      });
      if (error) setAuthMessage("Saved on this device, but cloud sync failed: " + error.message);
      else setAuthMessage("Study session saved and synced.");
      setSaving(false);
    }
  }

  async function deleteEntry(id) {
    const next = entries.filter(entry => entry.id !== id);
    saveLocal(next);
    if (session && supabase) {
      const { error } = await supabase.from("study_entries").delete().eq("id", id);
      if (error) setAuthMessage("Removed on this device, but cloud deletion failed: " + error.message);
    }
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
        {session ? <><p className="muted">Signed in as {session.user.email}</p><p className="sync-status">{loadingEntries ? "Connecting to cloud storage…" : cloudReady ? "✓ Your study history is synced with your account" : "Cloud sync needs attention."}</p>{authMessage && <p className="notice sync-message" role="status">{authMessage}</p>}</> : (
          <form onSubmit={signIn} className="auth-form">
            <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required minLength={6} /></label>
            <div className="actions"><button type="submit">Sign in</button><button type="button" className="secondary" onClick={signUp}>Create account</button></div>
            {authMessage && <p className="notice">{authMessage}</p>}
          </form>
        )}
      </section>


      <section className="panel daily-scripture">
        <p className="eyebrow">A MOMENT IN THE WORD</p><h2>Today's scripture</h2>
        {(() => {
          const today = new Date().toISOString().slice(0, 10);
          const daily = DAILY_SCRIPTURES[Math.floor(new Date(today + "T00:00:00").getTime() / 86400000) % DAILY_SCRIPTURES.length];
          const slug = BIBLE_BOOKS.find(book => book[0] === daily.book)?.[1];
          return <><div className="daily-verse"><strong>{daily.ref}</strong><p>{daily.thought}</p><a href={`https://www.jw.org/en/library/bible/study-bible/books/${slug}/${daily.chapter}/`} target="_blank" rel="noreferrer">Read this chapter on JW.ORG ↗</a></div><form className="study-form" onSubmit={saveDailyReflection}><label>What does today's scripture teach you?<textarea rows={3} value={dailyReflection} onChange={e=>setDailyReflection(e.target.value)} placeholder="Write a thought or personal reflection..." /></label><button type="submit" disabled={saving || !dailyReflection.trim()}>Save today's reflection</button></form></>;
        })()}
      </section>

      <section className="panel reading-plan">
        <p className="eyebrow">BUILD A DAILY HABIT</p><h2>7-day Bible reading plan</h2>
        <p className="muted plan-intro">A gentle one-week starter plan. Open each reading, reflect on its focus, then mark the chapter as read.</p>
        <div className="plan-list">
          {STARTER_PLAN.map(item => {
            const bookName = item.book === "Psalm" ? "Psalms" : item.book;
            const key = bookName + " " + item.chapter;
            const slug = BIBLE_BOOKS.find(book => book[0] === bookName)?.[1];
            const done = readChapters.includes(key);
            return <article className={`plan-day ${done ? "completed" : ""}`} key={item.day}>
              <div className="plan-day-copy"><span>DAY {item.day}</span><strong>{bookName} {item.chapter}</strong><small>{item.focus}</small></div>
              <div className="plan-actions"><a href={`https://www.jw.org/en/library/bible/study-bible/books/${slug}/${item.chapter}/`} target="_blank" rel="noreferrer">Read ↗</a><button type="button" className={done ? "secondary" : ""} onClick={()=>setReadChapters(prev=>done?prev.filter(x=>x!==key):[...prev,key])}>{done ? "✓ Done" : "Mark read"}</button></div>
            </article>;
          })}
        </div>
        <p className="plan-count">{STARTER_PLAN.filter(item=>readChapters.includes((item.book==="Psalm"?"Psalms":item.book)+" "+item.chapter)).length} of 7 readings completed</p>
      </section>

      <section className="panel bible-library">
        <p className="eyebrow">NEW WORLD TRANSLATION</p><h2>Bible library</h2>
        <p className="muted bible-intro">Browse all 66 books and chapters. The Bible text opens on the official JW.ORG online Bible.</p>
        <div className="bible-picker">
          <label>Bible book<select value={selectedBook} onChange={e=>{setSelectedBook(e.target.value);setSelectedChapter("1");}}>
            <optgroup label="Hebrew-Aramaic Scriptures">{BIBLE_BOOKS.slice(0,39).map(b=><option key={b[0]} value={b[0]}>{b[0]}</option>)}</optgroup>
            <optgroup label="Christian Greek Scriptures">{BIBLE_BOOKS.slice(39).map(b=><option key={b[0]} value={b[0]}>{b[0]}</option>)}</optgroup>
          </select></label>
          <label>Chapter<select value={selectedChapter} onChange={e=>setSelectedChapter(e.target.value)}>{Array.from({length:BIBLE_BOOKS.find(b=>b[0]===selectedBook)[2]},(_,i)=>i+1).map(n=><option key={n} value={n}>{n}</option>)}</select></label>
        </div>
        <a className="bible-open" href={`https://www.jw.org/en/library/bible/study-bible/books/${BIBLE_BOOKS.find(b=>b[0]===selectedBook)[1]}/${selectedChapter}/`} target="_blank" rel="noreferrer">Read {selectedBook} {selectedChapter} on JW.ORG ↗</a>
        <div className="reading-progress"><div><strong>Reading progress</strong><span>{readChapters.length} chapters marked read</span></div><button type="button" className="secondary" onClick={()=>{const key=selectedBook+" "+selectedChapter;const next=readChapters.includes(key)?readChapters.filter(x=>x!==key):[...readChapters,key];setReadChapters(next);localStorage.setItem("bible-read-chapters",JSON.stringify(next));}}>{readChapters.includes(selectedBook+" "+selectedChapter)?"✓ Read":"Mark chapter read"}</button></div>
      </section>
      <section className="panel">
        <p className="eyebrow">SAVE A SCRIPTURE</p><h2>My bookmarks</h2>
        <form className="study-form" onSubmit={e=>{e.preventDefault();const item={id:crypto.randomUUID(),reference:selectedBook+" "+selectedChapter,note:bookmarkNote.trim()};const next=[item,...bookmarks];setBookmarks(next);localStorage.setItem("bible-bookmarks",JSON.stringify(next));setBookmarkNote("");}}>
          <p className="muted">Save the selected chapter with a personal reminder.</p>
          <label>Bookmark note<input value={bookmarkNote} onChange={e=>setBookmarkNote(e.target.value)} placeholder="Why is this scripture important to you?" /></label>
          <button type="submit">Bookmark {selectedBook} {selectedChapter}</button>
        </form>
        {bookmarks.length? <div className="saved-list">{bookmarks.map(item=><article className="saved-item" key={item.id}><div><strong>{item.reference}</strong>{item.note&&<p>{item.note}</p>}</div><button className="delete" onClick={()=>{const next=bookmarks.filter(x=>x.id!==item.id);setBookmarks(next);localStorage.setItem("bible-bookmarks",JSON.stringify(next));}}>Remove</button></article>)}</div>:<p className="muted empty-small">Your saved scriptures will appear here.</p>}
        <p className="bible-footnote">Bookmarks are currently saved on this device.</p>
      </section>
      <section className="panel">
        <p className="eyebrow">MEETING PREPARATION</p><h2>Watchtower & meeting notes</h2>
        <form className="study-form" onSubmit={e=>{e.preventDefault();if(!meetingTitle.trim())return;const item={id:crypto.randomUUID(),date:meetingDate,title:meetingTitle.trim(),scripture:meetingScripture.trim(),notes:meetingNotes.trim()};const next=[item,...meetingRecords];setMeetingRecords(next);localStorage.setItem("bible-meeting-prep",JSON.stringify(next));setMeetingTitle("");setMeetingScripture("");setMeetingNotes("");}}>
          <label>Meeting / study date<input type="date" value={meetingDate} onChange={e=>setMeetingDate(e.target.value)} required /></label>
          <label>Study article or meeting topic<input value={meetingTitle} onChange={e=>setMeetingTitle(e.target.value)} placeholder="e.g. Watchtower Study, paragraph 5" required /></label>
          <label>Key scripture<input value={meetingScripture} onChange={e=>setMeetingScripture(e.target.value)} placeholder="e.g. Psalm 37:10, 11" /></label>
          <label>My answer and notes<textarea rows={4} value={meetingNotes} onChange={e=>setMeetingNotes(e.target.value)} placeholder="Write your answer, lesson, or comment..." /></label>
          <button type="submit">Save meeting preparation</button>
        </form>
        {meetingRecords.length>0&&<div className="saved-list">{meetingRecords.map(item=><article className="saved-item" key={item.id}><div><small>{item.date}</small><strong>{item.title}</strong>{item.scripture&&<p>{item.scripture}</p>}{item.notes&&<p>{item.notes}</p>}</div><button className="delete" onClick={()=>{const next=meetingRecords.filter(x=>x.id!==item.id);setMeetingRecords(next);localStorage.setItem("bible-meeting-prep",JSON.stringify(next));}}>Remove</button></article>)}</div>}
        <p className="bible-footnote">Meeting preparation notes are currently saved on this device.</p>
      </section>

      <section className="panel">
        <p className="eyebrow">STUDY JOURNAL</p>
        <h2>Add a study session</h2>
        <form onSubmit={addEntry} className="study-form">
          <label>Bible passage<input value={passage} onChange={(e) => setPassage(e.target.value)} placeholder="e.g. Psalm 23:1-6" required /></label>
          <label>Study date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
          <label>What did you learn?<textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Write your thoughts, lessons, and points to remember..." rows={4} /></label>
          <label>Question to research (optional)<input value={journalQuestion} onChange={e=>setJournalQuestion(e.target.value)} placeholder="What would you like to understand better?" /></label>
          <label>How can you apply it? (optional)<textarea rows={3} value={journalApplication} onChange={e=>setJournalApplication(e.target.value)} placeholder="How can this lesson affect your choices or actions?" /></label>
          <button type="submit" disabled={saving}>{saving ? "Syncing…" : "Save study session"}</button>
        </form>
      </section>

      <section className="journal">
        <div className="section-head"><div><p className="eyebrow">YOUR RECORD</p><h2>Study history</h2></div><span className="count">{entries.length} {entries.length === 1 ? "session" : "sessions"}</span></div>
        {entries.length === 0 ? <div className="empty"><span>📖</span><h3>Your journey starts here</h3><p>Your saved study sessions will appear here.</p></div> : (
          <div className="entries">{entries.map(entry => <article className="entry" key={entry.id}><div className="entry-top"><div><p className="entry-date">{entry.date}</p><h3>{entry.passage}</h3></div><button className="delete" onClick={() => deleteEntry(entry.id)} aria-label="Delete entry">Delete</button></div>{entry.notes && <p className="entry-notes">{entry.notes}</p>}</article>)}</div>
        )}
      </section>
      <footer>One day at a time. One lesson at a time. <span>✦</span></footer>
    </main>
  );
}