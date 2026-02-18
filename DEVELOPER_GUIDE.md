# Developer Guide - Prep-In

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [State Management](#state-management)
3. [Code Execution Engine](#code-execution-engine)
4. [Adding New Features](#adding-new-features)
5. [Best Practices](#best-practices)
6. [Troubleshooting](#troubleshooting)

---

## Architecture Overview

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State**: React Context + Zustand
- **Storage**: IndexedDB + localStorage
- **Code Editor**: CodeMirror (via @uiw/react-codemirror)

### Folder Structure Philosophy
```
src/
├── app/          # Routes (Next.js App Router)
├── components/   # Reusable UI components
├── context/      # Global state (Auth, Theme)
├── hooks/        # Custom React hooks
├── lib/          # Utilities & business logic
└── data/         # Static/mock data
```

---

## State Management

### Authentication (Context API)
Located in `src/context/AuthContext.tsx`

```typescript
const { user, login, logout, updateUser } = useAuth();
```

**Key Methods:**
- `login()`: Mock login (replace with Firebase)
- `logout()`: Clear user session
- `updateUser(user)`: Update user without reload

### Progress Tracking (Custom Hook)
Located in `src/hooks/useProgress.ts`

```typescript
const { user, stats, markAsSolved } = useProgress();

// Mark question as solved
markAsSolved(questionId, category);
```

**Features:**
- Real-time progress updates (no page reload)
- Automatically updates localStorage
- Syncs with AuthContext

### Local Storage Keys
```typescript
"prep_in_user"         // User profile data
"study_bookmarks"      // Bookmarked study materials
"study_progress"       // Study completion tracking
```

### IndexedDB (Future)
Located in `src/lib/indexedDB.ts`

```typescript
import { 
  markQuestionAsSolved, 
  getSolvedQuestions,
  saveUserProgress 
} from '@/lib/indexedDB';
```

---

## Code Execution Engine

Located in `src/lib/codeExecution.ts`

### How It Works
1. User writes JavaScript code in CodeEditor
2. Code is wrapped in a safe execution context
3. Function constructor executes code (safer than eval)
4. Console outputs are captured
5. Test cases are validated
6. Results returned with execution time

### Usage Example
```typescript
import { executeCode } from '@/lib/codeExecution';

const result = await executeCode(userCode, testCases);
if (result.success) {
  console.log(result.output);
} else {
  console.error(result.error);
}
```

### Security Considerations
- Uses Function constructor (safer than eval)
- No access to real console or DOM
- Timeout protection (can be added)
- Sandboxed execution

### Limitations
- JavaScript only (no Node.js APIs)
- Synchronous code only
- No network requests
- No file system access

---

## Adding New Features

### 1. Adding a New Topic

**Step 1**: Create folder structure
```bash
mkdir -p public/local_db/[TOPIC]/practice
mkdir -p public/local_db/[TOPIC]/study_material
```

**Step 2**: Create index.json
```json
// public/local_db/[TOPIC]/practice/index.json
{
  "language": "TOPIC_NAME",
  "practice_sets": [
    {"level": "basic", "file": "basic.json", "count": 10}
  ]
}
```

**Step 3**: Create questions
```json
// public/local_db/[TOPIC]/practice/basic.json
[
  {
    "id": "unique-id",
    "question": "Question text",
    "answer": "Answer",
    "explanation": "Detailed explanation",
    "difficulty": "Junior | Mid | Senior",
    "type": "theory | code",
    "codeSnippet": "// Optional code"
  }
]
```

**Step 4**: Update home page topics
```typescript
// src/app/page.tsx
const topics = [
  { id: "newtopic", title: "New Topic", count: 10, icon: <Icon /> }
];
```

### 2. Adding a New Component

```typescript
// src/components/MyComponent.tsx
"use client"; // If it uses hooks/state

import { useState } from 'react';

interface MyComponentProps {
  title: string;
  onAction?: () => void;
}

export function MyComponent({ title, onAction }: MyComponentProps) {
  return (
    <div className="p-4 rounded-lg bg-card">
      <h3>{title}</h3>
    </div>
  );
}
```

### 3. Adding a New Hook

```typescript
// src/hooks/useMyHook.ts
"use client";

import { useState, useEffect } from 'react';

export function useMyHook() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Logic here
  }, []);

  return { data };
}
```

---

## Best Practices

### React/Next.js
- ✅ Use "use client" only when needed (hooks, events)
- ✅ Prefer Server Components for static content
- ✅ Use dynamic imports for heavy components
- ✅ Implement error boundaries
- ✅ Use loading.tsx for Suspense boundaries

### TypeScript
- ✅ Define interfaces for all props
- ✅ Avoid `any` type
- ✅ Use type inference when obvious
- ✅ Export types from data models

### Styling (Tailwind)
- ✅ Use Tailwind utility classes
- ✅ Extract repeated patterns to components
- ✅ Use CSS variables for theme colors
- ✅ Mobile-first responsive design

### State Management
- ✅ Keep state as local as possible
- ✅ Use Context for truly global state
- ✅ Avoid prop drilling (use composition)
- ✅ Memoize expensive computations

### Performance
- ✅ Use React.memo() for expensive renders
- ✅ Implement code splitting
- ✅ Optimize images (use next/image)
- ✅ Lazy load routes

---

## Troubleshooting

### Issue: Changes not reflecting
**Solution**: 
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### Issue: TypeScript errors
**Solution**:
```bash
# Restart TypeScript server in VS Code
Cmd+Shift+P -> "TypeScript: Restart TS Server"
```

### Issue: Tailwind classes not working
**Solution**:
1. Check `tailwind.config.ts` content paths
2. Restart dev server
3. Check for Tailwind v4 syntax (bg-linear-to-br not bg-gradient-to-br)

### Issue: "use client" errors
**Solution**:
- Add "use client" to files using hooks, useState, useEffect
- Server Components can't use browser APIs

### Issue: IndexedDB not working
**Solution**:
- IndexedDB only works in browser (not SSR)
- Check if browser supports IndexedDB
- Use try-catch with fallback to localStorage

---

## Testing

### Manual Testing Checklist
- [ ] Can navigate all routes
- [ ] Questions load correctly
- [ ] Code execution works
- [ ] Progress tracking updates
- [ ] Mock interview timer works
- [ ] Study materials display
- [ ] Profile page shows stats
- [ ] Responsive on mobile

### Future: Automated Testing
```bash
# Install testing libraries (when ready)
npm install -D @testing-library/react @testing-library/jest-dom vitest
```

---

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
```

---

## Contributing Guidelines

1. **Branch Naming**: `feature/feature-name` or `fix/bug-name`
2. **Commit Messages**: Use conventional commits
   - `feat: add new feature`
   - `fix: resolve bug`
   - `docs: update documentation`
3. **Code Review**: All PRs require review
4. **Testing**: Test on mobile + desktop before PR

---

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Happy Coding! 🚀**
