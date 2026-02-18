# Prep-In 🚀

**Your Ultimate Interview Preparation Tool for Software Developers**

Prep-In is a modern, feature-rich web application designed to help developers ace their technical interviews. Built with Next.js 16, React 19, and TypeScript, it provides an interactive learning experience with practice questions, mock interviews, and comprehensive study materials.

---

## ✨ Features

### 🎯 Core Functionality
- **Interactive Practice Questions**: 200+ curated questions across HTML, CSS, JavaScript, React, Next.js, and Node.js
- **Mock Interview Mode**: Timed sessions simulating real interview conditions
- **Code Editor**: Built-in Monaco-style editor with syntax highlighting
- **Code Execution Engine**: Safe JavaScript execution with test case validation
- **Study Materials**: Structured learning paths with theory, examples, and takeaways
- **Progress Tracking**: Real-time tracking of solved questions and topic mastery
- **Daily Goals**: Gamified learning with streak tracking

### 💪 Technical Highlights
- ⚡ **Next.js 16** with App Router and React Server Components
- 🎨 **Tailwind CSS v4** for modern, responsive design
- 🔥 **Firebase-ready** authentication system
- 💾 **IndexedDB** for persistent local storage
- 🎭 **Framer Motion** for smooth animations
- 📱 **PWA Support** with offline capabilities
- 🛡️ **TypeScript** for type safety
- 🎯 **Error Boundaries** for graceful error handling

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Prep-In

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
Prep-In/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── practice/          # Practice questions
│   │   ├── study/             # Study materials
│   │   ├── mock/              # Mock interviews
│   │   └── profile/           # User profile
│   ├── components/            # Reusable React components
│   │   ├── CodeEditor.tsx     # Code editor component
│   │   ├── ErrorBoundary.tsx  # Error handling
│   │   └── ...
│   ├── context/               # React Context providers
│   │   └── AuthContext.tsx    # Authentication state
│   ├── hooks/                 # Custom React hooks
│   │   └── useProgress.ts     # Progress tracking
│   ├── lib/                   # Utilities
│   │   ├── codeExecution.ts   # Code execution engine
│   │   ├── indexedDB.ts       # Database utilities
│   │   └── utils.tsx          # Helper functions
│   └── data/                  # Static data
│       └── mockData.ts        # Mock user & questions
│
└── public/
    └── local_db/              # Question & study banks
        ├── JavaScript/
        ├── HTML/
        ├── CSS/
        └── React/
```

---

## 🎓 How to Use

### 1. **Browse Topics**
Navigate to the home page and select a topic (HTML, CSS, JavaScript, React, etc.)

### 2. **Practice Questions**
- View questions organized by difficulty (Junior/Mid/Senior)
- Write code in the integrated editor
- Run tests to validate your solution
- View explanations and answers

### 3. **Mock Interviews**
- Select topics and duration
- Answer questions under time pressure
- Get instant feedback on your performance

### 4. **Study Materials**
- Read structured lessons with theory
- Explore code examples
- Save bookmarks for later review

### 5. **Track Progress**
- View statistics by topic
- Maintain daily streak
- Monitor improvement over time

---

## 🔧 Key Technologies

| Technology | Purpose |
|------------|---------|
| Next.js 16 | React framework with App Router |
| React 19 | UI library with latest features |
| TypeScript | Type-safe development |
| Tailwind CSS v4 | Utility-first styling |
| CodeMirror | Code editor component |
| Framer Motion | Animation library |
| IndexedDB | Local database storage |
| Zustand | Lightweight state management |

---

## 🛠️ Development Roadmap

### ✅ Phase 1: Foundation (COMPLETED)
- [x] Fix Tailwind CSS v4 syntax errors
- [x] Improve state management (no window reloads)
- [x] Add error boundaries
- [x] Update metadata

### ✅ Phase 2: Core Features (COMPLETED)
- [x] Implement code execution engine
- [x] Complete mock interview session
- [x] Build question banks (HTML, CSS, React, JS)
- [x] Implement study material system
- [x] Add IndexedDB for persistence

### 🚧 Phase 3: Backend Integration (NEXT)
- [ ] Firebase Authentication
- [ ] User profile sync across devices
- [ ] Cloud storage for progress
- [ ] Real-time leaderboard

### 🔮 Phase 4: Advanced Features (FUTURE)
- [ ] AI-powered answer evaluation
- [ ] Spaced repetition algorithm
- [ ] Performance analytics dashboard
- [ ] Social features (share progress, challenges)
- [ ] More topics (System Design, Algorithms, Backend)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 Adding New Questions

Questions are stored in `/public/local_db/[Topic]/practice/` as JSON files.

Format:
```json
{
  "id": "unique-id",
  "question": "Question text",
  "answer": "Answer text",
  "explanation": "Detailed explanation",
  "difficulty": "Junior | Mid | Senior",
  "type": "theory | code",
  "codeSnippet": "Optional code example",
  "testCases": [{"input": any, "output": any}]
}
```

---

## 🐛 Known Issues

- Code execution is limited to JavaScript only (no backend languages yet)
- Study materials incomplete for Node.js and Next.js topics
- No mobile app (web only, but PWA-ready)
