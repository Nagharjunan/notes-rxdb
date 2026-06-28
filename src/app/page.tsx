"use client";
import { CreateOverlay } from "@/components/Create-Overlay";
import Header from "@/components/Header";
import Note from "@/components/Note";
import { dummyNotes } from "@/helper/dummy";
import { useEffect, useState, useMemo } from "react"; // ✅ added useMemo

export interface iNotes {
  title: string;
  body: string;
  createdAt: string;
}

export default function Home() {
  const [myNotes, setMyNotes] = useState<iNotes[]>([]);
  const [showCreateOverlay, setShowCreateOverlay] = useState(false);
  const [editNote, setEditNote] = useState<iNotes | null>(null);
  const [searchQuery, setSearchQuery] = useState(""); // ✅ new state

  useEffect(() => {
    setMyNotes(dummyNotes);
  }, []);

  // ✅ derived filtered list — no extra state, always in sync
  const filteredNotes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return myNotes;
    return myNotes.filter(
      (note) =>
        note.title.toLowerCase().includes(q) ||
        note.body.toLowerCase().includes(q),
    );
  }, [searchQuery, myNotes]);

  function onCreateClick() {
    setEditNote(null);
    setShowCreateOverlay(true);
  }

  function onEditClick(note: iNotes) {
    setEditNote(note);
    setShowCreateOverlay(true);
  }

  function onNotesCreate(note: iNotes) {
    if (editNote) {
      setMyNotes((prev) =>
        prev.map((n) => (n.createdAt === editNote.createdAt ? note : n)),
      );
    } else {
      setMyNotes((prev) => [note, ...prev]);
    }
    setEditNote(null);
    setShowCreateOverlay(false);
  }

  function onClose() {
    setEditNote(null);
    setShowCreateOverlay(false);
  }

  return (
    <>
      <Header
        onCreateClick={onCreateClick}
        onSearch={setSearchQuery} // ✅ pass setter directly
      />

      {showCreateOverlay && (
        <CreateOverlay
          onNotesCreate={onNotesCreate}
          onClose={onClose}
          editNote={editNote}
        />
      )}

      <div className="pl-5 flex flex-wrap justify-center mt-5">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((value: iNotes, index: number) => (
            <Note key={index} notes={value} onEdit={onEditClick} />
          ))
        ) : (
          <p className="text-gray-400 mt-10">No notes match your search.</p> // ✅ empty state
        )}
      </div>
    </>
  );
}
