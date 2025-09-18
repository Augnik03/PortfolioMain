import { useEffect, useState } from 'react';

export interface ResumeData {
  name: string;
  experience: { company: string; role: string; period: string; bullets: string[] }[];
  projects: { name: string; period?: string; bullets: string[] }[];
}

export function useResume(): ResumeData | null {
  const [data, setData] = useState<ResumeData | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/resume.md')
      .then(r => r.text())
      .then(text => {
        if (cancelled) return;
        const lines = text.split(/\r?\n/);
        const name = lines[0]?.trim() || '';

        // Extract Experience
        const expStart = lines.findIndex(l => /^Professional Experience/i.test(l));
        const projStart = lines.findIndex(l => /^Projects/i.test(l));
        const expLines = expStart >= 0 ? lines.slice(expStart + 1, projStart > expStart ? projStart : undefined) : [];
        const experience: ResumeData['experience'] = [];
        for (let i = 0; i < expLines.length; i++) {
          const line = expLines[i].trim();
          if (!line) continue;
          // Company line
          const company = line;
          const role = (expLines[i + 1] || '').trim();
          const period = (expLines[i + 2] || '').trim();
          const bullets: string[] = [];
          let j = i + 3;
          while (j < expLines.length && expLines[j].trim().startsWith('•')) {
            bullets.push(expLines[j].trim().replace(/^•\s?/, ''));
            j++;
          }
          experience.push({ company, role, period, bullets });
          i = j - 1;
        }

        // Extract Projects
        const researchStart = projStart >= 0 ? projStart + 1 : -1;
        const pubStart = lines.findIndex((l, idx) => idx > researchStart && /^Research & Publications/i.test(l));
        const projLines = researchStart >= 0 ? lines.slice(researchStart, pubStart > researchStart ? pubStart : undefined) : [];
        const projects: ResumeData['projects'] = [];
        for (let i = 0; i < projLines.length; i++) {
          const line = projLines[i].trim();
          if (!line) continue;
          if (/^[A-Za-z].+?:/.test(line)) {
            const name = line.replace(/:\s*$/, '').trim();
            const period = (projLines[i + 1] || '').trim();
            const bullets: string[] = [];
            let j = i + 2;
            while (j < projLines.length && projLines[j].trim().startsWith('•')) {
              bullets.push(projLines[j].trim().replace(/^•\s?/, ''));
              j++;
            }
            projects.push({ name, period, bullets });
            i = j - 1;
          }
        }

        setData({ name, experience, projects });
      })
      .catch(() => setData(null));

    return () => { cancelled = true; };
  }, []);

  return data;
}



