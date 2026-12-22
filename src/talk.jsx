import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { TALKS, findTalks, newId, ranked, useStored } from "./helpers";
import TalkList from "./talk_list";

// The two comments from the hackathon's mock-up, on the talk it showed
const FIRST_COMMENTS = {
  elon_musk_the_future_we_re_building_and_boring: [
    "Elon who???",
    "Forget Elon, 8-Bit Avocados are the best!!!",
  ],
};

export default function Talk({ saved, onSaved }) {
  const { id } = useParams();
  const talk = TALKS.find((other) => other.id === id);
  const title = talk?.title;

  useEffect(() => {
    document.title = title ? `${title} | Because You Like` : "Because You Like";
  }, [title]);

  if (!talk) {
    return (
      <div className="page">
        <h1>Talk not found</h1>
        <p>
          <Link to="/">Find a talk</Link>
        </p>
      </div>
    );
  }

  const isSaved = saved.includes(id);
  const ratings = ranked(talk);
  const similar = findTalks(talk.topics, ratings[0].name)
    .filter((other) => other.id !== id)
    .slice(0, 4);

  return (
    <article className="page">
      <iframe
        key={id}
        src={`https://embed.ted.com/talks/${id}`}
        title={`${talk.title}, on TED`}
        allow="autoplay; fullscreen; encrypted-media"
        allowFullScreen
      />
      <div className="intro">
        <div>
          <h1>{talk.title}</h1>
          <p className="speaker">
            {talk.speaker}
            {talk.job && `, ${talk.job.toLowerCase()}`}
          </p>
        </div>
        <div className="actions">
          <button
            aria-pressed={isSaved}
            onClick={() =>
              onSaved(isSaved ? saved.filter((other) => other !== id) : [id, ...saved])
            }
          >
            {isSaved ? "Saved" : "Save"}
          </button>
          <Share title={talk.title} key={id} />
        </div>
      </div>
      <div className="columns">
        <div>
          <p>{talk.about}</p>
          <p className="quiet">
            {talk.event}, filmed in {talk.year}. {talk.minutes} minutes,{" "}
            {talk.views.toLocaleString("en-US")} views by 2017.
          </p>
          <Comments id={id} key={id} />
        </div>
        <section>
          <h2>How people rated it</h2>
          <dl className="chart">
            {ratings.map(({ name, votes }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  <i style={{ width: `${(votes / ratings[0].votes) * 100}%` }} />
                  <span>{votes.toLocaleString("en-US")}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <h2>More {ratings[0].name.toLowerCase()} talks</h2>
      <TalkList talks={similar} mood={ratings[0].name} />
    </article>
  );
}

function Share({ title }) {
  const [message, setMessage] = useState("");
  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setMessage("Link copied");
      }
    } catch (error) {
      // Closing the share sheet isn't a problem
      if (error.name === "AbortError") return;
      console.error(error);
      setMessage("Couldn't share. Copy the address of this page instead.");
    }
  };
  return (
    <>
      <button onClick={share}>Share</button>
      <span role="status">{message}</span>
    </>
  );
}

function Comments({ id }) {
  const [all, setAll] = useStored("likes-comments", {});
  const own = all[id] || [];
  const change = (comments) => setAll({ ...all, [id]: comments });

  const add = (event) => {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("text").trim();
    if (!text) return;
    change([{ id: newId(), text }, ...own]);
    event.currentTarget.reset();
  };

  return (
    <section className="comments">
      <h2>Comments</h2>
      <form onSubmit={add}>
        <textarea
          name="text"
          rows="2"
          required
          maxLength="500"
          aria-label="Your comment"
          placeholder="What did you think?"
        />
        <button>Comment</button>
      </form>
      <ul>
        {own.map((comment) => (
          <li key={comment.id}>
            <p>{comment.text}</p>
            <button
              className="link"
              onClick={() => change(own.filter((other) => other !== comment))}
            >
              Delete
            </button>
          </li>
        ))}
        {FIRST_COMMENTS[id]?.map((text) => (
          <li key={text}>
            <p>{text}</p>
            <p className="quiet">From our 2019 mock-up</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
