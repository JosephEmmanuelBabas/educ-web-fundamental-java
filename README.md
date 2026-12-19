# Javacademy: Learn Java Programming

A beginner-friendly learning website for the basics of Java programming. It has lesson modules, video lessons, code examples with an in-browser practice runner, a glossary, quizzes, and progress tracking.

- **Live site:** https://javacademy-xyz.vercel.app/
- **Repository:** https://github.com/JosephEmmanuelBabas/educ-web-fundamental-java
- **Lesson videos (for running locally):** [`videos.zip` on the v1.0 release](https://github.com/JosephEmmanuelBabas/educ-web-fundamental-java/releases/tag/v1.0)

## Team

| Name | Role |
|---|---|
| Mark Anthony D. Manzon | Project Leader |
| Joseph Emmanuel V. Babas | Front-end Developer |
| James David L. Lumayno | Quality Assurance Tester |
| Denzel Gabriel M. Sarmiento | UI/UX Designer |
| John David G. Romero | The GOAT |

## Run it locally

No backend, build step or Java installation is needed. It is a static website.

1. Clone or download this repository.
2. **Set up the lesson videos** (see the next section). Without them, the site works but the video player stays empty.
3. Open the folder in VS Code and start **Live Server** on `index.html`.

## ⚠️ Lesson videos: required for running locally

The lesson videos are about 400 MB, too large for the repository, so they are **not included when you clone it**.

- **On the live site** the videos play from YouTube. Nothing to set up.
- **On your computer** the site plays the files from the `videos/` folder instead. You have to add them yourself:

1. Download **`videos.zip`** from the [v1.0 release](https://github.com/JosephEmmanuelBabas/educ-web-fundamental-java/releases/tag/v1.0) (under *Assets*).
2. Extract it **into the project folder**, the same folder as `index.html`.
3. Check the result. The `.mp4` files must sit **directly inside `videos/`**:

```
✅ Correct                                 ❌ Wrong (an extra folder)
educ-web-fundamental-java/                 educ-web-fundamental-java/
├── index.html                             ├── index.html
└── videos/                                └── videos/
    ├── Intro_Module_1.mp4                     └── videos/
    ├── Module_2.mp4                               ├── Intro_Module_1.mp4
    └── ...                                        └── ...
```

Some unzip tools ("Extract to videos\\") create that extra folder. If yours does, move the `.mp4` files up one level and delete the empty folder.

**Do not rename, move or re-organize the video files.** The site looks for these exact paths, and a video with a wrong path or name will not play:

```
videos/Intro_Module_1.mp4
videos/Module_2.mp4
videos/Module_3.mp4
videos/Module_4.mp4
videos/Module_5.mp4
videos/Module_6.mp4
videos/Module_7.mp4
videos/Module_8.mp4
videos/Module_9.mp4
videos/Module_10.mp4
```

> The video files are ignored by git (`.gitignore`) and by Vercel (`.vercelignore`), so they never get committed or deployed by mistake.

### How the site picks a video

The list is at the top of `script.js`, in `VIDEO_SOURCES`. Each lesson has a `local` file and a `youtube` link:

- Opened on your computer (`localhost`, `127.0.0.1` or opened as a file), it plays the **local** file.
- Deployed (Vercel), it plays the **YouTube** link.
- If one is missing, it falls back to the other.

To change a video, edit its entry there.

## File structure

```
educ-web-fundamental-java/
├── index.html         The page: all sections (modules, videos, examples, glossary, quiz, progress, team)
├── style.css          All styling, including the responsive layout
├── script.js          All behavior: video sources, lessons, quiz, glossary, progress, practice runner
├── DESIGN_NOTES.md    Design principles and accessibility notes
├── images/
│   ├── logo.svg / logo.png
│   └── photo/         Team photos
└── videos/            Lesson videos (download separately, see above)
```

## Deployment

The site is deployed on Vercel from this repository. The `videos/` folder is excluded through `.vercelignore`, and the deployed site plays the lessons from YouTube.

---

For educational purposes only. © 2026 Javacademy: Learn Java Programming.
