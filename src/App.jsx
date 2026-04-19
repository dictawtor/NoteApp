import "./App.css";
import AddNewNote from "./components/AddNewNote.jsx";

function App() {
  return (
    <>
      <header>
        <h1>MyNotes(0)</h1>
        <div className="sort">
          <select name="hi" id="">
            <option id="opt" value="12">
              in yek option braye test hats
            </option>
          </select>
        </div>
      </header>
      <div className="line"></div>
      <main>
        <AddNewNote />

        <div className="noteContainer">
          <div className="note"></div>
        </div>
      </main>
    </>
  );
}

export default App;
