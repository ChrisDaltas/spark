"use client"

import { CircleCheck, Info, LoaderCircle, OctagonX, TriangleAlert } from "lucide-react"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { useTheme } from "@/components/spark/appearance"

/**
 * Toasts: a short confirmation that something happened ("Photo Library disconnected"), bottom
 * centre, gone after four seconds. Popover ground, `--edge` outline, the float shadow, ink text;
 * the icon carries the status color. Follows the person's Light / Dark setting. Use `toast()`
 * from "sonner". Anything the person must act on is an Alert or a Banner, not a toast.
 */
const Toaster = ({ ...props }: ToasterProps) => {
  const [theme] = useTheme()
  return (
    <Sonner
      theme={theme}
      position="bottom-center"
      className="toaster group"
      icons={{
        success: <CircleCheck className="size-4 text-success" />,
        info: <Info className="size-4 text-info" />,
        warning: <TriangleAlert className="size-4 text-warning" />,
        error: <OctagonX className="size-4 text-destructive" />,
        loading: <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />,
      }}
      toastOptions={{
        classNames: {
          toast: "!font-sans !shadow-float",
          title: "!text-sm !font-medium",
          description: "!text-[length:var(--text-caption)] !text-muted-foreground",
        },
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--edge)",
          "--border-radius": "var(--radius-lg)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
