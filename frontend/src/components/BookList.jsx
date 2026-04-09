import "../styles/BookList.css";
import BookCard from "./BookCard";
const BookList = ({ books }) => {
  return (
    <div className="books-wrap">
      <div className="books-header">
        <div>
          <p className="books-title">Kitoblar royxati</p>
          <p className="books-subtitle">Ozbek va jaxon adabiyoti</p>
        </div>
        <div className="books-count">{books.index}</div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Kitob nomi / Muallif</th>
              <th>Nashr yili</th>
              <th>Janr</th>
              <th>Amal</th>
            </tr>
          </thead>
          <tbody id="booksBody">
            {books.length > 0 &&
              books.map((book, index) => {
                return (
                  <BookCard
                    index={index}
                    title={book.title}
                    year={book.year}
                    genre={book.genre}
                    author={book.author}
                    key={book.id}
                  />
                );
              })}
          </tbody>
        </table>
        <div className="footer-row">
          <div className="genre-legend">
            <div className="legend-item">
              <span className="legend-dot" style={{ background: "#378add" }}>
                Roman
              </span>
            </div>
            <div className="legend-item">
              <span className="legend-dot" style={{ background: "#639922" }}>
                Hikoya
              </span>
            </div>
            <div className="legend-item">
              <span className="legend-dot" style={{ background: "#7f77dd" }}>
                Sheriat
              </span>
            </div>
            <div className="legend-item">
              <span className="legend-dot" style={{ background: "#ba7517" }}>
                Tarixiy
              </span>
            </div>
            <div className="legend-item">
              <span className="legend-dot" style={{ background: "#d4537e" }}>
                Psixologik
              </span>
            </div>
          </div>
          <span>Jadvalni taxrirlash uchun</span>
        </div>
      </div>
    </div>
  );
};

export default BookList;
