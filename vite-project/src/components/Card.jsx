function Card({ book }) {
  return (
    <li>
      <i>{book.title}</i>, {book.author}, ${book.price}
    </li>
  );
}
 
export default Card;
