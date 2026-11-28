# Deep Dive expansion

Each core class now has an Open Deep Dive link: 24 N5 classes and 36 classes each at N4, N3, N2 and N1 (168 existing classes total). This adds a new study view to those classes, not 168 additional classes.

The view includes context and grammar explanations, worked examples and translations, vocabulary flashcards, exact-reading checks, meaning checks, three model self-review answers, and a learner reflection. Completion requires two correct checks, a written reflection and the learner's three self-review confirmations. It is not an automated writing or pronunciation assessment.

N2/N1 roadmap cards now open guided content for all 72 topics. N5–N3 retain the previous lesson explanations and gain extension notes, additional worked examples where needed, and the interactive Deep Dive workflow. All new material is original draft study content. A qualified Japanese teacher should check level fit, naturalness, translations, accessibility and progression before publication or claims of full JLPT coverage. These pages are not official syllabuses or complete official-length mock exams.

All ten interview scenarios now have five questions, model Japanese answers, English meanings and coaching points (50 turns total, including 20 new follow-up turns). Existing three-turn drafts are expanded when opened, preserving earlier answers. A previously completed three-turn scenario reopens at the first added question.

Reflections (up to 600 characters per class) and completion are stored under `nihonpath-deep-v1`. The backend validates this category and the browser sync isolates it by server user ID. Verified accounts can save it to the server. Guest/unverified progress remains device-local until the account's verification requirements are met; no automatic shared-demo import is performed. My Learning in the server account dashboard includes Deep Dive counts.

## Updating a local installation

Update source and `dist/` files together, including `package.json`, the `server/` changes and the new scripts. Preserve your private `.data/` directory and `.env` file. Stop the old server, run `npm.cmd test`, then `npm.cmd start` and refresh Chrome. Do not overwrite a user database with a source archive.

All 15 current automated checks pass, including a completion-flow simulation for each of the 168 Deep Dive pages, five-turn interview migration and API storage validation. Browser QA also confirmed the N2 page and vocabulary reveal. Audio still relies on a Japanese voice installed on the user's device.
