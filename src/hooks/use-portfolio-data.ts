'use client'

import { useCallback, useEffect, useState } from 'react'

export type Project = {
  id: string
  title: string
  description: string
  longDescription: string | null
  category: string
  imageUrl: string | null
  demoUrl: string | null
  codeUrl: string | null
  tags: string
  featured: boolean
  year: string | null
  order: number
  createdAt: string
  updatedAt: string
}

export type Profile = {
  id: string
  name: string
  title: string
  tagline: string
  bio: string
  bioLong: string
  email: string
  location: string
  avatarUrl: string | null
  resumeUrl: string | null
  githubUrl: string
  linkedinUrl: string
  twitterUrl: string
  websiteUrl: string
  skills: string
  available: boolean
}

export function usePortfolioData() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const [profRes, projRes] = await Promise.all([
        fetch('/api/profile'),
        fetch('/api/projects'),
      ])
      const profData = await profRes.json()
      const projData = await projRes.json()
      if (profData.profile) setProfile(profData.profile)
      if (projData.projects) setProjects(projData.projects)
    } catch (e) {
      console.error('Failed to fetch portfolio data', e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { profile, projects, loading, refresh, setProjects, setProfile }
}
