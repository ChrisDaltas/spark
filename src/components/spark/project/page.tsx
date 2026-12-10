"use client"

import { AlertsPage } from "@/components/spark/project/alerts"
import { ChatPage } from "@/components/spark/project/chat"
import { Dashboard } from "@/components/spark/project/dashboard"
import { DataPage } from "@/components/spark/project/data-table"
import { ProjectFrame, type ProjectTab } from "@/components/spark/project/frame"

/** One page of a project: the frame, and the tab inside it. `kind` says where it lives: a connected source, or a combined dashboard. */
export function ProjectPage({ kind, id, tab }: { kind: "source" | "board"; id: string; tab: ProjectTab }) {
  return (
    <ProjectFrame kind={kind} id={id} tab={tab}>
      {(ctx) => (tab === "chat" ? <ChatPage ctx={ctx} /> : tab === "alerts" ? <AlertsPage ctx={ctx} /> : tab === "data" ? <DataPage ctx={ctx} /> : <Dashboard ctx={ctx} />)}
    </ProjectFrame>
  )
}
