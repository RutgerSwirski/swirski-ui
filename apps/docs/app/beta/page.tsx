import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import NavBar from "@/components/NavBar";
import {
  Badge, Button, Card, CardContent, Container, Grid,
  SwirskiProvider, Text, Title, swirskiThemePresets,
} from "@swirski/ui";

const repository = "https://github.com/RutgerSwirski/swirski-ui";
const presetNames = ["classic", "minimal", "industrial", "pop", "print"] as const;

export const metadata: Metadata = {
  title: "Swirski UI 2.0 Beta 1",
  description: "Beta installation, migration, theme presets and release notes for Swirski UI 2.0.",
};

export default function BetaPage() {
  return (
    <>
      <NavBar />
      <main>
        <Container className="grid gap-12 py-12 md:py-16">
          <header className="grid max-w-3xl gap-4">
            <div><Badge tone="yellow">2.0 Beta 1</Badge></div>
            <Title order={1} size="h1">Swirski UI 2.0</Title>
            <Text size="lg">
              The first beta brings isolated styles, semantic themes, accessible forms,
              React 18 and 19 support, and smaller bundles for focused imports.
            </Text>
          </header>

          <section id="install" className="grid gap-4">
            <Title order={2} size="h3">Install the beta</Title>
            <Text>Once published, install from the beta channel or pin this exact release.</Text>
            <CodeBlock code={"npm install @swirski/ui@beta\nnpm install @swirski/ui@2.0.0-beta.1"} />
            <Text>
              <code>npm install @swirski/ui</code> selects stable 1.3.0.
              The examples and features on this site describe the 2.0 beta.
            </Text>
          </section>

          <section id="whats-new" className="grid gap-4">
            <Title order={2} size="h3">What changed</Title>
            <ul className="grid list-disc gap-2 pl-6">
              <li>Nested overlay dismissal, keyboard focus restoration, and Dialog and Drawer in open Shadow DOM.</li>
              <li>React 18 and 19, Next.js App Router hydration, and verified static Server Component exports.</li>
              <li>Shared Field associations, native forms, React Hook Form and Zod examples, and predictable controlled state.</li>
              <li>Scoped CSS, optional reset and fonts, shared motion and storage subscriptions, and native theme presets.</li>
            </ul>
            <Button href={`${repository}/blob/main/docs/release-2.0.0-beta.1.md`} variant="outline">
              Full release notes
            </Button>
          </section>

          <section id="migration" className="grid gap-4">
            <Title order={2} size="h3">Migrate from 1.3</Title>
            <Text>Import the component stylesheet once. Keep reset and fonts as explicit opt-ins.</Text>
            <CodeBlock code={'import "@swirski/ui/styles.css";\n// Optional\nimport "@swirski/ui/reset.css";\nimport "@swirski/ui/fonts.css";'} />
            <Text>
              Use default props for initial uncontrolled values, handle failed clipboard writes, and keep event
              handlers in Client Components. Existing flat theme settings and compatibility aliases still work.
            </Text>
            <Button href={`${repository}/blob/main/docs/migration-2.0.md`} variant="outline">
              Full migration guide
            </Button>
          </section>

          <section id="themes" className="grid gap-4">
            <Title order={2} size="h3">Theme presets</Title>
            <Grid gap="md" className="md:grid-cols-3">
              {presetNames.map((preset) => (
                <SwirskiProvider className="h-full" key={preset} theme={swirskiThemePresets[preset]}>
                  <Card className="h-full" interactive={false}>
                    <CardContent className="grid gap-3">
                      <Text className="capitalize" weight="black">{preset}</Text>
                      <Button className="w-fit" tone="blue">Preview</Button>
                    </CardContent>
                  </Card>
                </SwirskiProvider>
              ))}
            </Grid>
            <CodeBlock code={'<SwirskiProvider theme={swirskiThemePresets.industrial}>\n  <Button tone="blue">Save</Button>\n</SwirskiProvider>'} />
          </section>

          <section id="performance" className="grid gap-4">
            <Title order={2} size="h3">Measured performance</Title>
            <Text>
              The Button-only Vite production fixture measured 106.53 kB gzip before the package audit and
              70.49 kB after the reliability work, including React in both runs. The verified static Next.js
              route ships zero additional client JavaScript above the framework-only control.
            </Text>
            <Link className="underline" href={`${repository}/blob/main/docs/package-performance.md`}>Read the performance audit</Link>
          </section>

          <section id="limitations" className="grid gap-4">
            <Title order={2} size="h3">Known limitations</Title>
            <Text>
              Physical iOS and Android testing and manual screen-reader checks remain open. React Native has
              fewer components than web, and advanced components and component-specific tokens have limited coverage.
              Closed Shadow DOM and projected slot layouts are outside the verified modal coverage.
            </Text>
            <Text>
              The npm stylesheet follows the Tailwind v4 browser baseline. Copied registry CSS also requires
              native CSS scope. <Link className="underline" href="/get-started#browser-support">Check browser requirements.</Link>
            </Text>
            <Button href={`${repository}/issues`} variant="outline">Report a beta issue</Button>
          </section>
        </Container>
      </main>
    </>
  );
}
