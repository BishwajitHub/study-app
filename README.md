# Group Study App — Starter Project

A working starter with:
- Login/Signup (Firebase Auth)
- List of study groups (Firestore)
- Real-time group text chat (Firestore)
- Group video/voice calls (Agora)

## 1. Install Node.js
If you don't have it: download from https://nodejs.org (choose the LTS version).

## 2. Open this folder in VS Code
File > Open Folder > select `study-app`.

## 3. Install the project's dependencies
Open the VS Code terminal (Terminal > New Terminal) and run:
```
npm install
```

## 4. Set up Firebase (free) — for login + chat
1. Go to https://console.firebase.google.com and create a new project.
2. Click the **</> (web app)** icon to register a web app.
3. Copy the config object it shows you.
4. Paste those values into `src/lib/firebase.js`.
5. In the Firebase console:
   - Go to **Authentication > Sign-in method** and enable **Email/Password**.
   - Go to **Firestore Database** and click **Create database** (start in test mode — fine while learning).

## 5. Set up Agora (free) — for video/voice calls
1. Go to https://console.agora.io and create a free account.
2. Create a new project, choose **App ID (Testing mode)** — no token needed.
3. Copy your **App ID**.
4. Paste it into `src/lib/agora.js`.

## 6. Run the app
```
npm run dev
```
Then open the link it gives you (usually http://localhost:5173/) in your browser.

## 7. Try it out
1. Sign up with an email/password.
2. Create a study group.
3. Click into it — you'll see chat + a "Join Call" button.
4. Open the same URL in a second browser tab (or on your phone) and sign up
   as a different user, join the same group, and click "Join Call" — you'll
   see and hear each other.

## How the pieces fit together
- `src/lib/firebase.js` — connects the app to your Firebase project
- `src/lib/agora.js` — connects the app to your Agora project
- `src/components/Login.jsx` — sign up / log in
- `src/components/GroupList.jsx` — see/create study groups
- `src/components/GroupRoom.jsx` — the main screen for one group (combines chat + video)
- `src/components/Chat.jsx` — real-time text messages for a group
- `src/components/VideoCall.jsx` — video/voice call for a group

## What to build next (once this works)
- Add group "join by code/link" so people can join groups they didn't create
- Show who's currently online in a group
- Add screen sharing (Agora supports this with a couple extra lines)
- Add file/notes sharing in the chat
- Make it look more like a real app (custom styling, your own colors/logo)
