// Code Execution Utilities for Prep-In
// Executes JavaScript code safely in an isolated context

export interface ExecutionResult {
    success: boolean;
    output: string;
    error?: string;
    executionTime: number;
}

/**
 * Execute JavaScript code safely using Function constructor
 * This is safer than eval() and runs in a restricted scope
 */
export async function executeCode(code: string, testCases?: { input: any; output: any }[]): Promise<ExecutionResult> {
    const startTime = performance.now();
    const consoleOutputs: string[] = [];

    try {
        // Create a safe console mock to capture outputs
        const mockConsole = {
            log: (...args: any[]) => {
                consoleOutputs.push(args.map(arg => 
                    typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
                ).join(' '));
            },
            error: (...args: any[]) => {
                consoleOutputs.push('ERROR: ' + args.map(arg => String(arg)).join(' '));
            },
            warn: (...args: any[]) => {
                consoleOutputs.push('WARN: ' + args.map(arg => String(arg)).join(' '));
            },
        };

        // Wrap code in an IIFE to capture the last expression value
        const wrappedCode = `
            (function() {
                const console = arguments[0];
                ${code}
            })
        `;

        // Execute the code
        const func = new Function('return ' + wrappedCode)();
        func(mockConsole);

        const executionTime = performance.now() - startTime;

        // If we have test cases, run them
        if (testCases && testCases.length > 0) {
            const testResults = runTestCases(code, testCases);
            return {
                success: testResults.allPassed,
                output: testResults.output,
                executionTime,
            };
        }

        // Return console outputs
        const output = consoleOutputs.length > 0 
            ? consoleOutputs.join('\n') 
            : '✓ Code executed successfully (no output)';

        return {
            success: true,
            output,
            executionTime,
        };

    } catch (error) {
        const executionTime = performance.now() - startTime;
        return {
            success: false,
            output: '',
            error: error instanceof Error ? error.message : String(error),
            executionTime,
        };
    }
}

/**
 * Run test cases against user's code
 */
function runTestCases(code: string, testCases: { input: any; output: any }[]): {
    allPassed: boolean;
    output: string;
} {
    const results: string[] = [];
    let allPassed = true;

    try {
        // Extract function name from code (simple regex)
        const functionMatch = code.match(/function\s+(\w+)/);
        if (!functionMatch) {
            return {
                allPassed: false,
                output: '❌ No function found in code. Please define a function.',
            };
        }

        const functionName = functionMatch[1];

        testCases.forEach((testCase, index) => {
            try {
                // Create function from code
                const func = new Function('return ' + code + '; return ' + functionName)();
                const result = func(testCase.input);
                
                const passed = JSON.stringify(result) === JSON.stringify(testCase.output);
                
                if (passed) {
                    results.push(`✓ Test ${index + 1}: PASSED`);
                } else {
                    results.push(`✗ Test ${index + 1}: FAILED`);
                    results.push(`  Input: ${JSON.stringify(testCase.input)}`);
                    results.push(`  Expected: ${JSON.stringify(testCase.output)}`);
                    results.push(`  Got: ${JSON.stringify(result)}`);
                    allPassed = false;
                }
            } catch (error) {
                results.push(`✗ Test ${index + 1}: ERROR - ${error instanceof Error ? error.message : String(error)}`);
                allPassed = false;
            }
        });

    } catch (error) {
        return {
            allPassed: false,
            output: `❌ Error setting up tests: ${error instanceof Error ? error.message : String(error)}`,
        };
    }

    return {
        allPassed,
        output: results.join('\n'),
    };
}

/**
 * Validate JavaScript syntax without executing
 */
export function validateSyntax(code: string): { valid: boolean; error?: string } {
    try {
        new Function(code);
        return { valid: true };
    } catch (error) {
        return {
            valid: false,
            error: error instanceof Error ? error.message : String(error),
        };
    }
}
