"use client";

import React from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { tokyoNight } from "@uiw/codemirror-theme-tokyo-night";

interface CodeEditorProps {
    initialCode?: string;
    onChange?: (val: string) => void;
    readOnly?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
    initialCode = "// Write your code here...",
    onChange,
    readOnly = false,
}) => {
    return (
        <div className="rounded-xl overflow-hidden border border-border bg-[#1a1b26] shadow-lg">
            <div className="flex items-center justify-between px-4 py-2 bg-[#16161e] border-b border-white/10">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-muted-foreground font-mono">script.js</span>
            </div>
            <CodeMirror
                value={initialCode}
                height="400px"
                theme={tokyoNight}
                extensions={[javascript({ jsx: true })]}
                onChange={onChange}
                readOnly={readOnly}
                className="text-base"
                basicSetup={{
                    lineNumbers: true,
                    foldGutter: true,
                    highlightActiveLine: true,
                }}
            />
        </div>
    );
};
