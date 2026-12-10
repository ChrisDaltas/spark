"use client"

import * as React from "react"
import { ImagePlus } from "lucide-react"
import { cn } from "cn"
import { ProjectGlyph, projectEmoji, projectHues, projectIcons } from "@/components/spark/project/glyph"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldError, FieldHelp } from "@/components/ui/field"
import { hueSolid, type Hue } from "@/components/ui/icon-tile"
import { Input } from "@/components/ui/input"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import type { Project, ProjectIcon } from "@/lib/projects"

const NAME_MAX = 40
/** A picture is kept at this size, in this browser only. */
const PICTURE = 128

/** Crop a picture to a square and shrink it, so it can be kept in the browser as a small data URL. */
function shrink(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new window.Image()
    img.onload = () => {
      const side = Math.min(img.width, img.height)
      const canvas = document.createElement("canvas")
      canvas.width = PICTURE
      canvas.height = PICTURE
      const ctx = canvas.getContext("2d")
      URL.revokeObjectURL(url)
      if (!ctx) return reject(new Error("no canvas"))
      ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, PICTURE, PICTURE)
      resolve(canvas.toDataURL("image/jpeg", 0.85))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error("not a picture"))
    }
    img.src = url
  })
}

const pickCls = "inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-transparent hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-pressed:border-foreground aria-pressed:bg-accent"

function Body({ project, onSave, onClose }: { project: Project; onSave: (name: string, icon: ProjectIcon) => void; onClose: () => void }) {
  const [name, setName] = React.useState(project.name)
  const [icon, setIcon] = React.useState<ProjectIcon>(project.icon)
  const [tab, setTab] = React.useState<"icon" | "emoji" | "image">(project.icon.type === "emoji" ? "emoji" : project.icon.type === "image" ? "image" : "icon")
  const [own, setOwn] = React.useState("")
  const [bad, setBad] = React.useState(false)
  const file = React.useRef<HTMLInputElement>(null)
  const hue: Hue = icon.type === "icon" ? icon.hue : "blue"
  const picked = icon.type === "icon" ? icon.name : ""
  const empty = !name.trim()

  const choose = async (f?: File) => {
    if (!f) return
    try {
      setIcon({ type: "image", src: await shrink(f) })
      setBad(false)
    } catch {
      setBad(true)
    }
  }

  return (
    <DialogContent className="sm:max-w-110">
      <DialogHeader>
        <DialogTitle>Name and icon</DialogTitle>
        <DialogDescription>How this project shows up in the left menu and at the top of its pages.</DialogDescription>
      </DialogHeader>
      <form
        className="grid gap-5"
        onSubmit={(e) => {
          e.preventDefault()
          if (empty) return
          onSave(name.trim(), icon)
          onClose()
        }}
      >
        <div className="flex items-end gap-3">
          <ProjectGlyph project={{ ...project, icon }} size="lg" />
          <Field className="flex-1">
            <label htmlFor="project-name" className="type-key">
              Name
            </label>
            <Input id="project-name" value={name} maxLength={NAME_MAX} onChange={(e) => setName(e.target.value)} aria-invalid={empty || undefined} autoComplete="off" />
          </Field>
        </div>
        {empty && <FieldError>Give it a name.</FieldError>}

        <div className="grid gap-3">
          <Segmented value={tab} onValueChange={(v) => setTab(v as typeof tab)} aria-label="Icon type" className="w-fit">
            <SegmentedItem value="icon" className="h-8 px-3">Icon</SegmentedItem>
            <SegmentedItem value="emoji" className="h-8 px-3">Emoji</SegmentedItem>
            <SegmentedItem value="image" className="h-8 px-3">Picture</SegmentedItem>
          </Segmented>

          {tab === "icon" && (
            <div className="grid gap-3">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Color">
                {projectHues.map((h) => (
                  <button
                    key={h}
                    type="button"
                    aria-label={h}
                    aria-pressed={icon.type === "icon" && icon.hue === h}
                    onClick={() => setIcon({ type: "icon", name: picked || "heart", hue: h })}
                    className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full border border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-pressed:border-foreground"
                  >
                    <span className={cn("size-4.5 rounded-full", hueSolid[h])} />
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1" role="group" aria-label="Icon">
                {Object.entries(projectIcons).map(([key, Glyph]) => (
                  <button key={key} type="button" aria-label={key} aria-pressed={picked === key} onClick={() => setIcon({ type: "icon", name: key, hue })} className={pickCls}>
                    <Glyph className="size-4" />
                  </button>
                ))}
              </div>
              {project.kind === "source" && icon.type !== "source" && (
                <Button type="button" variant="link" size="sm" className="w-fit" onClick={() => setIcon({ type: "source" })}>
                  Use the one it came with
                </Button>
              )}
            </div>
          )}

          {tab === "emoji" && (
            <div className="grid gap-3">
              <div className="flex flex-wrap gap-1" role="group" aria-label="Emoji">
                {projectEmoji.map((char) => (
                  <button key={char} type="button" aria-label={char} aria-pressed={icon.type === "emoji" && icon.char === char} onClick={() => setIcon({ type: "emoji", char })} className={cn(pickCls, "text-base leading-none")}>
                    {char}
                  </button>
                ))}
              </div>
              <Field>
                <label htmlFor="project-emoji" className="type-key">
                  Or type your own
                </label>
                <Input
                  id="project-emoji"
                  value={own}
                  placeholder="Paste or type one emoji"
                  autoComplete="off"
                  onChange={(e) => {
                    const first = [...e.target.value.trim()].slice(0, 4).join("")
                    setOwn(first)
                    if (first) setIcon({ type: "emoji", char: first })
                  }}
                />
              </Field>
            </div>
          )}

          {tab === "image" && (
            <div className="grid gap-2">
              <input ref={file} type="file" accept="image/*" className="sr-only" aria-label="Choose a picture" onChange={(e) => choose(e.target.files?.[0])} />
              <Button type="button" variant="outline" className="w-fit" onClick={() => file.current?.click()}>
                <ImagePlus /> {icon.type === "image" ? "Choose another picture" : "Choose a picture"}
              </Button>
              {bad ? <FieldError>That file isn&apos;t a picture Spark can read. Try a JPG or PNG.</FieldError> : <FieldHelp>Cropped to a square. It stays in this browser; nothing is uploaded in the concept.</FieldHelp>}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={empty}>
            Save
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  )
}

/**
 * Rename a project and change its icon (decided Dec 10, 2026): another icon in one of the eight
 * hues, an emoji, or a picture of your own. As in Notion and Basedash, the icon beside the name
 * is what opens it. The tile at the top shows the choice before it is saved.
 */
export function EditProject({ project, open, onOpenChange, onSave }: { project: Project; open: boolean; onOpenChange: (open: boolean) => void; onSave: (name: string, icon: ProjectIcon) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && <Body project={project} onSave={onSave} onClose={() => onOpenChange(false)} />}
    </Dialog>
  )
}
