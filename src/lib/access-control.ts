/**
 * Access Control Utility
 * Determines what content is available to guest vs authenticated users
 */

export type ContentDifficulty = 'basic' | 'intermediate' | 'advanced';
export type ContentType = 'practice' | 'study' | 'mock';

interface AccessRule {
  type: ContentType;
  difficulty?: ContentDifficulty;
  requiresAuth: boolean;
  description: string;
}

// Access rules configuration
const ACCESS_RULES: AccessRule[] = [
  // Practice questions access
  {
    type: 'practice',
    difficulty: 'basic',
    requiresAuth: false,
    description: 'Basic practice questions are free for everyone'
  },
  {
    type: 'practice',
    difficulty: 'intermediate',
    requiresAuth: true,
    description: 'Intermediate questions require login'
  },
  {
    type: 'practice',
    difficulty: 'advanced',
    requiresAuth: true,
    description: 'Advanced questions require login'
  },
  // Study materials access
  {
    type: 'study',
    difficulty: 'basic',
    requiresAuth: false,
    description: 'Basic study materials are free'
  },
  {
    type: 'study',
    difficulty: 'intermediate',
    requiresAuth: false,
    description: 'Intermediate study materials are free'
  },
  {
    type: 'study',
    difficulty: 'advanced',
    requiresAuth: true,
    description: 'Advanced study materials require login'
  },
  // Mock interview access
  {
    type: 'mock',
    requiresAuth: true,
    description: 'Mock interviews require login'
  }
];

/**
 * Check if content is accessible to current user
 */
export function canAccessContent(
  isAuthenticated: boolean,
  contentType: ContentType,
  difficulty?: ContentDifficulty
): boolean {
  const rule = ACCESS_RULES.find(
    r => r.type === contentType && (r.difficulty === difficulty || !r.difficulty)
  );

  if (!rule) {
    // If no rule found, allow access by default
    return true;
  }

  return !rule.requiresAuth || isAuthenticated;
}

/**
 * Get access message for locked content
 */
export function getAccessMessage(
  contentType: ContentType,
  difficulty?: ContentDifficulty
): string {
  const messages: {
    practice: Record<ContentDifficulty, string>;
    study: { advanced: string };
    mock: string;
  } = {
    practice: {
      basic: 'Login to track your progress on basic questions',
      intermediate: 'Login to unlock intermediate practice questions and track your progress',
      advanced: 'Login to unlock advanced practice questions and compete on the leaderboard'
    },
    study: {
      advanced: 'Login to access advanced study materials and deep-dive tutorials'
    },
    mock: 'Login to start mock interviews and get detailed feedback on your performance'
  };

  if (contentType === 'mock') {
    return messages.mock;
  }

  if (contentType === 'practice' && difficulty) {
    return messages.practice[difficulty];
  }

  if (contentType === 'study' && difficulty === 'advanced') {
    return messages.study.advanced;
  }

  return 'Login to unlock premium features';
}

/**
 * Get free content count for showcase
 */
export function getFreeContentCount(): {
  practice: number;
  study: number;
} {
  return {
    practice: 100, // Approximate count of basic questions
    study: 20     // Approximate count of basic + intermediate articles
  };
}

/**
 * Check if user can start a practice session
 */
export function canStartPractice(
  isAuthenticated: boolean,
  difficulty: ContentDifficulty
): { allowed: boolean; reason?: string } {
  const allowed = canAccessContent(isAuthenticated, 'practice', difficulty);
  
  if (!allowed) {
    return {
      allowed: false,
      reason: getAccessMessage('practice', difficulty)
    };
  }

  return { allowed: true };
}

/**
 * Check if user can access study material
 */
export function canAccessStudyMaterial(
  isAuthenticated: boolean,
  difficulty: ContentDifficulty
): { allowed: boolean; reason?: string } {
  const allowed = canAccessContent(isAuthenticated, 'study', difficulty);
  
  if (!allowed) {
    return {
      allowed: false,
      reason: getAccessMessage('study', difficulty)
    };
  }

  return { allowed: true };
}

/**
 * Check if user can start mock interview
 */
export function canStartMockInterview(
  isAuthenticated: boolean
): { allowed: boolean; reason?: string } {
  const allowed = canAccessContent(isAuthenticated, 'mock');
  
  if (!allowed) {
    return {
      allowed: false,
      reason: getAccessMessage('mock')
    };
  }

  return { allowed: true };
}

/**
 * Filter questions by access level
 */
export function filterAccessibleQuestions<T extends { difficulty: string }>(
  questions: T[],
  isAuthenticated: boolean
): T[] {
  return questions.filter(q => {
    const difficulty = q.difficulty.toLowerCase() as ContentDifficulty;
    return canAccessContent(isAuthenticated, 'practice', difficulty);
  });
}

/**
 * Get recommended action for locked content
 */
export function getRecommendedAction(contentType: ContentType): {
  primary: string;
  secondary: string;
} {
  if (contentType === 'mock') {
    return {
      primary: 'Login to Start Mock Interview',
      secondary: 'Create a free account to access mock interviews'
    };
  }

  return {
    primary: 'Login to Unlock',
    secondary: 'Create a free account to access all features'
  };
}
