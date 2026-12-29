import { Component } from '@angular/core';

export type PillarCategory = 'all' | 'ai' | 'fullstack' | 'data';

export interface Pillar {
  id: Exclude<PillarCategory, 'all'>;
  title: string;
  shortTag: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export type BgPreset = 'aurora' | 'grid' | 'minimal';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  readonly name = 'Alejo Galon';
  readonly location = 'Cebu, Philippines';
  readonly roleSummary =
    'Enterprise AI Architect, RAG Specialist & Full-Stack Developer';
  readonly linkedInUrl = 'https://ph.linkedin.com/in/alejo-galon';
  readonly githubUrl = 'https://github.com/alejogalon';

  // Place your image at client/public/images/profile.jpg (or update to a GitHub avatar URL)
  readonly profileImageUrl = 'images/profile.jpg';
  profileImageFailed = false;

  activeFilter: PillarCategory = 'all';
  selectedPillarId: Pillar['id'] | null = 'ai';
  bgPreset: BgPreset = 'aurora';
  copied = false;

  readonly pillars: Pillar[] = [
    {
      id: 'ai',
      title: 'Enterprise AI & RAG Architecture',
      shortTag: 'AI & RAG',
      description:
        'I design and deploy Retrieval-Augmented Generation (RAG) pipelines and enterprise LLM workflows that turn raw corporate data into accurate, context-aware intelligence.',
      highlights: [
        'Grounded retrieval, chunking & citation pipelines',
        'Domain-aware evaluation and guardrails',
        'Enterprise knowledge assistants & copilot workflows',
      ],
      stack: ['RAG', 'LLMs', 'Vector Search', 'Python'],
    },
    {
      id: 'fullstack',
      title: 'Full-Stack Software Engineering',
      shortTag: 'Full-Stack',
      description:
        'From responsive, mobile-first front-end applications and interactive analytics dashboards to robust REST APIs and secure server-side architectures, I build seamless end-to-end digital experiences.',
      highlights: [
        'Responsive SPAs & interactive analytics UIs',
        'REST APIs, auth flows & maintainable architectures',
        'Production reliability from database to browser',
      ],
      stack: ['Angular', 'TypeScript', '.NET / SQL', 'REST APIs'],
    },
    {
      id: 'data',
      title: 'Data Engineering & Business Intelligence',
      shortTag: 'Data & BI',
      description:
        'I architect scalable ETL/ELT pipelines, automate data workflows using Python (Pandas, NumPy, Plotly), and integrate enterprise BI solutions like Dr. Sum and MotionBoard.',
      highlights: [
        'Automated ETL/ELT ingestion & transformation',
        'Executive KPI reporting & visual storytelling',
        'Enterprise BI integration for operational teams',
      ],
      stack: ['Python', 'Pandas', 'NumPy', 'Dr. Sum', 'MotionBoard'],
    },
  ];

  readonly hobbies = [
    { label: 'Outdoors', detail: 'Trails, fresh air & disconnecting' },
    { label: 'Gaming', detail: 'Strategy & story-driven worlds' },
    { label: 'Astronomy', detail: 'Night skies & planetary observing' },
    { label: 'Movies', detail: 'Sci-fi, thrillers & cinematography' },
  ];

  activeHobby: string | null = null;

  get filteredPillars(): Pillar[] {
    if (this.activeFilter === 'all') {
      return this.pillars;
    }
    return this.pillars.filter((p) => p.id === this.activeFilter);
  }

  setFilter(filter: PillarCategory): void {
    this.activeFilter = filter;
    if (filter !== 'all') {
      this.selectedPillarId = filter;
    }
  }

  togglePillar(id: Pillar['id']): void {
    this.selectedPillarId = this.selectedPillarId === id ? null : id;
  }

  setBgPreset(preset: BgPreset): void {
    this.bgPreset = preset;
  }

  onProfileImageError(): void {
    this.profileImageFailed = true;
  }

  get initials(): string {
    return this.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  async copyIntro(): Promise<void> {
    const text =
      `I’m ${this.name}, a Cebu-based Enterprise AI Architect, RAG Specialist, and Full-Stack Developer ` +
      `with nearly a decade of experience building scalable, production-ready software systems.`;
    try {
      await navigator.clipboard.writeText(text);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    } catch {
      this.copied = false;
    }
  }
}