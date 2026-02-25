import { useEffect, useState } from "react";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [likedQuotes, setLikedQuotes] = useState(() => {
    const saved = localStorage.getItem("likedQuotes");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");

  // Fetch Quote from API
  const getQuote = async () => {
    setLoading(true);

    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();

      setQuote(data.quote);
      setAuthor(data.author);
    } catch (err) {
      console.log("Error fetching quote");
    }

    setLoading(false);
  };

  // Run once on mount
  useEffect(() => {
    getQuote();
  }, []);

  // Save liked quotes to localStorage
  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  // Toggle Like
  const toggleLike = () => {
    const exists = likedQuotes.find((q) => q.quote === quote);

    if (exists) {
      setLikedQuotes(likedQuotes.filter((q) => q.quote !== quote));
    } else {
      setLikedQuotes([...likedQuotes, { quote, author }]);
    }
  };

  const isLiked = likedQuotes.some((q) => q.quote === quote);

  // Filter quotes
  const filteredQuotes = likedQuotes.filter(
    (q) =>
      q.quote.toLowerCase().includes(search.toLowerCase()) ||
      q.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={containerStyle}>
      <h1>🌞 Daily Motivation</h1>

      {loading ? (
        <p>Loading quote...</p>
      ) : (
        <>
          <p style={{ fontStyle: "italic", margin: "15px 0" }}>
            "{quote}"
          </p>
          <p style={{ fontWeight: "bold" }}>- {author}</p>
        </>
      )}

      <div style={{ marginTop: "20px" }}>
        <button onClick={getQuote} disabled={loading} style={buttonStyle}>
          New Quote
        </button>

        <button onClick={toggleLike} disabled={loading} style={buttonStyle}>
          {isLiked ? "Unlike ❤️" : "Like ❤️"}
        </button>
      </div>

      <p style={{ marginTop: "15px" }}>
        Total Liked Quotes: {likedQuotes.length}
      </p>

      <input
        type="text"
        placeholder="Search liked quotes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={inputStyle}
      />

      <div style={{ marginTop: "20px" }}>
        <h2>❤️ Liked Quotes</h2>

        {likedQuotes.length === 0 ? (
          <p>No liked quotes yet.</p>
        ) : filteredQuotes.length === 0 ? (
          <p>No quotes match your search.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {filteredQuotes.map((item) => (
              <li key={item.quote} style={listItemStyle}>
                <p>"{item.quote}"</p>
                <small>- {item.author}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const containerStyle = {
  maxWidth: "600px",
  margin: "auto",
  background: "white",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const buttonStyle = {
  margin: "5px",
  padding: "8px 15px",
  borderRadius: "5px",
  border: "none",
  cursor: "pointer",
  backgroundColor: "#4f46e5",
  color: "white",
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  marginTop: "15px",
};

const listItemStyle = {
  borderBottom: "1px solid #ddd",
  padding: "10px 0",
};

export default App;