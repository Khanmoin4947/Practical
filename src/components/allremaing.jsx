// Set 2 — Q1: Counter

import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <button onClick={() => setCount(c => c - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Set 2 — Q2: Context API
import { useState, useContext, createContext } from "react";

const UserContext = createContext();

function NestedChild() {
  const { user, theme } = useContext(UserContext);
  return <p>User: {user}, Theme: {theme}</p>;
}

function Parent() {
  const [theme, setTheme] = useState("dark");

  return (
    <UserContext.Provider value={{ user: "Moin", theme }}>
      <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}>
        Toggle Theme
      </button>
      <NestedChild />
    </UserContext.Provider>
  );
}

// Set 3 — Q1: Form / Live Input
import { useState } from "react";

function LiveInput() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <p>Hello, {name}!</p>
    </div>
  );
}

// Set 3 — Q2: Routing
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home()    { return <h2>Home Page</h2>; }
function About()   { return <h2>About Page</h2>; }
function Contact() { return <h2>Contact Page</h2>; }

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/about"   element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

// Set 4 — Q1: Like Button Toggle
import { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button onClick={() => setLiked(l => !l)}>
      {liked ? "❤️" : "🤍"}
    </button>
  );
}


// Set 4 — Q2: Fetch Users (name + website)
import { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <ul>
      {users.map(u => (
        <li key={u.id}>
          <strong>{u.name}</strong> — {u.website}
        </li>
      ))}
    </ul>
  );
}