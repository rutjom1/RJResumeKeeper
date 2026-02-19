
"use client"

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useResume } from '@/store/resume-store';
import { generateAboutSection } from '@/ai/flows/generate-about-section';
import { Plus, Trash2, Sparkles, Loader2, Save, HelpCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ProfilePage() {
  const { data, updateBasics, updateAbout, addExperience, updateExperience, removeExperience, addEducation, updateEducation, removeEducation } = useResume();
  const { toast } = useToast();
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleBasicsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateBasics({ ...data.basics, [e.target.name]: e.target.value });
  };

  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateBasics({ ...data.basics, skills: e.target.value.split(',').map(s => s.trim()) });
  };

  const handleAboutChange = (field: string, value: any) => {
    updateAbout({ ...data.about, [field]: value });
  };

  const handleGenerateAbout = async () => {
    if (data.experience.length === 0 && data.basics.skills.length === 0) {
      toast({
        variant: "destructive",
        title: "Incomplete Profile",
        description: "Please add some experience and skills first to generate a better bio."
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateAboutSection({
        experience: data.experience.map(e => ({
          title: e.title,
          company: e.company,
          duration: e.duration,
          responsibilities: e.responsibilities
        })),
        education: data.education.map(e => ({
          degree: e.degree,
          institution: e.institution,
          year: e.year
        })),
        skills: data.basics.skills,
        targetOccupation: data.about.targetOccupation
      });
      
      updateAbout({ 
        ...data.about,
        paragraph: result.aboutParagraph, 
        shortBio: result.shortBio,
        suggestions: result.suggestions
      });

      toast({ 
        title: "Bio & Suggestions Generated", 
        description: "Your profile has been updated with AI-driven content and career advice." 
      });
    } catch (error) {
      toast({ variant: "destructive", title: "Generation Failed", description: "Could not generate bio at this time." });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveProfile = () => {
    toast({
      title: "Profile Saved",
      description: "All your changes have been successfully saved.",
    });
    router.push('/preview');
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tight">Your Profile</h2>
        <p className="text-muted-foreground">Manage your core resume information and get AI-powered career coaching.</p>
      </div>

      <Tabs defaultValue="basics" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-8">
          <TabsTrigger value="basics">Basics</TabsTrigger>
          <TabsTrigger value="about">About & AI</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
        </TabsList>

        {/* BASICS */}
        <TabsContent value="basics">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>General details for your portfolio header.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" value={data.basics.name} onChange={handleBasicsChange} placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="headline">Current Title</Label>
                  <Input id="headline" name="headline" value={data.basics.headline} onChange={handleBasicsChange} placeholder="Senior Product Designer" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" value={data.basics.email} onChange={handleBasicsChange} placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" value={data.basics.phone} onChange={handleBasicsChange} placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" name="location" value={data.basics.location} onChange={handleBasicsChange} placeholder="San Francisco, CA" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="skills">Skills (comma separated)</Label>
                <Input id="skills" value={data.basics.skills.join(', ')} onChange={handleSkillsChange} placeholder="React, TypeScript, Node.js" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ABOUT & AI */}
        <TabsContent value="about" className="space-y-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" /> AI Career Assist
              </CardTitle>
              <CardDescription>Enter the job you're aiming for and let AI tailor your bio and ask you improvement questions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="targetOccupation">Target Occupation</Label>
                <div className="flex gap-2">
                  <Input 
                    id="targetOccupation" 
                    value={data.about.targetOccupation} 
                    onChange={(e) => handleAboutChange('targetOccupation', e.target.value)} 
                    placeholder="e.g. Senior Software Engineer, Marketing Manager..."
                    className="bg-white"
                  />
                  <Button 
                    onClick={handleGenerateAbout} 
                    disabled={isGenerating}
                    className="gap-2 shrink-0"
                  >
                    {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    Generate
                  </Button>
                </div>
              </div>

              {data.about.suggestions && data.about.suggestions.length > 0 && (
                <Alert className="bg-white border-primary/20">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  <AlertTitle className="font-bold">Career Coaching Questions</AlertTitle>
                  <AlertDescription>
                    <ul className="mt-2 space-y-2 list-disc list-inside text-sm">
                      {data.about.suggestions.map((q, i) => (
                        <li key={i} className="text-foreground/80">{q}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Professional Summary</CardTitle>
              <CardDescription>Generated or manual summary of your career.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="paragraph">Summary (80-120 words)</Label>
                <Textarea 
                  id="paragraph" 
                  className="min-h-[150px]" 
                  value={data.about.paragraph} 
                  onChange={(e) => handleAboutChange('paragraph', e.target.value)} 
                  placeholder="Write a few paragraphs about your career..."
                />
                <p className="text-xs text-muted-foreground text-right">
                  {data.about.paragraph.split(/\s+/).filter(Boolean).length} words
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="shortBio">Short Bio (1-2 sentences)</Label>
                <Input 
                  id="shortBio" 
                  value={data.about.shortBio} 
                  onChange={(e) => handleAboutChange('shortBio', e.target.value)} 
                  placeholder="Concise intro for your profile card..."
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* EXPERIENCE */}
        <TabsContent value="experience">
          <div className="space-y-4">
            {data.experience.map((exp) => (
              <Card key={exp.id}>
                <CardHeader className="flex flex-row items-start justify-between">
                  <div className="space-y-1 flex-1 pr-4">
                    <Input 
                      className="font-bold text-lg border-none p-0 h-auto focus-visible:ring-0 shadow-none" 
                      value={exp.title} 
                      onChange={(e) => updateExperience(exp.id, { ...exp, title: e.target.value })}
                    />
                    <Input 
                      className="text-primary border-none p-0 h-auto focus-visible:ring-0 shadow-none" 
                      value={exp.company} 
                      onChange={(e) => updateExperience(exp.id, { ...exp, company: e.target.value })}
                    />
                    <Input 
                      className="text-xs text-muted-foreground border-none p-0 h-auto focus-visible:ring-0 shadow-none" 
                      value={exp.duration} 
                      onChange={(e) => updateExperience(exp.id, { ...exp, duration: e.target.value })}
                    />
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeExperience(exp.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider font-bold">Key Responsibilities</Label>
                    <div className="space-y-2">
                      {[0, 1, 2].map((idx) => (
                        <div key={idx} className="flex gap-2 items-center">
                          <span className="text-primary font-bold">•</span>
                          <Input 
                            value={exp.responsibilities[idx]} 
                            onChange={(e) => {
                              const newResps = [...exp.responsibilities] as [string, string, string];
                              newResps[idx] = e.target.value;
                              updateExperience(exp.id, { ...exp, responsibilities: newResps });
                            }}
                            placeholder={`Responsibility ${idx + 1}`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            <Button className="w-full gap-2" variant="outline" onClick={() => addExperience({
              company: 'New Company',
              title: 'Job Title',
              duration: 'Jan 2020 - Present',
              responsibilities: ['', '', '']
            })}>
              <Plus className="w-4 h-4" /> Add Experience
            </Button>
          </div>
        </TabsContent>

        {/* EDUCATION */}
        <TabsContent value="education">
          <div className="space-y-4">
            {data.education.map((edu) => (
              <Card key={edu.id}>
                <CardHeader className="flex flex-row items-start justify-between">
                  <div className="space-y-1 flex-1 pr-4">
                    <Input 
                      className="font-bold text-lg border-none p-0 h-auto focus-visible:ring-0 shadow-none" 
                      value={edu.degree} 
                      onChange={(e) => updateEducation(edu.id, { ...edu, degree: e.target.value })}
                    />
                    <Input 
                      className="text-primary border-none p-0 h-auto focus-visible:ring-0 shadow-none" 
                      value={edu.institution} 
                      onChange={(e) => updateEducation(edu.id, { ...edu, institution: e.target.value })}
                    />
                    <Input 
                      className="text-xs text-muted-foreground border-none p-0 h-auto focus-visible:ring-0 shadow-none" 
                      value={edu.year} 
                      onChange={(e) => updateEducation(edu.id, { ...edu, year: e.target.value })}
                    />
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeEducation(edu.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </CardHeader>
              </Card>
            ))}
            <Button className="w-full gap-2" variant="outline" onClick={() => addEducation({
              degree: 'Bachelor of Science',
              institution: 'University Name',
              year: '2020'
            })}>
              <Plus className="w-4 h-4" /> Add Education
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      <div className="pt-6 border-t flex justify-end">
        <Button size="lg" className="gap-2 px-8 font-bold shadow-lg" onClick={handleSaveProfile}>
          <Save className="w-5 h-5" /> Save Profile Changes
        </Button>
      </div>
    </div>
  );
}
