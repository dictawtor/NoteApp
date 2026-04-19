import { useState } from "react";

function AddNewNote() {
  const [title, setTitle] = useState("");
  const [desc, setDisc] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    const newNote = {
      title,
      desc,
      id: Date.now(),
      completed: false,
      cratedAt: new Date().toISOString(),
    };
    setDisc("");
    setTitle("");
    console.log(newNote);
  };

  return (
    <>
      <form action="submit" className="noteInput" onSubmit={submitHandler}>
        <h2>Add New Note</h2>
        <input
          type="text"
          placeholder="note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="note discription"
          value={desc}
          onChange={(e) => setDisc(e.target.value)}
        />

        <button type="submit">Add New Note</button>
      </form>
    </>
  );
}

export default AddNewNote;
