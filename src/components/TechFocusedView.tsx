'use client';

import { useState, useRef, useEffect } from 'react';
import { useResume } from '@/hooks/useResume';

interface CommandOutput {
  type: 'command' | 'output' | 'error';
  content: string;
  timestamp: Date;
}

interface TechFocusedViewProps {
  onSwitchToHr: () => void;
}

export default function TechFocusedView({ onSwitchToHr }: TechFocusedViewProps) {
  const resume = useResume();
  const [commandHistory, setCommandHistory] = useState<CommandOutput[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [commandHistoryIndex, setCommandHistoryIndex] = useState(-1);
  const [history, setHistory] = useState<string[]>([]);
  const commands = ['help','whoami','projects','skills','experience','contact','coffee','resume','resume.pdf','open resume.pdf','gui','clear','cls','history','ls','matrix','secret'];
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

    const lower = trimmedCommand.toLowerCase();
    // cat <project> handler using resume
    if (lower.startsWith('cat ')) {
      const arg = trimmedCommand.slice(4).trim().toLowerCase();
      if (arg === 'projects') {
        const list = (resume?.projects || []).map((p,i)=>`${i+1}. ${p.name} – ${(p.bullets[0]||'').slice(0,120)}`).join('\n');
        addToHistory({ type:'output', content: list || 'No projects found.', timestamp:new Date() });
        setIsProcessing(false);
        return;
      }
      const proj = (resume?.projects || []).find(p => p.name.toLowerCase().includes(arg));
      if (proj) {
        const details = `${proj.name}${proj.period?`\n${proj.period}`:''}\n\n${(proj.bullets||[]).map(b=>`- ${b}`).join('\n')}`;
        addToHistory({ type:'output', content: details, timestamp:new Date() });
      } else {
        addToHistory({ type:'error', content: `cat: ${arg}: No such file or project`, timestamp:new Date() });
      }
      setIsProcessing(false);
      return;
    }

    switch (lower) {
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

I'm a full-stack developer and ML engineer focused on performant, user-friendly apps
and intelligent systems.

Current focus: React, Next.js, TypeScript, Node.js, Python, ML (BERT/LSTM)
Location: Chennai, TN
Status: Available for new opportunities`,
          timestamp: new Date()
        });
        break;

      case 'projects':
        addToHistory({
          type: 'output',
          content: `Projects (from resume):
ResearchAI — Architected semantic search over 160k papers; LSTM ranking + NER improved relevance by 40%.
LoanSaathi — AI loan management with video interactions; OCR + Google AI cut verification time by 60%.
NucleoLink — Simulated 1000+ molecular interactions; 85% accuracy and 40% faster workflows.`,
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
  Node.js, Express, FastAPI, Flask, PostgreSQL, MongoDB, Redis
  GraphQL, REST APIs, WebSockets, Microservices

DevOps & Cloud:
  AWS, Docker, Kubernetes, CI/CD, GitHub Actions, Terraform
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
          content: `Experience (from resume):
SRM Technologies — Software Development Intern (Mar 2024–Nov 2024)
- ERP app in React + PostgreSQL reduced data retrieval time 45% for 200+ users.
- Real-time analytics dashboard improved allocation efficiency by 35%.`,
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
          content: `$ curl -L https://buymeacoffee.com/shresnik20e
☕ Thanks for considering buying me a coffee!

If you found my work helpful or just want to support my projects,
a coffee would be greatly appreciated!

<a href="https://buymeacoffee.com/shresnik20e" target="_blank" 
   class="inline-block mt-2 px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 transition-colors">
  ☕ Buy Me a Coffee
</a>`,
          timestamp: new Date()
        });
        break;

      case 'resume':
        addToHistory({
          type: 'output',
          content: `$ wget https://augnik-banerjee.com/resume.pdf
Resume downloaded successfully!

<a href="/resume.pdf" target="_blank" 
   class="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
  📄 Download Resume
</a>`,
          timestamp: new Date()
        });
        break;

      case 'resume.pdf':
        addToHistory({
          type: 'output',
          content: `<a href="https://drive.google.com/your-resume-id" target="_blank" class="text-blue-400 underline">Open resume (Google Drive)</a>\n\n<a href="/resume.pdf" download class="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Download resume.pdf</a>`,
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

      case 'matrix':
        addToHistory({
          type: 'output',
          content: `<pre style="color:#00ff88;">${Array.from({length:14}).map(()=>Math.random().toString(2).slice(2,34)).join('\n')}</pre>`,
          timestamp: new Date()
        });
        break;

      case 'secret':
        addToHistory({
          type: 'output',
          content: `You found the secret! 🎉\nType 'matrix' for a surprise or 'gui' to switch back.`,
          timestamp: new Date()
        });
        break;

      case 'clear':
      case 'cls':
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
-rw-r--r-- 1 john developer 2048 Dec 10 10:30 projects
-rw-r--r-- 1 john developer 1536 Dec 10 10:30 skills/
-rw-r--r-- 1 john developer 1280 Dec 10 10:30 contact/
-rw-r--r-- 1 john developer  512 Dec 10 10:30 resume.pdf

Use 'cat <filename>' to view file contents
Use 'help' to see available commands`,
          timestamp: new Date()
        });
        break;

      case 'open resume.pdf':
        addToHistory({
          type: 'output',
          content: `<a href="/resume.pdf" target="_blank" class="text-blue-400 underline">Opening resume.pdf...</a>`,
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
    if (e.key === 'Tab') {
      e.preventDefault();
      const match = commands.find(c => c.startsWith(currentInput.trim()));
      if (match) setCurrentInput(match);
      return;
    }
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
    <div className="min-h-screen bg-[#0b0f14] text-[#b8f4b8] font-mono">
      {/* Header */}
      <div className="border-b border-[#1a2430] px-6 py-4 bg-[#0d131a] sticky top-0 z-10">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <span className="text-gray-400 text-sm select-none">augnik@portfolio:~</span>
          </div>
          <button
            onClick={onSwitchToHr}
            className="text-xs text-blue-300 hover:text-white transition-colors border border-[#1a2430] px-3 py-1 rounded"
          >
            Switch to GUI
          </button>
        </div>
      </div>

      {/* Terminal Content */}
      <div 
        ref={terminalRef}
        className="h-[calc(100vh-80px)] overflow-y-auto p-6"
      >
        <div className="mb-6">
          <div className="text-white/90 mb-1">
            <span className="text-blue-400">$</span> neofetch
          </div>
          <div className="ml-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-300">
            <div>OS: portfolioOS 1.0.0</div>
            <div>Shell: next@15</div>
            <div>Theme: midnight-green</div>
            <div>CPU: your enthusiasm</div>
          </div>
          <div className="text-gray-400 ml-4 mt-2">Type <span className="text-white">help</span> to list commands</div>
          <div className="ml-4 mt-4 text-xs text-gray-500">Suggestions: whoami · projects · skills · gui</div>
        </div>

        <div className="space-y-2 mb-4">
          {commandHistory.map((item, index) => (
            <div key={index} className="flex flex-col">
              {item.type === 'command' && (
                <div className="flex items-center">
                  <span className="text-blue-400">$</span>
                  <span className="ml-2 text-white/90">{item.content}</span>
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

        <form onSubmit={handleSubmit} className="flex items-center group">
          <span className="text-blue-400 select-none">$</span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isProcessing}
            className="ml-2 bg-transparent border-none outline-none text-[#b8f4b8] flex-1 font-mono placeholder:text-gray-500"
            placeholder={isProcessing ? "Processing..." : "Enter a command"}
            autoComplete="off"
            aria-label="Terminal input"
          />
          <div className="w-2 h-5 bg-[#b8f4b8] ml-1 animate-[blink_1s_steps(2,start)_infinite] group-focus-within:opacity-0" aria-hidden="true"></div>
        </form>
      </div>

      <style>{`@keyframes blink{to{visibility:hidden}}`}</style>
    </div>
  );
}
