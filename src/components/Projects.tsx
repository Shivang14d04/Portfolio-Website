import React, { useState } from 'react';
import { ExternalLink, GripVertical } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

const orderKey = 'portfolio.projectOrder';
const defaultProjects = portfolioData.projects;

function loadProjects() {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(orderKey) ?? 'null');
    if (Array.isArray(saved)) {
      const remaining = new Map(defaultProjects.map(project => [project.githubUrl, project]));
      const ordered = [];
      for (const url of saved) {
        const project = remaining.get(url);
        if (project) {
          ordered.push(project);
          remaining.delete(url);
        }
      }
      return [...ordered, ...remaining.values()];
    }
  } catch {
    // Storage may be unavailable or contain invalid data.
  }
  return defaultProjects;
}

export const Projects: React.FC = () => {
  const [projects, setProjects] = useState(loadProjects);
  const [editing, setEditing] = useState(false);
  const [dragged, setDragged] = useState<string | null>(null);
  const [target, setTarget] = useState<string | null>(null);

  function moveProject(url: string, position: number) {
    const from = projects.findIndex(project => project.githubUrl === url);
    if (from < 0 || from === position) return;
    const next = [...projects];
    const [project] = next.splice(from, 1);
    next.splice(position, 0, project);
    setProjects(next);
    try {
      localStorage.setItem(orderKey, JSON.stringify(next.map(item => item.githubUrl)));
    } catch {
      // Keep the new order for the current session.
    }
  }

  function endDrag() {
    setDragged(null);
    setTarget(null);
  }

  return (
    <section id="projects" className="py-24 border-t border-slate-200/40 dark:border-dark-border/30 relative overflow-hidden">
      {/* Subtle Stripe-like gradient blobs */}
      <div className="glow-orb-secondary -top-12 -left-12 opacity-80 animate-pulse-slow"></div>
      <div className="glow-orb-cyan bottom-12 -right-12 opacity-80 animate-pulse-slow"></div>
      <div className="glow-orb-primary top-1/2 left-1/3 opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-left">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-mono text-brand-primary dark:text-brand-secondary uppercase tracking-widest bg-brand-primary/10 dark:bg-brand-secondary/10 px-3 py-1.5 rounded-full inline-block">
            03 . Projects
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-dark-text mt-3 tracking-tight">
            Projects
          </h3>
          <p className="text-sm text-slate-500 dark:text-dark-muted mt-2">
            A comprehensive showcase of my backend, DevOps, and full-stack software systems.
          </p>
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-end gap-3">
          {editing && <span className="text-sm text-slate-600 dark:text-dark-muted">Drag a card or choose its position in this browser.</span>}
          <button type="button" aria-pressed={editing} onClick={() => setEditing(!editing)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-dark-border">
            {editing ? 'Done' : 'Reorder projects'}
          </button>
        </div>

        {/* Responsive Repository Grid */}
        <div className="grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <div 
              key={project.githubUrl}
              draggable={editing}
              onDragStart={event => {
                if (!editing) return;
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', project.githubUrl);
                setDragged(project.githubUrl);
              }}
              onDragOver={event => {
                if (!dragged) return;
                event.preventDefault();
                setTarget(project.githubUrl);
              }}
              onDrop={event => {
                if (!dragged) return;
                event.preventDefault();
                moveProject(dragged, idx);
                endDrag();
              }}
              onDragEnd={endDrag}
              className={`glass-card glass-card-hover group flex min-w-0 flex-col overflow-hidden rounded-2xl ${editing ? 'cursor-grab' : ''} ${target === project.githubUrl && dragged !== target ? 'ring-2 ring-indigo-500' : ''}`}
            >
              {project.preview && (
                <div className="border-b border-slate-200/70 bg-slate-100 p-3 sm:p-5 dark:border-dark-border dark:bg-slate-800/60">
                  <img src={project.preview.src} alt={project.preview.alt} draggable={false} loading="lazy"
                    className="block aspect-[2/1] w-full rounded-lg object-contain shadow-md ring-1 ring-black/10 dark:ring-white/10" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-dark-text">
                    {project.title}
                  </h4>
                  <div className="flex shrink-0 items-center gap-1">
                    {editing && <GripVertical aria-hidden="true" className="w-4 h-4 text-slate-400" />}
                    {editing && (
                      <select aria-label={`Position of ${project.title}`} value={idx}
                        onChange={event => moveProject(project.githubUrl, Number(event.target.value))}
                        className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-dark-border dark:bg-dark-card">
                        {projects.map((_, position) => (
                          <option key={position} value={position}>{position + 1}</option>
                        ))}
                      </select>
                    )}
                    <a draggable={false}
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="p-1.5 rounded-lg text-slate-400 dark:text-dark-muted hover:text-slate-800 dark:hover:text-dark-text transition-colors duration-200"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                    {project.liveUrl && (
                      <a 
                        draggable={false}
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="p-1.5 rounded-lg text-slate-400 dark:text-dark-muted hover:text-[#6366F1] dark:hover:text-brand-secondary transition-colors duration-200"
                        aria-label={`Open ${project.title} demo`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-3 mb-5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-dark-muted">
                  {project.description}
                </p>
                <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4 dark:border-dark-border">
                  {project.techStack.map(tech => (
                    <li key={tech} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
