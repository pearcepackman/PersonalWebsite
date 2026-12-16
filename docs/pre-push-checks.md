# Pre-Push Checks

Run this process before any commit/push is proposed. Claude never runs `git commit` or `git push`. This process ends with a proposed commit message for Pearce to use himself.

## 1. Scope the diff
- `git status` / `git diff` to see exactly what changed and why
- If the diff includes anything unrelated to the current task, flag it before continuing

## 2. Check confidentiality
The repo is public, so a push publishes every file in it, not just the site. Check three places:
- **The diff**, including comments, docs, file names and new untracked files
- **The built site**: run `npm run build` and search `dist/`, including `llms.txt` and the meta tags
- **The resume PDF**: read the text of `public/websiteResume.pdf`, since searching the repo won't look inside it

None of them should contain:
- Internal product, system or project names from work
- Client names
- Dollar figures or cost comparisons
- Comparisons with vendors or competitors

Describe the work generically instead. If something turns up, stop and tell Pearce. Don't repeat the name in a committed file, even as an example of what to avoid.

## 3. Review like a senior engineer
- Correctness: does the change actually do what it's supposed to, including edge cases
- Consistency: does it follow [frontend-standards.md](frontend-standards.md) (tokens, glass, shared components, motion) instead of introducing one-off styling
- Accessibility: alt text on images, semantic elements, focus states not removed
- Mobile: check the diff against the breakpoints already in `src/index.css`, and look for sideways scroll at 320px
- Safari: load the build in WebKit at phone size, not just Chrome's mobile view. Every iPhone browser is WebKit, and layout bugs there don't show up in Chrome
- No JS and reduced motion: everything is still readable
- Security: no secrets, no unvalidated input reaching external calls

## 4. Two outside reviews
Build the site, serve `dist/`, and run two agents on it at the same time. Do this for any change a visitor can see. Skip it for docs-only or one-line changes.
- **The breaker** tries to break what changed since the last review, in Chrome and WebKit, then reads that code for bugs. Give it the list of changes and about 5 minutes. It picks the few tests most likely to fail for each change, not every size and setting. Save the full sweep (odd sizes, zoom, keyboard only, slow network, no JavaScript, back button) for a redesign or a big layout change.
- **The skeptic** is a busy, cynical first-time visitor. It gets about 20 seconds with the page before it sees any code or background, writes down what it remembers, then goes back and picks apart the content and design.

Rules for both:
- Report only, no edits
- Every finding needs proof: steps to reproduce, a screenshot or a quoted line
- Rank by how much it matters. "This is fine" is an allowed answer, and padding isn't

Check each finding before passing it on, and drop the ones that don't hold up. Full prompts are in `docs/drafts/review-agents.md`, which is local only.

## 5. Propose fixes, get sign-off
- Combine everything into one short punch list
- Wait for Pearce to approve before making changes
- Apply only what was agreed

## 6. Check for test gaps
- There's no test suite right now. `npm run build` has to pass, and the built page should load with no console or hydration errors
- If the change touches logic (state transitions, keyboard handling, data transforms), try it in the browser and say what was checked
- If logic gets complicated enough to need real tests, suggest adding them. Skip tests for pure visual/CSS changes

## 7. CI, deploy and docs
- **CI** (`.github/workflows/ci.yml`): does it still cover what changed? Check that the Node version is supported and matches Netlify, and that the actions aren't outdated. If something broke that CI could have caught, suggest a check for it
- **Deploy** (`netlify.toml`): does the change need a redirect, a header or a build setting?
- **Dependencies**: run `npm audit`, and remove packages nothing imports
- **Docs**: update anything the change made wrong in `README.md`, `docs/`, `public/llms.txt`, `sitemap.xml` and the meta tags in `index.html`
- Suggest CI and deploy changes in the punch list. Only add one that earns its upkeep

## 8. Provide a commit message
- Pearce's convention (used in ~90% of his commits) is a short prefix tag + comma-separated list, not a prose sentence:
  ```
  Added: project videos, favicon, sitemap
  Fixed: broken resume link
  Updated: README tech stack
  Added/Fixed: mobile nav menu, glass effect bug
  ```
  Match this format by default. Pick whichever tag(s) fit (`Added`, `Fixed`, `Updated`, `Added/Fixed`, or similar) and list the changes tersely, in about 50 characters. Only fall back to a prose message if the change is complex enough that a tag+list can't capture it, and ask first.
- End with the standard Co-Authored-By trailer
- Pearce runs the actual `git add` / `git commit` / `git push`
