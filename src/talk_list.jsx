import React from "react";
import { Link } from "react-router";
import { percent, ranked, share } from "./helpers";

export default function TalkList({ talks, mood }) {
  return (
    <ul className="talks">
      {talks.map((talk) => {
        const rating = mood || ranked(talk)[0].name;
        const part = share(talk, rating);
        return (
          <li key={talk.id}>
            <Link to={`/talks/${talk.id}`}>
              <strong>{talk.title}</strong>
              <span>
                {talk.speaker}, {talk.minutes} min
              </span>
            </Link>
            <div className="share">
              <span>
                <b>{percent(part)}</b> of votes say {rating.toLowerCase()}
              </span>
              <i style={{ width: percent(part) }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
