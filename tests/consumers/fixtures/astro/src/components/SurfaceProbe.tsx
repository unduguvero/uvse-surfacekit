import * as React from "react"
import { Badge } from "@uvse/surfacekit/components/badge"
import { Button } from "@uvse/surfacekit/components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@uvse/surfacekit/components/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@uvse/surfacekit/components/dialog"

export default function SurfaceProbe() {
  const [count, setCount] = React.useState(0)
  const [dark, setDark] = React.useState(false)

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    return () => document.documentElement.classList.remove("dark")
  }, [dark])

  return (
    <section data-testid="uvse-astro-probe" className="rounded-xl bg-background p-6 text-foreground">
      <Card>
        <CardHeader>
          <Badge>UVSE React island</Badge>
          <CardTitle>Astro + Starlight hydration test</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button onClick={() => setCount((value) => value + 1)}>
            Count: {count}
          </Button>
          <Button variant="outline" onClick={() => setDark((value) => !value)}>
            Toggle UVSE theme
          </Button>
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              Open UVSE dialog
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>UVSE portal verification</DialogTitle>
                <DialogDescription>
                  Dialog content must render in the document portal and remain visible.
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </section>
  )
}
