import React, { useState, useEffect, createContext, useContext } from "react";
import { cn } from "../../lib/utils";
import { Check, Copy, Terminal } from "lucide-react";

const CodeContext = createContext(null);

export const Code = ({ children, code, className, ...props }) => {
  const [copied, setCopied] = useState(false);

  return (
    <CodeContext.Provider value={{ code, copied, setCopied }}>
      <div
        className={cn(
          "relative border-2 border-ink bg-paper shadow-hard flex flex-col w-full overflow-hidden text-left",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </CodeContext.Provider>
  );
};

export const CodeHeader = ({
  icon: Icon = Terminal,
  copyButton = true,
  className,
  title = "SYSTEM.LOG",
  ...props
}) => {
  const context = useContext(CodeContext);
  if (!context) throw new Error("CodeHeader must be used within <Code />");
  const { code, copied, setCopied } = context;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between px-4 py-2 border-b-2 border-ink bg-paper-mid select-none",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-ink" />
        <span className="font-label font-bold text-xs uppercase letter-spacing-1">{title}</span>
      </div>
      {copyButton && (
        <button
          onClick={handleCopy}
          className="p-1 border border-transparent hover:border-ink hover:bg-paper active:translate-x-[1px] active:translate-y-[1px] transition-all"
          title="Copy code"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-ink" />
          )}
        </button>
      )}
    </div>
  );
};

export const CodeBlock = ({
  lang = "javascript",
  writing = true,
  duration = 3000,
  delay = 0,
  onDone,
  className,
  ...props
}) => {
  const context = useContext(CodeContext);
  if (!context) throw new Error("CodeBlock must be used within <Code />");
  const { code } = context;

  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!writing) {
      setDisplayedText(code);
      if (onDone) onDone();
      return;
    }

    let isCancelled = false;
    let timer;

    const startAnimation = () => {
      const totalChars = code.length;
      const interval = duration / totalChars;
      let currentIndex = 0;

      const tick = () => {
        if (isCancelled) return;
        currentIndex++;
        setDisplayedText(code.slice(0, currentIndex));

        if (currentIndex < totalChars) {
          timer = setTimeout(tick, interval);
        } else if (onDone) {
          onDone();
        }
      };

      timer = setTimeout(tick, delay);
    };

    startAnimation();

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [code, writing, duration, delay]);

  // A very basic highlight parser for code keywords
  const highlight = (text) => {
    if (!text) return "";
    
    // Standard JS keywords
    const keywords = [
      "const", "let", "var", "function", "return", "import", "export", 
      "from", "default", "class", "extends", "new", "this", "true", "false",
      "null", "if", "else", "for", "while", "async", "await", "try", "catch"
    ];

    const escapedWords = keywords.map(w => `\\b${w}\\b`).join("|");
    const regex = new RegExp(`(${escapedWords}|//.*|\\".*?\\")`, "g");

    const parts = text.split(regex);
    return parts.map((part, i) => {
      if (keywords.includes(part)) {
        return <span key={i} className="text-pink-600 dark:text-pink-400 font-bold">{part}</span>;
      }
      if (part.startsWith("//")) {
        return <span key={i} className="text-gray-400 italic">{part}</span>;
      }
      if (part.startsWith('"') || part.startsWith("'")) {
        return <span key={i} className="text-green-600 dark:text-green-400">{part}</span>;
      }
      return part;
    });
  };

  return (
    <pre
      className={cn(
        "p-4 overflow-x-auto font-body text-sm leading-relaxed text-ink bg-paper",
        className
      )}
      {...props}
    >
      <code>{highlight(displayedText)}<span className="animate-pulse">|</span></code>
    </pre>
  );
};
export default Code;
