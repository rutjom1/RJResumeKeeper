
"use client"

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ResumeData, ResumeBasics, ResumeAbout, ResumeExperience, ResumeEducation, ResumeProject } from '@/lib/types';

interface ResumeContextType {
  data: ResumeData;
  updateBasics: (basics: ResumeBasics) => void;
  updateAbout: (about: ResumeAbout) => void;
  addExperience: (exp: Omit<ResumeExperience, 'id'>) => void;
  updateExperience: (id: string, exp: Omit<ResumeExperience, 'id'>) => void;
  removeExperience: (id: string) => void;
  addEducation: (edu: Omit<ResumeEducation, 'id'>) => void;
  updateEducation: (id: string, edu: Omit<ResumeEducation, 'id'>) => void;
  removeEducation: (id: string) => void;
  addProject: (proj: Omit<ResumeProject, 'id'>) => void;
  updateProject: (id: string, proj: Omit<ResumeProject, 'id'>) => void;
  removeProject: (id: string) => void;
}

const DEFAULT_DATA: ResumeData = {
  basics: { name: '', email: '', phone: '', location: '', headline: '', skills: [] },
  about: { paragraph: '', shortBio: '', targetOccupation: '', suggestions: [] },
  experience: [],
  education: [],
  projects: []
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ResumeData>(DEFAULT_DATA);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('resumekeeper_data');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved data", e);
      }
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('resumekeeper_data', JSON.stringify(data));
    }
  }, [data, isHydrated]);

  const updateBasics = (basics: ResumeBasics) => setData(prev => ({ ...prev, basics }));
  const updateAbout = (about: ResumeAbout) => setData(prev => ({ ...prev, about }));

  const addExperience = (exp: Omit<ResumeExperience, 'id'>) => 
    setData(prev => ({ ...prev, experience: [...prev.experience, { ...exp, id: crypto.randomUUID() }] }));
  
  const updateExperience = (id: string, exp: Omit<ResumeExperience, 'id'>) =>
    setData(prev => ({ ...prev, experience: prev.experience.map(e => e.id === id ? { ...exp, id } : e) }));

  const removeExperience = (id: string) =>
    setData(prev => ({ ...prev, experience: prev.experience.filter(e => e.id !== id) }));

  const addEducation = (edu: Omit<ResumeEducation, 'id'>) =>
    setData(prev => ({ ...prev, education: [...prev.education, { ...edu, id: crypto.randomUUID() }] }));

  const updateEducation = (id: string, edu: Omit<ResumeEducation, 'id'>) =>
    setData(prev => ({ ...prev, education: prev.education.map(e => e.id === id ? { ...edu, id } : e) }));

  const removeEducation = (id: string) =>
    setData(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));

  const addProject = (proj: Omit<ResumeProject, 'id'>) =>
    setData(prev => ({ ...prev, projects: [...prev.projects, { ...proj, id: crypto.randomUUID() }] }));

  const updateProject = (id: string, proj: Omit<ResumeProject, 'id'>) =>
    setData(prev => ({ ...prev, projects: prev.projects.map(p => p.id === id ? { ...proj, id } : p) }));

  const removeProject = (id: string) =>
    setData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));

  if (!isHydrated) return null;

  return (
    <ResumeContext.Provider value={{
      data, updateBasics, updateAbout,
      addExperience, updateExperience, removeExperience,
      addEducation, updateEducation, removeEducation,
      addProject, updateProject, removeProject
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) throw new Error("useResume must be used within ResumeProvider");
  return context;
}
