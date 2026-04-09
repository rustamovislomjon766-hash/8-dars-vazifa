import { useRef } from "react";
const AddForm = ({ getBooks }) => {
  const inputTitle = useRef(null);
  const inputAuthor = useRef(null);
  const inputGenre = useRef(null);
  const inputYear = useRef(null);
  const sendData = async (event) => {
    event.preventDefault();
    const data = {
      title: inputTitle.current.value,
      author: inputAuthor.current.value,
      genre: inputGenre.current.value,
      year: inputYear.current.value,
    };
    const respons = await fetch("http://localhost:3001/api/books", {
      method: "Post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    await respons.json();
    getBooks();
  };
  return (
    <section className="form-section">
      <h2 className="section-title">Yangi kitob qo'shish</h2>
      <form onSubmit={sendData} id="add-form" className="add-form">
        <div className="form-row">
          <input
            ref={inputTitle}
            type="text"
            id="title"
            placeholder="Kitob nomi"
            className="input"
            required
          />
          <input
            ref={inputAuthor}
            type="text"
            id="author"
            placeholder="Muallif"
            className="input"
            required
          />
        </div>
        <div className="form-row">
          <input
            ref={inputYear}
            type="number"
            id="year"
            placeholder="Yil"
            className="input"
            required
          />
          <input
            ref={inputGenre}
            type="text"
            id="genre"
            placeholder="Janr"
            className="input"
            required
          />
        </div>
        <button type="submit" className="btn-add">
          + Qo'shish
        </button>
      </form>
    </section>
  );
};

export default AddForm;
