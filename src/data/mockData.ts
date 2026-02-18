import { nanoid } from 'nanoid';

export type Category = 'HTML' | 'CSS' | 'JavaScript' | 'React' | 'Next.js' | 'Node.js' | 'SystemDesign';
export type QuestionType = 'theory' | 'code';
export type Difficulty = 'Junior' | 'Mid' | 'Senior';

export interface Question {
    id: string;
    category: Category;
    type: QuestionType;
    difficulty: Difficulty;
    question: string;
    answer?: string; // For theory
    explanation: string;
    codeSnippet?: string; // Initial code for coding challenges
    testCases?: { input: any; output: any }[]; // For coding challenges
}

export interface UserProfile {
    name: string;
    email: string;
    avatar: string;
    streak: number;
    totalSolved: number;
    progress: Record<Category, number>; // Percentage
    joinedAt?: string;
}

export const MOCK_USER: UserProfile = {
    name: "Senior Dev Candidate",
    email: "dev@example.com",
    avatar: "S",
    streak: 5,
    totalSolved: 42,
    progress: {
        HTML: 80,
        CSS: 60,
        JavaScript: 45,
        React: 70,
        "Next.js": 30,
        "Node.js": 20,
        SystemDesign: 10
    }
};

export const QUESTIONS: Question[] = [
    // HTML
    {
        id: 'h1',
        category: 'HTML',
        type: 'theory',
        difficulty: 'Senior',
        question: 'Explain the difference between <script>, <script async> and <script defer>.',
        explanation: 'Normal scripts block parsing. Async downloads in parallel and executes ASAP (blocking parsing then). Defer downloads in parallel but executes only after parsing is complete (DOMContentLoaded).',
        answer: 'Normal: Pauses parsing. Async: Fetches in parallel, executes immediately. Defer: Fetches in parallel, executes after HTML parsing.'
    },
    // CSS
    {
        id: 'c1',
        category: 'CSS',
        type: 'theory',
        difficulty: 'Senior',
        question: 'How does the CSS Stacking Context work? What creates a new stacking context?',
        explanation: 'A stacking context is a three-dimensional conceptualization of HTML elements along an imaginary z-axis. Created by: Root element, position absolute/relative with z-index, opacity < 1, transform/filter/perspective properties, etc.',
        answer: 'It determines the rendering order (z-axis). Created by z-index w/ position, specific properties like opacity, transform, filter, etc.'
    },
    {
        id: 'j1',
        category: 'JavaScript',
        type: 'code',
        difficulty: 'Senior',
        question: 'Implement a function `debounce(fn, delay)` that limits how often a function can be called.',
        codeSnippet: `function debounce(fn, delay) {
  // Your code here
}`,
        answer: `function debounce(fn, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}`,
        explanation: 'Debouncing ensures that a function is not called again until a certain amount of time has passed since the last call.',
        testCases: []
    },
    {
        id: 'j2',
        category: 'JavaScript',
        type: 'theory',
        difficulty: 'Senior',
        question: 'What is the Event Loop and how does it handle Microtasks vs Macrotasks?',
        explanation: 'The Event Loop monitors the Call Stack and Callback Queue. Microtasks (Promises, MutationObserver) have higher priority and are executed immediately after the current script, before any Macrotasks (setTimeout, setInterval).',
        answer: 'Event loop coordinates execution. Microtasks (Promises) run before Macrotasks (setTimeout) and before rendering.'
    },
    // React
    {
        id: 'r1',
        category: 'React',
        type: 'theory',
        difficulty: 'Senior',
        question: 'Explain React Fiber and how it enables concurrent rendering.',
        explanation: 'Fiber is the new reconciliation engine. It breaks rendering work into units (fibers) that can be paused, aborted, or reused. This allows React to prioritize updates (like user input) over expensive renders.',
        answer: 'Re-implementation of core algorithm. Breaks work into chunks, allowing pausing/prioritizing updates (Concurrent Mode).'
    },
    // System Design
    {
        id: 's1',
        category: 'SystemDesign',
        type: 'theory',
        difficulty: 'Senior',
        question: 'Design a scalable frontend architecture for a large E-commerce dashboard.',
        explanation: 'Key points: Micro-frontends (Module Federation) vs Monorepo. State Management (Server State via React Query vs Global UI State). Performance (Lazy loading routes, Code splitting). atomic design for components.',
        answer: 'Focus on Modularity, Performance, and Maintainability. Use Feature-based folder structure, React Query for API state, and Code Splitting.'
    }
];
