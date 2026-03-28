import Card from "./Card";
 
function BookList({ books, genre }) {
  return (
    <div>
      <h2>{genre}:</h2>
      <ul>
        {books.map((book) => (
          <Card key={book.title} book={book} />
        ))}
      </ul>
    </div>
  );
}
 
export default BookList;
 