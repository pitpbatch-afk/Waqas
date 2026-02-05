
import React from 'react';

export interface Education {
  degree: string;
  institution: string;
  year: string;
  description: string;
}

export interface WorkExperience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: 'Technical' | 'Content' | 'Strategy';
}

export interface Service {
  title: string;
  description: string;
  // Fix: Added React import to resolve missing 'React' namespace for ReactNode on line 25
  icon: React.ReactNode;
}
