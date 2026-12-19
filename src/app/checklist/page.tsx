import { ContentPage, pageMetadata } from '@/components/consulting/content-page'
import { checklist } from '@/data/minimal-site'

const description = 'A six-point checklist for choosing a workflow, setting a baseline, and deciding whether your team is ready for an AI pilot.'

export const metadata = pageMetadata('AI readiness checklist', description, '/checklist')

export default function ChecklistPage() {
  return (
    <ContentPage title="Is this workflow ready for an AI pilot?" intro={description}>
      <a className="button download-action" href="/checklist/download" download>Download the checklist</a>
      <ol>{checklist.map(([title, body]) => <li key={title}><strong>{title}.</strong> {body}</li>)}</ol>
      <p>Bring the completed checklist to a discovery call, or use it to compare two workflows with your team.</p>
    </ContentPage>
  )
}
