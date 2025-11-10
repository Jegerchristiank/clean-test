'use client';

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Note = { id: string; content: string; created_at: string };

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");

  async function load() {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) alert(error.message);
    else setNotes(data as Note[]);
  }

  async function addNote() {
    if (!text.trim()) return;
    const { error } = await supabase.from("notes").insert({ content: text.trim() });
    if (error) alert(error.message);
    setText("");
    await load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main className="min-h-screen p-8 max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Noter</h1>

      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Skriv en note..."
          className="flex-1 border rounded px-3 py-2"
        />
        <button onClick={addNote} className="px-4 py-2 rounded bg-black text-white">
          Gem
        </button>
      </div>

      <ul className="space-y-2">
        {notes.map(n => (
          <li key={n.id} className="border rounded p-3">
            <div className="text-sm text-gray-500">{new Date(n.created_at).toLocaleString()}</div>
            <div>{n.content}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
