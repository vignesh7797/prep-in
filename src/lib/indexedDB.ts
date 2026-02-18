// IndexedDB utilities for persistent storage
// Provides better storage than localStorage with more capacity

const DB_NAME = 'PrepInDB';
const DB_VERSION = 1;
const STORES = {
    USER_PROGRESS: 'userProgress',
    SOLVED_QUESTIONS: 'solvedQuestions',
    BOOKMARKS: 'bookmarks',
    STUDY_PROGRESS: 'studyProgress',
};

let db: IDBDatabase | null = null;

/**
 * Initialize IndexedDB
 */
export async function initDB(): Promise<IDBDatabase> {
    if (db) return db;

    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            db = request.result;
            resolve(db);
        };

        request.onupgradeneeded = (event) => {
            const database = (event.target as IDBOpenDBRequest).result;

            // Create stores if they don't exist
            if (!database.objectStoreNames.contains(STORES.USER_PROGRESS)) {
                database.createObjectStore(STORES.USER_PROGRESS, { keyPath: 'userId' });
            }
            if (!database.objectStoreNames.contains(STORES.SOLVED_QUESTIONS)) {
                const store = database.createObjectStore(STORES.SOLVED_QUESTIONS, { keyPath: 'id', autoIncrement: true });
                store.createIndex('questionId', 'questionId', { unique: false });
                store.createIndex('solvedAt', 'solvedAt', { unique: false });
            }
            if (!database.objectStoreNames.contains(STORES.BOOKMARKS)) {
                database.createObjectStore(STORES.BOOKMARKS, { keyPath: 'id', autoIncrement: true });
            }
            if (!database.objectStoreNames.contains(STORES.STUDY_PROGRESS)) {
                database.createObjectStore(STORES.STUDY_PROGRESS, { keyPath: 'topicId' });
            }
        };
    });
}

/**
 * Generic get operation
 */
export async function getFromStore<T>(storeName: string, key: IDBValidKey): Promise<T | null> {
    const database = await initDB();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(storeName, 'readonly');
        const store = transaction.objectStore(storeName);
        const request = store.get(key);

        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Generic put operation
 */
export async function putToStore<T>(storeName: string, data: T): Promise<void> {
    const database = await initDB();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        const request = store.put(data);

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

/**
 * Get all items from a store
 */
export async function getAllFromStore<T>(storeName: string): Promise<T[]> {
    const database = await initDB();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(storeName, 'readonly');
        const store = transaction.objectStore(storeName);
        const request = store.getAll();

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Delete from store
 */
export async function deleteFromStore(storeName: string, key: IDBValidKey): Promise<void> {
    const database = await initDB();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        const request = store.delete(key);

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

/**
 * Mark question as solved
 */
export async function markQuestionAsSolved(questionId: string, category: string): Promise<void> {
    const solvedQuestion = {
        questionId,
        category,
        solvedAt: new Date().toISOString(),
    };
    await putToStore(STORES.SOLVED_QUESTIONS, solvedQuestion);
}

/**
 * Get all solved questions
 */
export async function getSolvedQuestions(): Promise<Array<{ questionId: string; category: string; solvedAt: string }>> {
    return getAllFromStore(STORES.SOLVED_QUESTIONS);
}

/**
 * Save user progress
 */
export async function saveUserProgress(userId: string, progress: any): Promise<void> {
    await putToStore(STORES.USER_PROGRESS, { userId, ...progress, updatedAt: new Date().toISOString() });
}

/**
 * Get user progress
 */
export async function getUserProgress(userId: string): Promise<any> {
    return getFromStore(STORES.USER_PROGRESS, userId);
}

/**
 * Add bookmark
 */
export async function addBookmark(topic: string, id: string, title: string): Promise<void> {
    const bookmark = {
        topic,
        contentId: id,
        title,
        createdAt: new Date().toISOString(),
    };
    await putToStore(STORES.BOOKMARKS, bookmark);
}

/**
 * Get all bookmarks
 */
export async function getBookmarks(): Promise<Array<{ topic: string; contentId: string; title: string }>> {
    return getAllFromStore(STORES.BOOKMARKS);
}

/**
 * Clear all data (for testing)
 */
export async function clearAllData(): Promise<void> {
    const database = await initDB();
    const storeNames = [STORES.USER_PROGRESS, STORES.SOLVED_QUESTIONS, STORES.BOOKMARKS, STORES.STUDY_PROGRESS];
    
    for (const storeName of storeNames) {
        const transaction = database.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        store.clear();
    }
}
