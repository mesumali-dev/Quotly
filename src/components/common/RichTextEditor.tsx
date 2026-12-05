"use client";

import React, { useRef, useEffect, useState } from "react";
import { FiBold, FiItalic, FiUnderline, FiAlignLeft, FiAlignCenter, FiAlignRight, FiSlash, FiMoreVertical } from "react-icons/fi";
import { ChevronDownIcon, BulletListIcon, NumberedListIcon } from "./ui/icons";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, placeholder }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [editorStates, setEditorStates] = useState({
    bold: false,
    italic: false,
    underline: false,
    justifyLeft: false,
    justifyCenter: false,
    justifyRight: false,
    bulletList: false,
    numberedList: false,
  });

  // Update editor content only if it's different from current innerHTML
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value]);

  // Handle clicking outside the dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const updateActiveStates = () => {
    if (typeof document !== "undefined") {
      setEditorStates({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        justifyLeft: document.queryCommandState("justifyLeft"),
        justifyCenter: document.queryCommandState("justifyCenter"),
        justifyRight: document.queryCommandState("justifyRight"),
        bulletList: document.queryCommandState("insertUnorderedList"),
        numberedList: document.queryCommandState("insertOrderedList"),
      });
    }
  };

  // Listen to selection changes to update active button styles dynamically
  useEffect(() => {
    const handleSelectionChange = () => {
      if (document.activeElement === editorRef.current) {
        updateActiveStates();
      }
    };
    document.addEventListener("selectionchange", handleSelectionChange);
    return () => {
      document.removeEventListener("selectionchange", handleSelectionChange);
    };
  }, []);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const execCommand = (command: string, value: string = "") => {
    document.execCommand(command, false, value);
    handleInput();
    updateActiveStates();
  };

  const changeFontSize = (size: string) => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);

    if (size === "normal") {
      document.execCommand("removeFormat", false);
      handleInput();
      return;
    }

    if (range.collapsed) {
      const span = document.createElement("span");
      span.style.fontSize = size;
      // Using zero-width space (\u200B) ensures the node has a text child and can receive focus
      span.appendChild(document.createTextNode("\u200B"));
      range.insertNode(span);

      // Move cursor inside the span after the zero-width space
      if (span.firstChild) {
        const newRange = document.createRange();
        newRange.setStart(span.firstChild, 1);
        newRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(newRange);
      }
    } else {
      const span = document.createElement("span");
      span.style.fontSize = size;

      try {
        span.appendChild(range.extractContents());
        range.insertNode(span);
      } catch (e) {
        document.execCommand("insertHTML", false, `<span style="font-size: ${size}">${selection.toString() || "&nbsp;"}</span>`);
      }
    }

    handleInput();
  };

  return (
    <div className="w-full border border-gray-200 focus-within:border-primary transition-colors rounded-md">
      <div className="flex flex-wrap items-center p-1 border-b border-gray-200">
        <div className="relative flex items-center mr-1">
          <select onChange={(e) => changeFontSize(e.target.value)} className="appearance-none pl-2 pr-7 py-1 bg-transparent border-0 text-gray-600 text-[11.5px] tracking-wide focus:outline-none cursor-pointer rounded" defaultValue="normal" title="Font Size">
            <option value="normal">Normal</option>
            <option value="8px">8px</option>
            <option value="9px">9px</option>
            <option value="10px">10px</option>
            <option value="12px">12px</option>
            <option value="14px">14px</option>
            <option value="18px">18px</option>
            <option value="24px">24px</option>
            <option value="36px">36px</option>
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-0 text-gray-400" size={12} />
        </div>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execCommand("bold")} className={`p-2 hover:bg-primary/10 hover:text-primary transition-colors rounded cursor-pointer ${editorStates.bold ? "bg-primary/10 text-primary" : "text-gray-600"}`} title="Bold">
          <FiBold size={13} strokeWidth={2.3} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execCommand("italic")} className={`p-2 hover:bg-primary/10 hover:text-primary transition-colors rounded cursor-pointer ${editorStates.italic ? "bg-primary/10 text-primary" : "text-gray-600"}`} title="Italic">
          <FiItalic size={13} strokeWidth={2.3} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execCommand("underline")} className={`p-2 hover:bg-primary/10 hover:text-primary transition-colors rounded cursor-pointer ${editorStates.underline ? "bg-primary/10 text-primary" : "text-gray-600"}`} title="Underline">
          <FiUnderline size={13} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execCommand("removeFormat")} className="p-2 hover:bg-primary/10 hover:text-primary transition-colors rounded text-gray-600 cursor-pointer" title="Remove Formatting">
          <FiSlash size={13} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execCommand("insertUnorderedList")} className={`p-2 hover:bg-primary/10 hover:text-primary transition-colors rounded cursor-pointer ${editorStates.bulletList ? "bg-primary/10 text-primary" : "text-gray-600"}`} title="Bullet List">
          <BulletListIcon size={13} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => execCommand("insertOrderedList")} className={`p-2 hover:bg-primary/10 hover:text-primary transition-colors rounded cursor-pointer ${editorStates.numberedList ? "bg-primary/10 text-primary" : "text-gray-600"}`} title="Numbered List">
          <NumberedListIcon size={13} />
        </button>

        <div className="relative" ref={dropdownRef}>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => setIsDropdownOpen(!isDropdownOpen)} className={`p-2 hover:bg-primary/10 hover:text-primary transition-colors rounded text-gray-600 flex items-center justify-center cursor-pointer ${isDropdownOpen ? "bg-primary/10 text-primary" : ""}`} title="Formatting & Lists">
            <FiMoreVertical size={13} />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-1 w-24 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-50 animate-in fade-in duration-100">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  execCommand("justifyLeft");
                  setIsDropdownOpen(false);
                }}
                className={`w-full text-left px-3 py-1.5 text-[11px] font-medium flex items-center transition-colors cursor-pointer ${editorStates.justifyLeft ? "bg-primary/10 text-primary" : "text-gray-600 hover:bg-primary/10 hover:text-primary"}`}>
                <FiAlignLeft size={13} className={`mr-2 ${editorStates.justifyLeft ? "text-primary" : "text-gray-400"}`} />
                <span>Left</span>
              </button>

              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  execCommand("justifyCenter");
                  setIsDropdownOpen(false);
                }}
                className={`w-full text-left px-3 py-1.5 text-[11px] font-medium flex items-center transition-colors cursor-pointer ${editorStates.justifyCenter ? "bg-primary/10 text-primary" : "text-gray-600 hover:bg-primary/10 hover:text-primary"}`}>
                <FiAlignCenter size={13} className={`mr-2 ${editorStates.justifyCenter ? "text-primary" : "text-gray-400"}`} />
                <span>Center</span>
              </button>

              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  execCommand("justifyRight");
                  setIsDropdownOpen(false);
                }}
                className={`w-full text-left px-3 py-1.5 text-[11px] font-medium flex items-center transition-colors cursor-pointer ${editorStates.justifyRight ? "bg-primary/10 text-primary" : "text-gray-600 hover:bg-primary/10 hover:text-primary"}`}>
                <FiAlignRight size={13} className={`mr-2 ${editorStates.justifyRight ? "text-primary" : "text-gray-400"}`} />
                <span>Right</span>
              </button>
            </div>
          )}
        </div>
      </div>
      <div ref={editorRef} contentEditable onInput={handleInput} onKeyUp={updateActiveStates} onMouseUp={updateActiveStates} className="p-4 min-h-45 focus:outline-none text-sm text-dark leading-relaxed editor-content" data-placeholder={placeholder} />
      <style jsx>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          cursor: text;
        }
        .editor-content :global(h3) {
          font-size: 0.95rem;
          font-weight: 700;
          margin-top: 0.75rem;
          margin-bottom: 0.4rem;
          color: #1c1c1c;
        }
        .editor-content :global(p) {
          margin-bottom: 0.4rem;
          font-size: 0.8rem;
          line-height: 1.5;
        }
        .editor-content :global(ul) {
          list-style-type: disc !important;
          padding-left: 1.15rem !important;
          margin: 0.4rem 0 !important;
        }
        .editor-content :global(ol) {
          list-style-type: decimal !important;
          padding-left: 1.15rem !important;
          margin: 0.4rem 0 !important;
        }
        .editor-content :global(li) {
          margin-bottom: 0.1rem !important;
          display: list-item !important;
          font-size: 0.8rem;
        }
        .editor-content :global(a) {
          color: var(--color-primary);
          text-decoration: underline;
        }
        .editor-content :global(hr) {
          margin: 1rem 0;
          border: 0;
          border-top: 1px solid #e5e7eb;
        }
      `}</style>
    </div>
  );
};

export default RichTextEditor;
