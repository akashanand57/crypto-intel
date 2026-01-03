import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NotesSection = ({ selectedCoin }) => {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("crypto_notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("crypto_notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!input || !selectedCoin) return;
    setNotes([
      ...notes,
      {
        id: Date.now(),
        coinId: selectedCoin.id,
        coinName: selectedCoin.name,
        text: input,
      },
    ]);
    setInput("");
  };

  const removeNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const filteredNotes = selectedCoin
    ? notes.filter((n) => n.coinId === selectedCoin.id)
    : [];

  return (
    <div className="mt-6 border p-4 rounded-lg shadow-sm bg-white dark:bg-gray-800">
      <h2 className="text-lg font-semibold mb-2">Notes / Alerts</h2>
      <div className="flex gap-2 mb-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            selectedCoin ? `Add note for ${selectedCoin.name}` : "Select a coin"
          }
          className="flex-1 border px-2 py-1 rounded"
          disabled={!selectedCoin}
        />
        <button
          onClick={addNote}
          disabled={!input || !selectedCoin}
          className="bg-blue-500 text-white px-3 py-1 rounded disabled:opacity-50"
        >
          Add
        </button>
      </div>

      <AnimatePresence>
        {filteredNotes.map((note) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="p-2 bg-gray-100 dark:bg-gray-700 rounded mb-1 flex justify-between items-center"
          >
            <span>{note.text}</span>
            <button
              onClick={() => removeNote(note.id)}
              className="text-red-500 font-bold px-2"
            >
              ✕
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NotesSection;
