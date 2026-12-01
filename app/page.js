"use client";

import { useState } from "react";

const filmes = [
  "Parasite", "Mulholland Drive", "There Will Be Blood", "In the Mood for Love", "Moonlight",
  "No Country for Old Men", "Eternal Sunshine of the Spotless Mind", "Get Out", "Spirited Away", "The Social Network",
  "Mad Max: Fury Road", "The Zone of Interest", "Children of Men", "Inglourious Basterds", "City of God",
  "Crouching Tiger, Hidden Dragon", "Brokeback Mountain", "Y tu mamá también", "Zodiac", "The Wolf of Wall Street",
  "The Royal Tenenbaums", "The Grand Budapest Hotel", "Boyhood", "Her", "Phantom Thread",
  "Anatomy of a Fall", "Adaptation", "The Dark Knight", "Arrival", "Lost in Translation",
  "The Departed", "Bridesmaids", "A Separation", "WALL·E", "A Prophet",
  "A Serious Man", "Call Me by Your Name", "Portrait of a Lady on Fire", "Lady Bird", "Yi Yi",
  "Amélie", "The Master", "Oldboy", "Once Upon a Time... in Hollywood", "Moneyball",
  "Roma", "Almost Famous", "The Lives of Others", "Before Sunset", "Up",
  "12 Years a Slave", "The Favourite", "Borat: Cultural Learnings of America for Make Benefit Glorious Nation of Kazakhstan", "Pan's Labyrinth", "Inception",
  "Punch-Drunk Love", "Best in Show", "Uncut Gems", "Toni Erdmann", "Whiplash",
  "Kill Bill: Vol. 1", "Memento", "Little Miss Sunshine", "Gone Girl", "Oppenheimer",
  "Spotlight", "Tár", "The Hurt Locker", "Under the Skin", "Let the Right One In",
  "Ocean's Eleven", "Carol", "Ratatouille", "The Florida Project", "Amour",
  "O Brother, Where Art Thou?", "Everything Everywhere All at Once", "Aftersun", "The Tree of Life", "Volver",
  "Black Swan", "The Act of Killing", "Inside Llewyn Davis", "Melancholia", "Anchorman: The Legend of Ron Burgundy",
  "Past Lives", "The Lord of the Rings: The Fellowship of the Ring", "The Gleaners & I", "Interstellar", "Frances Ha",
  "Fish Tank", "Gladiator", "Michael Clayton", "Minority Report", "The Worst Person in the World",
  "Black Panther", "Gravity", "Grizzly Man", "Memories of Murder", "Superbad",
];

export default function Home() {
  const [filme, setFilme] = useState("");

  function sortearFilme() {
    setFilme(filmes[Math.floor(Math.random() * filmes.length)]);
  }

  return (
    <main>
      <p className="eyebrow">Noite de cinema</p>
      <h1>Qual vai ser o filme?</h1>
      <p className="intro">Sem perder tempo procurando: deixe uma escolha surpresa decidir por você.</p>
      <button onClick={sortearFilme}>Escolher um filme</button>
      {filme && (
        <section aria-live="polite">
          <p className="label">A escolha de hoje</p>
          <h2>{filme}</h2>
        </section>
      )}
      <footer>
        Entre os 100 melhores filmes do século XXI, segundo o{" "}
        <a href="https://www.nytimes.com/interactive/2025/movies/best-movies-21st-century.html" target="_blank" rel="noreferrer">
          The New York Times
        </a>.
      </footer>
    </main>
  );
}
