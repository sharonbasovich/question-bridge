# Question Bridge

Turn a stuck study moment into a concrete question for office hours. Enter your goal, what you tried, what happened, and what you want help with. Copy only what you choose to share.

## Try the prototype

Open `index.html` directly in a browser. No sign-in, backend, dependency install, telemetry or local storage. The browser may require a secure origin for clipboard access; the app falls back to selecting the card for manual copying.

Choose **Load an example** for a fictional word-count bug, then **Copy question**. The example won't overwrite notes. **Clear notes** resets the form and restores keyboard focus.

## Verification

Run `node --test engine.test.mjs` to check incomplete inputs, formatting and edge cases. The exact standalone app was also exercised in real Chrome for example input, keyboard interactions, overwrite protection, reset focus and clipboard.

Built during the Creators AI Winter Challenge using HTML, CSS, and JavaScript. AI assisted implementation, tests, and demo narration; the app itself does not use an AI service. No real student data is included.
