import { useEffect, useState } from "react";
import talks from "./talks.json";

export const TALKS = talks;
export const TOPICS = [
  "technology",
  "environment",
  "science",
  "design",
  "business",
  "health",
  "psychology",
  "art",
  "music",
  "education",
  "space",
  "animals",
];
// In the order of each talk's votes in talks.json. The first nine are praise.
export const RATINGS = [
  "Funny",
  "Inspiring",
  "Informative",
  "Beautiful",
  "Fascinating",
  "Ingenious",
  "Courageous",
  "Jaw-dropping",
  "Persuasive",
  "OK",
  "Unconvincing",
  "Longwinded",
  "Confusing",
  "Obnoxious",
];
export const MOODS = RATINGS.slice(0, 9);

const sum = (numbers) => numbers.reduce((total, number) => total + number, 0);

// How big a part of a talk's votes went to one rating, from 0 to 1
export const share = (talk, rating) =>
  talk.votes[RATINGS.indexOf(rating)] / sum(talk.votes);

// A talk's ratings from most to fewest votes
export const ranked = (talk) =>
  RATINGS.map((name, i) => ({ name, votes: talk.votes[i] })).sort(
    (a, b) => b.votes - a.votes
  );

// Talks on any of the topics (or all talks without one). The ones most rated
// for the mood come first, or the most watched ones without a mood.
export const findTalks = (topics, mood) =>
  TALKS.filter(
    (talk) => !topics.length || talk.topics.some((topic) => topics.includes(topic))
  ).sort((a, b) =>
    mood ? share(b, mood) - share(a, mood) : b.views - a.views
  );

export const percent = (part) => `${Math.round(part * 100)}%`;

export const newId = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

// State that is kept on this device
export const useStored = (key, initial) => {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Couldn't save on this device", error);
    }
  }, [key, value]);
  return [value, setValue];
};
