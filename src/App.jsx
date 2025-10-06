import React from "react";

function App() {
  return (
    <div>
      <header>
        <h1>WanderWithMe</h1>
        <nav>
          <a href="#home">Home</a> | <a href="#about">About</a> | <a href="#blog">Blog</a> | <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <p>
          Hi! I'm a travel lover who enjoys exploring new places and sharing stories about my adventures.
        </p>
      </section>

      <section id="blog">
        <h2>My Travel Blogs</h2>
       <h3>1.Trip to Udaipur</h3>
       <p>Enjoyed the beautiful lakes and palaces.</p>
        <h3>2.Exploring Kerala</h3>
       <p>Loved the backwaters and greenery.</p>
        <h3>3.Goa Diaries</h3>
       <p>Relaxed on beaches and tried amazing seafood.</p>
      </section>

      <footer>
        <h2>Contact</h2>
        <p>Email: wanderwithme@example.com</p>
        <p>  Follow us on Instagram: https://www.instagram.com/exampleprofile</p>
      </footer>
    </div>
  );
}

export default App;