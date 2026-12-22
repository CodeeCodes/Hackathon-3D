import React, { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import Find from "./find";
import Talk from "./talk";
import TalkList from "./talk_list";
import { TALKS, useStored } from "./helpers";

export default function App() {
  const [topics, setTopics] = useStored("likes-topics", ["technology", "environment"]);
  const [mood, setMood] = useStored("likes-mood", "Inspiring");
  const [saved, setSaved] = useStored("likes-saved", []);
  // How many talks are listed. Kept here so that Back returns to the same list.
  const [count, setCount] = useState(12);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const choose = (setter) => (value) => {
    setter(value);
    setCount(12);
  };
  const find = (
    <Find
      topics={topics}
      onTopics={choose(setTopics)}
      mood={mood}
      onMood={choose(setMood)}
      count={count}
      onMore={() => setCount(count + 12)}
    />
  );

  return (
    <>
      <header>
        <Link className="logo" to="/">
          Because You Like
        </Link>
        <NavLink to="/saved">Saved ({saved.length})</NavLink>
      </header>
      <main>
        <Routes>
          <Route path="/" element={find} />
          <Route path="/saved" element={<Saved saved={saved} />} />
          <Route
            path="/talks/:id"
            element={<Talk saved={saved} onSaved={setSaved} />}
          />
          <Route path="*" element={find} />
        </Routes>
      </main>
      <footer>
        <p>
          A hackathon idea from 2019 for a better way to find TED talks, by a
          team of seven. Not connected to TED. The talks play from{" "}
          <a href="https://www.ted.com">TED</a>.
        </p>
        <p>
          Ratings and views are real, and were collected in September 2017 for
          the{" "}
          <a href="https://www.kaggle.com/rounakbanik/ted-talks">TED Talks dataset</a>{" "}
          (<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>
          ). What you save and write stays on this device.
        </p>
      </footer>
    </>
  );
}

function Saved({ saved }) {
  useEffect(() => {
    document.title = "Saved | Because You Like";
  }, []);
  const talks = saved.map((id) => TALKS.find((talk) => talk.id === id)).filter(Boolean);
  return (
    <div className="page">
      <h1>Saved talks</h1>
      {talks.length ? (
        <TalkList talks={talks} />
      ) : (
        <p>
          Nothing saved yet. Open a talk and tap Save. <Link to="/">Find a talk</Link>
        </p>
      )}
    </div>
  );
}
