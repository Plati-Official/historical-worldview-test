# Historical Worldview Test

A static questionnaire about historical interpretation. It uses 70 source questions and produces ten independent bipolar scores. It runs in the browser with no accounts, analytics, dependencies, API keys or build step. The presentation draws on the bipolar result bars of [8values](https://8values.github.io/) and [9Axes](https://9axes.github.io/).

## Run locally

With Node.js 22 or later, open a terminal in the project directory and run:

```sh
node tools/preview.mjs
```

Open the loopback address printed by the server. It serves the site under a repository-style subdirectory to check relative paths. Press Ctrl+C to stop the server. The published website needs only static hosting. Local testing uses HTTP because browsers restrict JavaScript modules opened directly from disk.

## Project files

| Path | Purpose |
| --- | --- |
| `index.html`, `quiz.html`, `results.html`, `about.html` | Homepage, questionnaire, profile and axis explanations |
| `css/style.css` | Palette, layout, typography, mobile and print styles |
| `js/questions.js` | Ordered source questions, answer labels, wording, uncertainty flags and signed weights |
| `images/questions/` | Numbered 960 × 540 JPEG illustrations |
| `js/axes.js` | Ordered pole names, colors and editorial interpretations |
| `js/scoring.js` | Raw totals, attainable bounds, normalization, intensity bands and share encoding |
| `js/storage.js` | Local progress scoped to the website path |
| `js/home.js`, `js/quiz.js`, `js/results.js`, `js/about.js` | Page behavior |
| `tests/scoring.test.js` | Dependency-free Node test suite |
| `tools/preview.mjs` | Dependency-free local development server |

## Edit questions or scoring

The two original Word documents are excluded from Git by `.gitignore`. The app uses the extracted data in `js/questions.js`. Keep question IDs sequential and use each answer’s exact uppercase letter. Labels can skip a letter. Edit the `text` fields for wording. Set `uncertain: true` only for an answer with explicit uncertainty. A substantive zero-point choice has `weights: []` and `uncertain: false`.

Each weight is `[zeroBasedAxisIndex, signedPoints]`. Select the index from the order in `js/axes.js`. Adding to a positive pole or subtracting from a negative pole gives a positive contribution. Adding to a negative pole or subtracting from a positive pole gives a negative contribution. For example, Question 1B has `[[7, 1], [9, -1], [8, 1]]` for +1 Cynicism, +1 Needs and +1 Imperialism. The import maps Universalism to Moral Universalism and Humanity to One Civilization – Humanity.

Questions 8, 52 and 55 skip D in both sources. Question 12C includes both “Different republic” and explicit uncertainty in a single answer. It retains its zero score and counts toward uncertainty. Question 54B retains both source weights, which cancel on the Moral Universalism–Contextualism axis. The pole names follow the scoring document's embedded axis image. About-page descriptions are editorial interpretations.

If you reorder axes or answers, change question identity, or change scoring, update the data and tests together. Increment the storage key version in `js/storage.js` for incompatible saved progress. For score changes, preserve a decoder for old shared results or increment the fragment version and explain the compatibility change. Existing version 1 links use version 1 scoring bounds.

## Replace an illustration

Replace `images/questions/<question ID>.jpg` with a 960 × 540 JPEG. Resize the full illustration to those dimensions for an edge-to-edge image. The homepage and link preview also use Question 10’s image. If you publish to a different address, update the absolute `og:image` URL in `index.html`.

## Normalization and interpretation

The engine recalculates totals from one selected answer per question. For each axis, it sums the largest available per-question contribution to find the positive bound and the smallest to find the negative bound. Both bounds use the complete questionnaire. A score of zero starts at 50%. For a nonzero score the positive percentage is `50 + 50 × raw / denominator`, where the denominator is the positive bound for positive raw totals and the absolute negative bound for negative totals. Zero denominators return 50%. Values are clamped to 0–100. The second pole is the complement. Display values use complementary tenths so the printed pair adds to 100.0%.

The app uses the unrounded dominant percentage to select an intensity band. Edit `intensityBands` in `js/scoring.js` for different upper thresholds. Edit colors and pole descriptions in `js/axes.js` and the page styling in `css/style.css`. PNG export uses the same axis colors and percentages, with typography and spacing defined in `js/results.js`.

Each new attempt shuffles all 70 question IDs. Browser storage keeps that order, the resume position and answer labels keyed by question ID. Attempts saved before shuffling was introduced keep their original sequence. The share URL fragment contains a format version, ten aggregate raw scores and the uncertainty count. If storage is unavailable, the completed quiz passes aggregate results through the same kind of fragment. Results are descriptive and have no statistical validation.

## Run tests

```sh
node --test
```

The tests cover all question IDs, answer counts, irregular labels, manually checked scoring examples, answer replacement, uncertainty, extremes, normalization and result-link encoding.

## Publish on GitHub Pages with GitHub Desktop

1. Open a terminal in this project folder and run `git init -b main` if it is not already a repository.
2. In GitHub Desktop, choose **File → Add local repository**, select this folder, and click **Add repository**.
3. Review the Changes list. Commit the site files to `main`. Confirm that neither original Word file appears in the commit.
4. Click **Publish repository**, select your account, enter a repository name such as `historical-worldview-test`, clear **Keep this code private**, and publish. A public repository supports the free GitHub Pages plan. See [publishing an existing project](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop).
5. On GitHub, open the repository’s **Settings → Pages**. For **Source**, choose **Deploy from a branch**. Select **main** and **/(root)**, then click **Save**. See [configuring the publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
6. After the deployment succeeds, use **Visit site** in Pages settings. On a personal account the address typically looks like `https://YOUR-USERNAME.github.io/historical-worldview-test/`.

For later updates, edit the local files, run the tests, commit in GitHub Desktop and click **Push origin**. GitHub Pages publishes the updated `main` branch. Check the deployment status and reload the public URL.
