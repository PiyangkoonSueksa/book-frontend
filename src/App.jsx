import './App.css';
import { useState, useEffect} from 'react';

function App() {
  const [book, setBook] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://studious-space-engine-7vpqggq5wp75hx54w-5000.app.github.dev/books'); // Replace with your API endpoint
        if (!response.ok) {
          throw new Error(`HTTP error: Status ${response.status}`);
        }
        const result = await response.json(); // Parse the JSON response
        setBook(result.books);
      } catch (err) {
        console.log(err.message);
      } finally {
        setIsLoading(false); // Set loading to false regardless of success or failure
      }
    };

    fetchData();
  }, []);

  console.log(book);

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="site-title">Anime Ebook</h1>
        <nav className="header-nav">
          <ul className="categories">
            <li><a href="#">Action</a></li>
            <li><a href="#">Manga</a></li>
            <li><a href="#">Manhwa</a></li>
            <li><a href="#">Mystery</a></li>
            <li><a href="#">Romance</a></li>
          </ul>
          <div className="search-bar">
            <input type="text" placeholder="Search books..." />
            <button>Search</button>
          </div>
        </nav>
      </header>

      {isLoading ? (
        <p>Loading books…</p>
      ) : (
        <div className="book-grid">
          {book.map((b) => (
            <div key={b.id} className="book-card">
              <img src={b.image_url} alt={b.title} />
              <h2>{b.title}</h2>
              <p className="author">{b.author}</p>
              <p className="price">{b.price}</p>
            </div>
          ))}
        </div>
      )}

      <footer className="App-footer">
        <p>© {new Date().getFullYear()} Anime Ebook. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
