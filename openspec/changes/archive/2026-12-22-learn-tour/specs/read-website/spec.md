## MODIFIED Requirements

### Requirement: Promo videos
The Learn page SHALL open with a tour of the app's features on video. A case of Learn, and a blog post with `video` in its front matter, MAY show a promo video of the real app. It SHALL be served by the site from `public/media/learn/<slug>/` (MP4, optionally WebM, at most 6 MB each, a poster, English captions and a `<slug>.media.json` with its duration and transcript), without sound, with controls, never playing or loading before the visitor asks, and with its transcript under it.

#### Scenario: A visitor who does not play it
- **WHEN** a visitor opens a page with a video and does not press play
- **THEN** they see the poster and can open the transcript, and the video is not downloaded

#### Scenario: A video that breaks the rules
- **WHEN** a video has no captions, is larger than 6 MB, plays on its own or is missing
- **THEN** `npm run check:dist` fails and names the page
