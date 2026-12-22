import React, { useEffect } from "react";
import { MOODS, TOPICS, findTalks } from "./helpers";
import TalkList from "./talk_list";

export default function Find({ topics, onTopics, mood, onMood, count, onMore }) {
  useEffect(() => {
    document.title = "Because You Like";
  }, []);
  const talks = findTalks(topics, mood);

  return (
    <>
      <div className="picker">
        <h1>Because you like</h1>
        <div className="chips" role="group" aria-label="Topics">
          {TOPICS.map((topic) => {
            const on = topics.includes(topic);
            return (
              <button
                key={topic}
                aria-pressed={on}
                onClick={() =>
                  onTopics(
                    on ? topics.filter((other) => other !== topic) : [...topics, topic]
                  )
                }
              >
                {topic}
              </button>
            );
          })}
        </div>
        <h2>find me something</h2>
        <div className="chips" role="group" aria-label="Mood">
          {MOODS.map((name) => (
            <button
              key={name}
              aria-pressed={name === mood}
              onClick={() => onMood(name === mood ? "" : name)}
            >
              {name.toLowerCase()}
            </button>
          ))}
        </div>
      </div>
      <div className="page">
        <p role="status">
          {talks.length} talks,{" "}
          {mood ? `most ${mood.toLowerCase()} first` : "most watched first"}
        </p>
        <TalkList talks={talks.slice(0, count)} mood={mood} />
        {count < talks.length && <button onClick={onMore}>Show more talks</button>}
      </div>
    </>
  );
}
