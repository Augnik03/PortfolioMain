'use client';

import { useState, useRef, useEffect } from 'react';

interface CommandOutput {
  type: 'command' | 'output' | 'error';
  content: string;
  timestamp: Date;
}

interface TechFocusedViewProps {
  onSwitchToHr: () => void;
}

export default function TechFocusedView({ onSwitchToHr }: TechFocusedViewProps) {
  const [commandHistory, setCommandHistory] = useState<CommandOutput[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [commandHistoryIndex, setCommandHistoryIndex] = useState(-1);
  const [history, setHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Auto-focus input and scroll to bottom
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commandHistory]);

  const addToHistory = (output: CommandOutput) => {
    setCommandHistory(prev => [...prev, output]);
  };

  const processCommand = async (command: string) => {
    const trimmedCommand = command.trim();
    
    // Add to command history for navigation
    if (trimmedCommand) {
      setHistory(prev => [...prev, trimmedCommand]);
      setCommandHistoryIndex(-1);
    }
    
    // Add command to display history
    addToHistory({
      type: 'command',
      content: command,
      timestamp: new Date()
    });

    setIsProcessing(true);

    // Simulate processing delay with typing effect
    await new Promise(resolve => setTimeout(resolve, 200));

    switch (trimmedCommand.toLowerCase()) {
      case 'help':
        addToHistory({
          type: 'output',
          content: `Available commands:
  help       - Show this help message
  whoami     - Display information about me
  projects   - Show my recent projects with tech details
  contact    - Get in touch with me
  coffee     - Buy me a coffee
  skills     - Show my technical skills
  experience - Show my work experience
  resume     - Download my resume
  gui        - Switch to graphical view
  clear      - Clear the terminal
  history    - Show command history
  ls         - List available files/commands`,
          timestamp: new Date()
        });
        break;

      case 'whoami':
        addToHistory({
          type: 'output',
          content: `$ whoami
augnik-banerjee

$ id
uid=1000(augnik) gid=1000(developer) groups=1000(developer),4(adm),24(cdrom),27(sudo)

$ cat /etc/passwd | grep augnik
augnik:x:1000:1000:Augnik Banerjee,Full-Stack & Machine Learning Engineer:/home/augnik:/bin/bash

I'm a passionate full-stack developer with 5+ years of experience building
scalable web applications. I specialize in modern JavaScript frameworks,
cloud architecture, and creating developer-friendly tools.

Current focus: React, Next.js, TypeScript, Node.js, Python, AWS
Location: Chennai, TN
Status: Available for new opportunities`,
          timestamp: new Date()
        });
        break;

      case 'projects':
        addToHistory({
          type: 'output',
          content: `Projects:
ResearchAI (Mar 2025 – May 2025)
- Semantic search using BERT/Sentence Transformers over 160k+ papers (~88% precision)
- LSTM ranking + NER improved search relevance by ~40%
GitHub: https://github.com/Augnik03/ResearchAI

LoanSaathi (Mar 2025)
- AI-driven loan management with video interactions; 500+ applications at ~95% success
- OCR (Tesseract.js) + Google AI cut verification time by ~60%
GitHub: https://github.com/Augnik03/LoanSaathi

NucleoLink (Jan 2025 – June 2025)
- 1,000+ molecular interaction simulations with NVIDIA NIM (~85% accuracy)
- 40% faster compute via optimized protein folding
GitHub: https://github.com/Augnik03/NucleoLink`,
          timestamp: new Date()
        });
        break;

      case 'skills':
        addToHistory({
          type: 'output',
          content: `$ cat ~/.skills
Languages:
  JavaScript (ES6+), TypeScript, Python, SQL

Frontend:
  React, Next.js, HTML5, CSS3, Tailwind CSS
  Webpack, Vite, Babel, ESLint, Prettier

Backend:
  Node.js, Express, FastAPI, PostgreSQL, MongoDB, Redis
  GraphQL, REST APIs, WebSockets, Microservices

DevOps & Cloud:
  AWS, Docker, Kubernetes, CI/CD, GitHub Actions
  Monitoring, Logging, Performance Optimization

Tools & Others:
  Git, Linux, VS Code, Figma, Agile/Scrum
  Testing (Jest, Cypress, Pytest), Documentation`,
          timestamp: new Date()
        });
        break;

      case 'experience':
        addToHistory({
          type: 'output',
          content: `$ cat ~/.experience
Software Development Intern @ SRM Technologies (Mar 2024 – Nov 2024)
- Engineered an ERP web app in React.js + PostgreSQL, reducing data retrieval time by ~45% for 200+ users
- Built a real-time analytics dashboard, improving project allocation efficiency by ~35%`,
          timestamp: new Date()
        });
        break;

      case 'contact':
        addToHistory({
          type: 'output',
          content: `$ cat ~/.contact
Email: shresnik2004@gmail.com
LinkedIn: linkedin.com/in/augnik-banerjee
GitHub: github.com/Augnik03
Twitter: @AugnikBanerjee
Location: Chennai, TN
Timezone: IST (UTC+5:30)

$ curl -X POST https://formspree.io/f/xdklrrpw \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Your Name","email":"your@email.com","message":"Hello!"}'

Or use the contact form in the HR view (type 'gui' to switch)`,
          timestamp: new Date()
        });
        break;

      case 'coffee':
        addToHistory({
          type: 'output',
          content: `$ curl -L https://buymeacoffee.com/augnik
☕ Thanks for considering buying me a coffee!

If you found my work helpful or just want to support my projects,
a coffee would be greatly appreciated!

<a href="https://buymeacoffee.com/augnik" target="_blank" 
   class="inline-block mt-2 px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 transition-colors">
  ☕ Buy Me a Coffee
</a>`,
          timestamp: new Date()
        });
        break;

      case 'resume':
        addToHistory({
          type: 'output',
          content: `$ wget /Resume.pdf
Resume downloaded successfully!

<a href="/Resume.pdf" target="_blank" 
   class="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
  📄 Download Resume
</a>`,
          timestamp: new Date()
        });
        break;

      case 'gui':
        addToHistory({
          type: 'output',
          content: `$ echo "Switching to graphical interface..."
Switching to HR-friendly view...`,
          timestamp: new Date()
        });
        setTimeout(() => {
          onSwitchToHr();
        }, 1000);
        break;

      case 'clear':
        setCommandHistory([]);
        break;

      case 'history':
        addToHistory({
          type: 'output',
          content: `$ history
${history.map((cmd, index) => `${index + 1}  ${cmd}`).join('\n')}`,
          timestamp: new Date()
        });
        break;

      case 'ls':
        addToHistory({
          type: 'output',
          content: `$ ls -la
total 24
drwxr-xr-x 2 john developer 4096 Dec 10 10:30 .
drwxr-xr-x 2 john developer 4096 Dec 10 10:30 ..
-rw-r--r-- 1 john developer 1024 Dec 10 10:30 README.md
-rw-r--r-- 1 john developer 2048 Dec 10 10:30 projects/
-rw-r--r-- 1 john developer 1536 Dec 10 10:30 skills/
-rw-r--r-- 1 john developer 1280 Dec 10 10:30 contact/
-rw-r--r-- 1 john developer  512 Dec 10 10:30 resume.pdf

Use 'cat <filename>' to view file contents
Use 'help' to see available commands`,
          timestamp: new Date()
        });
        break;

      case '':
        // Empty command, do nothing
        break;

      default:
        addToHistory({
          type: 'error',
          content: `$ ${trimmedCommand}
bash: ${trimmedCommand}: command not found

Type 'help' to see available commands.
Type 'ls' to see available files.`,
          timestamp: new Date()
        });
    }

    setIsProcessing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentInput.trim() && !isProcessing) {
      processCommand(currentInput);
      setCurrentInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistoryIndex < history.length - 1) {
        const newIndex = commandHistoryIndex + 1;
        setCommandHistoryIndex(newIndex);
        setCurrentInput(history[history.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandHistoryIndex > 0) {
        const newIndex = commandHistoryIndex - 1;
        setCommandHistoryIndex(newIndex);
        setCurrentInput(history[history.length - 1 - newIndex]);
      } else if (commandHistoryIndex === 0) {
        setCommandHistoryIndex(-1);
        setCurrentInput('');
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      {/* Header */}
      <div className="border-b border-gray-800 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <span className="text-gray-400 text-sm">augnik@portfolio:~$</span>
          </div>
          <button
            onClick={onSwitchToHr}
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Switch to GUI →
          </button>
        </div>
      </div>

      {/* Terminal Content */}
      <div 
        ref={terminalRef}
        className="h-[calc(100vh-80px)] overflow-y-auto p-6"
      >
        <div className="mb-6">
          <div className="text-white mb-2">
            <span className="text-blue-400">$</span> cat welcome.txt
          </div>
          <div className="text-gray-300 ml-4">
            Welcome to Augnik Banerjee&apos;s Interactive Portfolio Terminal
            Type &apos;help&apos; to see available commands
          </div>
        </div>

        <div className="space-y-2 mb-4">
          {commandHistory.map((item, index) => (
            <div key={index} className="flex flex-col">
              {item.type === 'command' && (
                <div className="flex items-center">
                  <span className="text-blue-400">$</span>
                  <span className="ml-2">{item.content}</span>
                </div>
              )}
              {item.type === 'output' && (
                <div 
                  className="ml-4 whitespace-pre-wrap text-gray-300"
                  dangerouslySetInnerHTML={{ __html: item.content }}
                />
              )}
              {item.type === 'error' && (
                <div className="ml-4 text-red-400 whitespace-pre-wrap">
                  {item.content}
                </div>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center">
          <span className="text-blue-400">$</span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isProcessing}
            className="ml-2 bg-transparent border-none outline-none text-green-400 flex-1 font-mono"
            placeholder={isProcessing ? "Processing..." : ""}
            autoComplete="off"
          />
          <div className="w-2 h-5 bg-green-400 animate-pulse ml-1"></div>
        </form>
      </div>
    </div>
  );
}
