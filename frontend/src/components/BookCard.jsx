import { genreClass } from "../helpers/genreClass";

const BookCard = ({ title, author, year, genre, index, id }) => {
  return (
    <tr key={id}>
      <td>{index + 1}</td>
      <td className="book-title-cell">
        <span className="book-title">{title}</span>
        <span className="author-name">{author}</span>
      </td>
      <td>
        <span className="year-badge">{year}</span>
      </td>
      <td>
        <span className={`genre-pill ${genreClass(genre)}`}>{genre}</span>
      </td>
      <td className="action-call">
        <button className="action-btn">Korish</button>
      </td>
    </tr>
  );
};

export default BookCard;
