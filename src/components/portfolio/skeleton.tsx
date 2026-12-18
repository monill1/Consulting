'use client'

export function PortfolioSkeleton() {
  return (
    <div className="min-h-screen">
      <div className="h-20" />
      <div className="container mx-auto max-w-4xl px-4 py-20">
        <div className="animate-pulse space-y-6 text-center">
          <div className="h-6 w-40 bg-muted/40 rounded-full mx-auto" />
          <div className="h-16 w-72 bg-muted/40 rounded-2xl mx-auto" />
          <div className="h-8 w-96 bg-muted/40 rounded mx-auto" />
          <div className="h-4 w-full max-w-xl bg-muted/30 rounded mx-auto" />
          <div className="flex gap-3 justify-center pt-4">
            <div className="h-11 w-32 bg-muted/40 rounded-full" />
            <div className="h-11 w-32 bg-muted/40 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
