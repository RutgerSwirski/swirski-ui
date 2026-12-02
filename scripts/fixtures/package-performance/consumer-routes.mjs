export const consumerRoutes = {
  consumerStatic: {
    imports: 'import { Stack, Section, Figure, FigureCaption } from "@swirski/ui";',
    content: '<main><Section><Stack><h1>Portfolio</h1><p>Selected work</p><Figure><FigureCaption>Project overview</FigureCaption></Figure></Stack></Section></main>',
    excludes: ["image-gallery", "number-input", "multi-select", "toast-viewport"],
    budget: 0,
  },
  consumerPortfolio: {
    imports: 'import { SwirskiProvider, CursorProvider, CursorDock, Navbar, NavbarBrand, NavbarNav, NavbarLink, MobileMenu, MobileMenuTrigger, MobileMenuContent, MobileMenuTitle, Card, CardTitle, CardMedia, Badge, Button, Text, Stack } from "@swirski/ui";',
    content: '<SwirskiProvider><CursorProvider><Navbar><NavbarBrand href="/">Studio</NavbarBrand><NavbarNav><NavbarLink href="/contact">Contact</NavbarLink></NavbarNav><MobileMenu><MobileMenuTrigger /><MobileMenuContent><MobileMenuTitle>Menu</MobileMenuTitle></MobileMenuContent></MobileMenu></Navbar><main><Stack><Card><CardMedia><img src="/cover.svg" alt="Portfolio cover" /></CardMedia><CardTitle>Case study</CardTitle><Badge>Featured</Badge><Text>Design and development</Text><Button asChild><a href="/work">View work</a></Button></Card></Stack></main><CursorDock label="Choose cursor" /></CursorProvider></SwirskiProvider>',
    excludes: ["image-gallery", "number-input", "multi-select", "toast-viewport", "viewport-video"],
    budget: 39_000,
  },
  consumerContact: {
    imports: 'import { NativeSelect, Field, Label, Input, Textarea, Alert, AlertDescription, Button } from "@swirski/ui";',
    content: '<main><form><Alert><AlertDescription>Tell us about your project</AlertDescription></Alert><Field><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required /></Field><Field><Label htmlFor="kind">Project type</Label><NativeSelect id="kind" name="kind"><option>Website</option></NativeSelect></Field><Field><Label htmlFor="message">Message</Label><Textarea id="message" name="message" required /></Field><Button type="submit">Send</Button></form></main>',
    excludes: ["image-gallery", "number-input", "multi-select", "toast-viewport", "viewport-video"],
    budget: 22_000,
  },
  consumerVideo: {
    imports: 'import { ViewportVideo } from "@swirski/ui";',
    content: '<main><ViewportVideo src="/clip.mp4" controls /></main>',
    excludes: ["image-gallery", "number-input", "multi-select", "toast-viewport"],
    budget: 10_500,
  },
  consumerGallery: {
    client: true,
    imports: 'import { ImageGallery } from "@swirski/ui";',
    content: '<main><ImageGallery items={["/cover.svg"]} renderImage={({ item }) => <img src={item} alt="Project cover" />} /></main>',
    excludes: ["viewport-video", "number-input", "multi-select", "toast-viewport"],
    budget: 26_000,
  },
  consumerProvider: {
    imports: 'import { SwirskiProvider, CursorProvider, CursorDock, Button } from "@swirski/ui";',
    content: '<SwirskiProvider><CursorProvider><main><Button>Action</Button></main><CursorDock label="Choose cursor" /></CursorProvider></SwirskiProvider>',
    excludes: ["image-gallery", "number-input", "multi-select", "toast-viewport", "viewport-video"],
    budget: 28_000,
  },
  consumerMixed: {
    mixed: true,
    imports: 'import { Stack, Section } from "@swirski/ui";',
    content: '<main><Section><Stack><h1>Project</h1><Counter /></Stack></Section></main>',
    excludes: ["viewport-video", "image-gallery", "number-input", "multi-select", "toast-viewport"],
    budget: 10_500,
  },
};
