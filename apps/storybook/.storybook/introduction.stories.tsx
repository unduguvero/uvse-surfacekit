import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "@uvse/surfacekit/components/badge"
import { Button } from "@uvse/surfacekit/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@uvse/surfacekit/components/card"

const meta = {
  title: "UVSE SurfaceKit/Introduction",
  parameters: { layout: "fullscreen" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Overview: Story = {
  tags: ["dark-a11y"],
  render: () => (
    <main className="min-h-screen bg-background px-6 py-12 text-foreground">
      <div className="mx-auto grid max-w-6xl gap-6">
        <Badge variant="secondary">UVSE Web UI Foundation</Badge>
        <h1 className="font-heading text-4xl font-semibold">SurfaceKit component library</h1>
        <p className="max-w-2xl text-muted-foreground">
          Review reusable React components and patterns for UVSE web applications.
          This showcase contains UI only: authentication, permissions and business
          workflows remain responsibilities of host applications.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Inspect components</CardTitle>
              <CardDescription>Use stories to review interactions, states and accessibility.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button>Primary action</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Review light and dark themes</CardTitle>
              <CardDescription>Change the Storybook theme toolbar to compare appearances.</CardDescription>
            </CardHeader>
            <CardContent>
              The application controls credentials, navigation and tenant scope.
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  ),
}
