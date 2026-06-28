"use client";
import { useEffect, useState } from "react";
import { iNotes } from "@/app/page";

interface CreateOverlayProps {
  onNotesCreate: (note: iNotes) => void;
  onClose: () => void;
  editNote?: iNotes | null; // ✅ new optional prop
}

export function CreateOverlay({
  onNotesCreate,
  onClose,
  editNote,
}: CreateOverlayProps) {
  const [formData, setFormData] = useState({ title: "", body: "" });

  // ✅ pre-fill form when editing
  useEffect(() => {
    if (editNote) {
      setFormData({ title: editNote.title, body: editNote.body });
    } else {
      setFormData({ title: "", body: "" });
    }
  }, [editNote]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const note: iNotes = {
      ...formData,
      createdAt: editNote ? editNote.createdAt : new Date().toISOString(), // ✅ preserve original date on edit
    };
    onNotesCreate(note);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            {editNote ? "Edit Note" : "Create Note"} {/* ✅ dynamic title */}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            required
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            name="body"
            value={formData.body}
            onChange={handleChange}
            placeholder="Write your note..."
            required
            rows={5}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-2 rounded-lg transition-colors"
          >
            {editNote ? "Update Note" : "Save Note"} {/* ✅ dynamic button */}
          </button>
        </form>
      </div>
    </div>
  );
}
