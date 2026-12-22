# Because You Like

Find a TED talk by the topics you like and the mood you're in, see how people
rated it, then watch, save, comment and share.

This started as a one-day mock-up at a hackathon in November 2019, by group one:
Mona, Alyssa, Nei, Kevin, Razzi, David and Codee. The original is in the Git
history. It isn't connected to TED.

Built with React and Vite. You need Node 24, or 22.22.2 and up.

```
npm install
npm start
```

`npm test` runs the tests. Every push to `master` is tested and published to
GitHub Pages.

## Data

`src/talks.json` holds 228 popular talks from the
[TED Talks dataset](https://www.kaggle.com/rounakbanik/ted-talks) by Rounak
Banik, shortened to the fields used here. That file is shared under the
dataset's licence, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
Ratings and views are from September 2017.
