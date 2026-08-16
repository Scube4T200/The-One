# 🎯 The One — Real-Time Multiplayer Party Game

A real-time multiplayer social party game where friends answer positive/negative questions about each other, vote anonymously, and score points. Built with React, Socket.IO, and Express.

> *"Who among you is... the one?"*

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 8, Tailwind CSS v4 |
| **Backend** | Node.js, Express, Socket.IO |
| **Database** | None — in-memory state (by design) |
| **Architecture** | Server-authoritative, state machine, room-based |

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher

### 1. Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Run

Open **two terminals**:

```bash
# Terminal 1 — Start the server
cd server
npm run dev
```

```bash
# Terminal 2 — Start the client
cd client
npm run dev
```

### 3. Play

1. Open `http://localhost:5173` in your browser
2. Enter your name and click **Create Room**
3. Copy the 4-letter room code
4. Open a second browser tab to `http://localhost:5173`
5. Enter the room code and a different name, click **Join Room**
6. The host can now click **Start Game**!

## 📁 Project Structure

```
the-one/
├── server/
│   ├── server.js              # Express + Socket.IO entry point
│   ├── state.js               # In-memory Room/Player state manager
│   └── handlers/
│       └── roomHandlers.js    # Socket.IO event handlers
│
└── client/
    ├── vite.config.js         # Vite + Tailwind v4 config
    ├── index.html             # HTML shell with Google Fonts
    └── src/
        ├── main.jsx           # React entry point
        ├── App.jsx            # Root component + screen router
        ├── index.css          # Tailwind v4 + custom design tokens
        ├── context/
        │   └── SocketContext.jsx   # Socket.IO React context
        ├── screens/
        │   ├── HomeScreen.jsx      # Create / Join game UI
        │   └── LobbyScreen.jsx     # Lobby with player grid
        └── components/
            └── PlayerCard.jsx      # Individual player card
```

## 🔌 Socket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `room:create` | Client → Server | Create a room, become host |
| `room:join` | Client → Server | Join an existing room by code |
| `room:leave` | Client → Server | Leave the current room |
| `room:start` | Client → Server | Host starts the game |
| `room:updated` | Server → Client | Broadcast room state to all players |
| `room:left` | Server → Client | Confirm player left |
| `room:error` | Server → Client | Error messages |

## 🎮 Game Phases (State Machine)

```
LOBBY → QUESTION → VOTING → RESULT
  ↑                           │
  └───────────────────────────┘
```

Currently implemented: **LOBBY** phase. Question, Voting, and Result phases coming in future updates.

## ✨ Features

- [x] Real-time room creation with 4-letter codes
- [x] Multiplayer lobby with up to 8 players
- [x] Host controls (start game, host transfer on disconnect)
- [x] Click-to-copy room code
- [x] Auto-reconnection handling
- [x] Glassmorphic dark theme with animated background
- [x] Responsive design (mobile + desktop)
- [ ] Question phase with trait-based prompts
- [ ] Anonymous voting system
- [ ] Scoring with +1 / -1 points
- [ ] Results reveal with animations

## 📄 License

MIT
