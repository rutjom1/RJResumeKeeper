"use client"

import React from 'react';
import { useResume } from '@/store/resume-store';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, ExternalLink, Briefcase, GraduationCap, Code2, Globe, User } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function PreviewPage() {
  const { data } = useResume();
  const avatarPlaceholder = PlaceHolderImages.find(img => img.id === 'avatar-placeholder')?.imageUrl || '';

  // Show a default state even if name is missing so user doesn't see a blank screen
  const hasData = data.basics.name || data.experience.length > 0 || data.projects.length > 0 || data.education.length > 0;

  if (!hasData) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
          <Globe className="w-8 h-8 text-muted-foreground" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Portfolio is Empty</h3>
          <p className="text-muted-foreground">Go to the Profile page to start building your portfolio.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* BRANDING HEADER */}
      <div className="text-center py-2 border-b border-primary/10 mb-8">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary/60">AI Resume Generator • Verified Portfolio</span>
      </div>

      {/* HERO SECTION */}
      <section className="text-center space-y-6">
        <div className="relative w-32 h-32 mx-auto">
          <Image 
            src={avatarPlaceholder} 
            alt={data.basics.name || 'Profile Picture'}
            fill
            className="rounded-full object-cover border-4 border-white shadow-xl"
            data-ai-hint="professional headshot"
          />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-primary">
            {data.basics.name || 'Your Name'}
          </h1>
          <p className="text-xl md:text-2xl text-secondary font-medium">
            {data.basics.headline || 'Your Headline'}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          {data.basics.email && (
            <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> {data.basics.email}</span>
          )}
          {data.basics.phone && (
            <span className="flex items-center gap-1.5"><Phone className="w-4 h-4" /> {data.basics.phone}</span>
          )}
          {data.basics.location && (
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {data.basics.location}</span>
          )}
        </div>
      </section>

      {/* BIO SECTION */}
      <section className="max-w-3xl mx-auto space-y-4">
        <Card className="rounded-2xl shadow-sm border border-border overflow-hidden">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <User className="w-6 h-6 text-primary" /> Professional Summary
            </h2>
            {data.about.shortBio && (
              <p className="text-lg leading-relaxed text-foreground/90 italic mb-6">
                "{data.about.shortBio}"
              </p>
            )}
            <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {data.about.paragraph || 'Add your professional summary in the profile section.'}
            </div>
            {data.basics.skills.length > 0 && (
              <div className="mt-8 pt-8 border-t flex flex-wrap gap-2">
                {data.basics.skills.map(skill => (
                  <Badge key={skill} variant="secondary" className="px-3 py-1 font-medium">{skill}</Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {/* EXPERIENCE SECTION */}
      {data.experience.length > 0 && (
        <section className="space-y-8">
          <div className="flex items-center gap-2 px-4">
            <Briefcase className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Experience</h2>
          </div>
          <div className="space-y-4">
            {data.experience.map((exp) => (
              <Card key={exp.id} className="overflow-hidden group hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-[200px_1fr] min-h-[150px]">
                    <div className="bg-accent p-6 flex flex-col justify-center">
                      <span className="text-sm font-bold text-primary/80 mb-1">{exp.duration}</span>
                      <h4 className="font-bold text-foreground">{exp.company}</h4>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-primary mb-4">{exp.title}</h3>
                      <ul className="space-y-3">
                        {exp.responsibilities.filter(r => r.trim() !== '').map((resp, i) => (
                          <li key={i} className="flex gap-3 text-muted-foreground">
                            <span className="text-secondary font-bold">•</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* PROJECTS SECTION */}
      {data.projects.length > 0 && (
        <section className="space-y-8">
          <div className="flex items-center gap-2 px-4">
            <Code2 className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Featured Projects</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.projects.map((proj) => (
              <Card key={proj.id} className="flex flex-col group hover:-translate-y-1 transition-transform">
                <div className="aspect-video relative overflow-hidden bg-muted">
                  <Image 
                    src={`https://picsum.photos/seed/${proj.title.length + 10}/600/400`} 
                    alt={proj.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint="software project"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                    <h3 className="text-white font-bold text-lg">{proj.title}</h3>
                  </div>
                </div>
                <CardContent className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-widest bg-background">
                      {proj.evidenceType}
                    </Badge>
                    {proj.evidenceType === 'url' && (
                      <a 
                        href={proj.evidenceValue} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary font-bold text-sm flex items-center gap-1 hover:underline"
                      >
                        Explore <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* EDUCATION SECTION */}
      {data.education.length > 0 && (
        <section className="space-y-8">
          <div className="flex items-center gap-2 px-4">
            <GraduationCap className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Education</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.education.map((edu) => (
              <div key={edu.id} className="bg-white p-6 rounded-xl border flex justify-between items-center group">
                <div>
                  <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{edu.degree}</h4>
                  <p className="text-muted-foreground">{edu.institution}</p>
                </div>
                <Badge variant="secondary">{edu.year}</Badge>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="pt-20 pb-12 text-center text-muted-foreground text-sm border-t">
        <p>&copy; {new Date().getFullYear()} {data.basics.name || 'ResumeKeeper User'}. Generated with ResumeKeeper AI Resume Generator.</p>
      </footer>
    </div>
  );
}
