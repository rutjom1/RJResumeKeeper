
"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useResume } from '@/store/resume-store';
import { Plus, Trash2, Link as LinkIcon, Upload, ExternalLink, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ProjectsPage() {
  const { data, addProject, updateProject, removeProject } = useResume();
  const { toast } = useToast();
  
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    evidenceType: 'url' as 'url' | 'upload',
    evidenceValue: ''
  });

  const handleAddProject = () => {
    if (!newProject.title || !newProject.description || !newProject.evidenceValue) {
      toast({
        variant: "destructive",
        title: "Incomplete Fields",
        description: "Please fill in all project details and provide evidence."
      });
      return;
    }
    addProject(newProject);
    setNewProject({ title: '', description: '', evidenceType: 'url', evidenceValue: '' });
    toast({ title: "Project Added", description: "Successfully added to your portfolio." });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tight">Project Portfolio</h2>
        <p className="text-muted-foreground">Showcase your best work with supporting evidence.</p>
      </div>

      <Card className="border-primary/20 bg-primary/[0.02]">
        <CardHeader>
          <CardTitle>Add New Project</CardTitle>
          <CardDescription>Include at least one evidence source (URL or File).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="proj-title">Project Title</Label>
            <Input 
              id="proj-title" 
              value={newProject.title} 
              onChange={(e) => setNewProject({...newProject, title: e.target.value})}
              placeholder="e.g., E-commerce Redesign"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="proj-desc">Description</Label>
            <Textarea 
              id="proj-desc" 
              value={newProject.description} 
              onChange={(e) => setNewProject({...newProject, description: e.target.value})}
              placeholder="Briefly explain what you built and achieved..."
            />
          </div>
          
          <div className="space-y-3 pt-2">
            <Label>Evidence Source</Label>
            <RadioGroup 
              value={newProject.evidenceType} 
              onValueChange={(val: 'url' | 'upload') => setNewProject({...newProject, evidenceType: val, evidenceValue: ''})}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="url" id="url-type" />
                <Label htmlFor="url-type" className="flex items-center gap-1 cursor-pointer"><LinkIcon className="w-3 h-3" /> External URL</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="upload" id="upload-type" />
                <Label htmlFor="upload-type" className="flex items-center gap-1 cursor-pointer"><Upload className="w-3 h-3" /> Upload File</Label>
              </div>
            </RadioGroup>

            {newProject.evidenceType === 'url' ? (
              <Input 
                value={newProject.evidenceValue} 
                onChange={(e) => setNewProject({...newProject, evidenceValue: e.target.value})}
                placeholder="https://github.com/yourproject..."
              />
            ) : (
              <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center hover:bg-muted/50 transition-colors">
                <Input 
                  type="file" 
                  className="hidden" 
                  id="file-upload" 
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setNewProject({...newProject, evidenceValue: file.name});
                  }}
                />
                <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-2">
                  <Upload className="w-8 h-8 text-muted-foreground" />
                  <span className="text-sm font-medium">{newProject.evidenceValue || 'Click to select file'}</span>
                  <span className="text-xs text-muted-foreground">PDF, Image, or Zip</span>
                </label>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full gap-2" onClick={handleAddProject}>
            <Plus className="w-4 h-4" /> Save Project
          </Button>
        </CardFooter>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.projects.length === 0 ? (
          <div className="col-span-full py-12 text-center text-muted-foreground">
            No projects added yet. Start by adding one above.
          </div>
        ) : (
          data.projects.map((proj) => (
            <Card key={proj.id} className="flex flex-col">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="space-y-1">
                  <CardTitle>{proj.title}</CardTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeProject(proj.id)}>
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground line-clamp-3">{proj.description}</p>
              </CardContent>
              <CardFooter className="pt-2 border-t mt-4 flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs font-medium text-primary">
                  {proj.evidenceType === 'url' ? <LinkIcon className="w-3 h-3" /> : <Upload className="w-3 h-3" />}
                  <span className="truncate max-w-[150px]">{proj.evidenceValue}</span>
                </div>
                {proj.evidenceType === 'url' && (
                  <a href={proj.evidenceValue} target="_blank" rel="noopener noreferrer" className="text-xs flex items-center gap-1 hover:underline">
                    View <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
