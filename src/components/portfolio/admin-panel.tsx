'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Pencil, Trash2, Save, Loader2, X, ExternalLink, Star } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { toast } from 'sonner'
import type { Profile, Project } from '@/hooks/use-portfolio-data'
import { cn } from '@/lib/utils'

type AdminPanelProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  profile: Profile | null
  projects: Project[]
  onDataChanged: () => void
}

export function AdminPanel({
  open,
  onOpenChange,
  profile,
  projects,
  onDataChanged,
}: AdminPanelProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-2xl overflow-y-auto p-0"
      >
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-border/40 sticky top-0 bg-background/95 backdrop-blur z-10">
          <SheetTitle className="flex items-center gap-2">
            <span className="text-lg font-bold">Admin Panel</span>
            <Badge variant="secondary" className="text-xs">
              Manage your portfolio
            </Badge>
          </SheetTitle>
        </SheetHeader>

        <div className="p-6">
          <Tabs defaultValue="projects">
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
            </TabsList>

            <TabsContent value="projects">
              <ProjectsAdmin
                projects={projects}
                onDataChanged={onDataChanged}
              />
            </TabsContent>

            <TabsContent value="profile">
              <ProfileAdmin profile={profile} onDataChanged={onDataChanged} />
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  )
}

/* ---------------- Projects admin ---------------- */

