import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import GenreSelector from "./components/GenreSelector";
import BookList from "./components/BookList";
import './App.css'

 
function App() {
  const [visible, setVisible] = useState({
    fiction: true,
    "non-fiction": true,
    children: true,
  });
 
  function toggleGenre(genre) {
    const newVisible = {
        fiction: visible.fiction,
        "non-fiction": visible["non-fiction"],
        children: visible.children,
      };
      newVisible[genre] = !visible[genre];
      setVisible(newVisible);
}  
 
  return (
    <div className="app">
      <h1>Online Bookstore</h1>
      <GenreSelector visible={visible} onToggle={toggleGenre} />
      {Object.keys(bookData).map((genre) =>
        visible[genre] ? (
          <BookList key={genre} books={bookData[genre]} genre={genre} />
        ) : null
      )}
    </div>
  );
}
  export default App

const bookData = {
  "fiction": [
    {"title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "price": 10.00},
    {"title": "1984", "author": "George Orwell", "price": 8.50},
    {"title": "The Catcher in the Rye", "author": "J.D. Salinger", "price": 9.80}
  ],
  "non-fiction": [
    {"title": "Sapiens: A Brief History of Humankind", "author": "Yuval Noah Harari", "price": 15.00},
    {"title": "In Cold Blood", "author": "Truman Capote", "price": 12.00},
    {"title": "The Diary of a Young Girl", "author": "Anne Frank", "price": 7.00}
  ],
  "children": [
    {"title": "Charlotte's Web", "author": "E.B. White", "price": 5.00},
    {"title": "The Gruffalo", "author": "Julia Donaldson", "price": 6.00},
    {"title": "Where the Wild Things Are", "author": "Maurice Sendak", "price": 8.00}
  ]
};