function ProjectsAdmin({
  projects,
  onDataChanged,
}: {
  projects: Project[]
  onDataChanged: () => void
}) {
  const [editing, setEditing] = useState<Project | null>(null)
  const [creating, setCreating] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Your projects</h3>
          <p className="text-sm text-muted-foreground">
            {projects.length} project{projects.length !== 1 ? 's' : ''} published
          </p>
        </div>
        <Button size="sm" onClick={() => setCreating(true)}>
          <Plus className="h-4 w-4 mr-1" />
          Add Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-2xl">
          <p>No projects yet.</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => setCreating(true)}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add your first project
          </Button>
        </div>
      ) : (
        <div className="space-y-2">
          {projects.map((p) => (
            <div
              key={p.id}
              className="flex items-start gap-3 p-3 rounded-xl border border-border/40 hover:border-border transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium truncate">{p.title}</h4>
                  {p.featured && (
                    <Star className="h-3.5 w-3.5 fill-primary text-primary shrink-0" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">
                  {p.description}
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Badge variant="secondary" className="text-xs">
                    {p.category}
                  </Badge>
                  {p.year && (
                    <span className="text-xs text-muted-foreground">
                      {p.year}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8"
                  onClick={() => setEditing(p)}
                  aria-label="Edit"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <DeleteProjectButton
                  project={p}
                  onDeleted={onDataChanged}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <ProjectFormDialog
        open={creating}
        onOpenChange={setCreating}
        project={null}
        onSaved={() => {
          setCreating(false)
          onDataChanged()
        }}
      />
      <ProjectFormDialog
        open={!!editing}
        onOpenChange={(v) => !v && setEditing(null)}
        project={editing}
        onSaved={() => {
          setEditing(null)
          onDataChanged()
        }}
      />
    </div>
  )
}

function DeleteProjectButton({
  project,
  onDeleted,
}: {
  project: Project
  onDeleted: () => void
}) {
  const [deleting, setDeleting] = useState(false)
  const handle = async () => {
    if (!confirm(`Delete "${project.title}"? This cannot be undone.`)) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('Delete failed')
      toast.success('Project deleted')
      onDeleted()
    } catch {
      toast.error('Failed to delete project')
    } finally {
      setDeleting(false)
    }
  }
  return (
    <Button
      size="icon"
      variant="ghost"
      className="h-8 w-8 text-destructive hover:text-destructive"
      onClick={handle}
      disabled={deleting}
      aria-label="Delete"
    >
      {deleting ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Trash2 className="h-3.5 w-3.5" />
      )}
    </Button>
  )
}

function ProjectFormDialog({
  open,
  onOpenChange,
  project,
  onSaved,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  project: Project | null
  onSaved: () => void
}) {
  const isEdit = !!project
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: '',
    description: '',
    longDescription: '',
    category: 'Web App',
    imageUrl: '',
    demoUrl: '',
    codeUrl: '',
    tags: '',
    featured: false,
    year: '',
  })

  useEffect(() => {
    if (project) {
      setForm({
        title: project.title,
        description: project.description,
        longDescription: project.longDescription || '',
        category: project.category,
        imageUrl: project.imageUrl || '',
        demoUrl: project.demoUrl || '',
        codeUrl: project.codeUrl || '',
        tags: project.tags,
        featured: project.featured,
        year: project.year || '',
      })
    } else {
      setForm({
        title: '',
        description: '',
        longDescription: '',
        category: 'Web App',
        imageUrl: '',
        demoUrl: '',
        codeUrl: '',
        tags: '',
        featured: false,
        year: '',
      })
    }
  }, [project, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.description) {
      toast.error('Title and description are required')
      return
    }
    setSaving(true)
    try {
      const payload = {
        ...form,
        year: form.year || null,
        imageUrl: form.imageUrl || null,
        demoUrl: form.demoUrl || null,
        codeUrl: form.codeUrl || null,
        longDescription: form.longDescription || null,
      }
      const url = isEdit ? `/api/projects/${project!.id}` : '/api/projects'
      const method = isEdit ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Save failed')
      toast.success(isEdit ? 'Project updated' : 'Project created')
      onSaved()
    } catch {
      toast.error('Failed to save project')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? 'Edit project' : 'Add new project'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="My amazing project"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Short description *</Label>
            <Input
              id="description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="A one-line summary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="longDescription">Full description</Label>
            <Textarea
              id="longDescription"
              rows={4}
              value={form.longDescription}
              onChange={(e) =>
                setForm({ ...form, longDescription: e.target.value })
              }
              placeholder="Detailed write-up shown in the project modal..."
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                placeholder="Web App"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Year</Label>
              <Input
                id="year"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                placeholder="2025"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="https://..."
            />
            {form.imageUrl && (
              <div className="mt-1 aspect-video rounded-lg overflow-hidden border border-border">
                <img
                  src={form.imageUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="demoUrl">Live demo URL</Label>
              <Input
                id="demoUrl"
                value={form.demoUrl}
                onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="codeUrl">Code URL</Label>
              <Input
                id="codeUrl"
                value={form.codeUrl}
                onChange={(e) => setForm({ ...form, codeUrl: e.target.value })}
                placeholder="https://github.com/..."
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma-separated)</Label>
            <Input
              id="tags"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="React, TypeScript, Node.js"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
            <div>
              <Label htmlFor="featured" className="cursor-pointer">
                Featured project
              </Label>
              <p className="text-xs text-muted-foreground">
                Featured projects are highlighted with a star badge
              </p>
            </div>
            <Switch
              id="featured"
              checked={form.featured}
              onCheckedChange={(v) => setForm({ ...form, featured: v })}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              {isEdit ? 'Save changes' : 'Create project'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/* ---------------- Profile admin ---------------- */

function ProfileAdmin({
  profile,
  onDataChanged,
}: {
  profile: Profile | null
  onDataChanged: () => void
}) {
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: '',
    title: '',
    tagline: '',
    bio: '',
    bioLong: '',
    email: '',
    location: '',
    avatarUrl: '',
    resumeUrl: '',
    githubUrl: '',
    linkedinUrl: '',
    twitterUrl: '',
    websiteUrl: '',
    skills: '',
    available: true,
  })

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name,
        title: profile.title,
        tagline: profile.tagline,
        bio: profile.bio,
        bioLong: profile.bioLong,
        email: profile.email,
        location: profile.location,
        avatarUrl: profile.avatarUrl || '',
        resumeUrl: profile.resumeUrl || '',
        githubUrl: profile.githubUrl,
        linkedinUrl: profile.linkedinUrl,
        twitterUrl: profile.twitterUrl,
        websiteUrl: profile.websiteUrl,
        skills: profile.skills,
        available: profile.available,
      })
    }
  }, [profile])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.title) {
      toast.error('Name and title are required')
      return
    }
    setSaving(true)
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          avatarUrl: form.avatarUrl || null,
          resumeUrl: form.resumeUrl || null,
        }),
      })
      if (!res.ok) throw new Error('Save failed')
      toast.success('Profile updated')
      onDataChanged()
    } catch {
      toast.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="p-name">Name *</Label>
          <Input
            id="p-name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="p-title">Title *</Label>
          <Input
            id="p-title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="p-tagline">Tagline (shown on hero)</Label>
        <Input
          id="p-tagline"
          value={form.tagline}
          onChange={(e) => setForm({ ...form, tagline: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="p-bio">Short bio</Label>
        <Textarea
          id="p-bio"
          rows={2}
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="p-bioLong">Full bio (paragraphs separated by blank line)</Label>
        <Textarea
          id="p-bioLong"
          rows={5}
          value={form.bioLong}
          onChange={(e) => setForm({ ...form, bioLong: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="p-email">Email</Label>
          <Input
            id="p-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="p-location">Location</Label>
          <Input
            id="p-location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="p-skills">Skills (comma-separated, shown in marquee)</Label>
        <Input
          id="p-skills"
          value={form.skills}
          onChange={(e) => setForm({ ...form, skills: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="p-avatar">Avatar image URL</Label>
        <Input
          id="p-avatar"
          value={form.avatarUrl}
          onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
          placeholder="https://..."
        />
        {form.avatarUrl && (
          <div className="mt-1 w-24 h-24 rounded-full overflow-hidden border border-border">
            <img
              src={form.avatarUrl}
              alt="Avatar preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="p-resume">Resume URL (optional)</Label>
        <Input
          id="p-resume"
          value={form.resumeUrl}
          onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
          placeholder="https://..."
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="p-github">GitHub URL</Label>
          <Input
            id="p-github"
            value={form.githubUrl}
            onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="p-linkedin">LinkedIn URL</Label>
          <Input
            id="p-linkedin"
            value={form.linkedinUrl}
            onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="p-twitter">Twitter URL</Label>
          <Input
            id="p-twitter"
            value={form.twitterUrl}
            onChange={(e) => setForm({ ...form, twitterUrl: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="p-website">Website URL</Label>
          <Input
            id="p-website"
            value={form.websiteUrl}
            onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
          />
        </div>
      </div>

      <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
        <div>
          <Label htmlFor="p-available" className="cursor-pointer">
            Available for work
          </Label>
          <p className="text-xs text-muted-foreground">
            Shows the green &quot;Available&quot; badge on the hero
          </p>
        </div>
        <Switch
          id="p-available"
          checked={form.available}
          onCheckedChange={(v) => setForm({ ...form, available: v })}
        />
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={saving}>
          {saving ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save profile
        </Button>
      </div>
    </form>
  )
}
