export const scenarios = {
  graphics: {
    imports: 'import { Checkerboard, Halftone, HeroTitle, HighlightText, Marquee, Separator, Shape, Sticker } from "@swirski/ui";',
    content: '<main><HeroTitle variant="outline">Print</HeroTitle><HighlightText>Edition 04</HighlightText><Sticker shape="starburst">New</Sticker><Halftone/><Checkerboard/><Shape type="sparkle"/><Separator variant="stitch"/><Marquee animated={false}>Static strip</Marquee></main>',
  },
  movingGraphics: {
    imports: 'import { Marquee } from "@swirski/ui";',
    content: '<main><Marquee>Made by hand</Marquee></main>',
  },
  react: { imports: "", content: '<main><h1>Package performance</h1><button>Save</button></main>' },
  button: { imports: 'import { Button } from "@swirski/ui";', content: '<main><h1>Package performance</h1><Button>Save</Button></main>' },
  basics: { imports: 'import { Button, Card, Input } from "@swirski/ui";', content: '<main><h1>Package performance</h1><Card><Input aria-label="Name" /><Button>Save</Button></Card></main>' },
  interactions: {
    imports: 'import { Dialog, DialogContent, DialogTitle, DialogTrigger, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Select } from "@swirski/ui";',
    content: '<main><Dialog><DialogTrigger>Edit</DialogTrigger><DialogContent><DialogTitle>Settings</DialogTitle><Select aria-label="Plan" options={[{ value: "studio", label: "Studio" }]} /></DialogContent></Dialog><DropdownMenu><DropdownMenuTrigger>Actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Save</DropdownMenuItem></DropdownMenuContent></DropdownMenu></main>',
  },
  static: {
    imports: 'import { Progress, Separator, Skeleton } from "@swirski/ui";',
    content: '<main><h1>Static catalogue</h1><Progress value={50} aria-label="Progress" /><Separator /><Skeleton /></main>',
  },
  themed: {
    imports: 'import { Button, SwirskiProvider, createSwirskiTheme } from "@swirski/ui";',
    content: '<main><SwirskiProvider theme={createSwirskiTheme({ semantic: { primary: "#254d80" } })}><Button>Save</Button></SwirskiProvider></main>',
  },
  layout: {
    imports: 'import { AspectRatio, Box, EmptyState, EmptyStateTitle, Flex, Inline, Spacer, Stack } from "@swirski/ui";',
    content: '<main><Box as="section" padding="md"><Stack><Flex direction={{ base: "column", sm: "row" }}><Inline><span>Projects</span></Inline><Spacer /><AspectRatio ratio={16 / 9}>Preview</AspectRatio></Flex><EmptyState><EmptyStateTitle>No projects</EmptyStateTitle></EmptyState></Stack></Box></main>',
  },
  notifications: {
    imports: 'import { ToastProvider, ToastViewport } from "@swirski/ui";',
    content: '<main><ToastProvider maxVisible={2}><p>Notifications</p><ToastViewport position="top-center" /></ToastProvider></main>',
  },
  catalogue: {
    imports: 'import { NativeSelect, NativeFilterBar, NavigationGroup, NavigationItem, LinkPagination } from "@swirski/ui";',
    content: '<main><NavigationGroup aria-label="Views"><NavigationItem href="/pieces" active>All pieces</NavigationItem></NavigationGroup><form><NativeFilterBar defaultExpanded><NativeSelect name="category" aria-label="Category"><option value="">All categories</option></NativeSelect></NativeFilterBar></form><LinkPagination page={1} links={{ pages: [{ href: "/pieces", page: 1 }] }} /></main>',
  },
  complete: {
    imports: 'import * as ui from "@swirski/ui";',
    content: '<main><ui.SwirskiProvider><ui.Button>Save</ui.Button><output>{Object.keys(ui).sort().join(", ")}</output></ui.SwirskiProvider></main>',
  },
  editorial: {
    imports: 'import { Section, Figure, FigureCaption, TextLink } from "@swirski/ui";',
    content: '<main><Section aria-label="Workshop"><Figure><div>Media</div><FigureCaption>Material study</FigureCaption></Figure><TextLink href="/pieces">Browse pieces</TextLink></Section></main>',
  },
  advancedForms: {
    imports: 'import { Combobox, MultiSelect, NumberInput } from "@swirski/ui";',
    content: '<main><form><Combobox aria-label="Material" name="material" options={[{ value: "linen", label: "Linen" }]} /><MultiSelect aria-label="Finishes" name="finish" options={[{ value: "wash", label: "Wash" }]} /><NumberInput aria-label="Weight" name="weight" step={0.1} steppers /></form></main>',
  },
};
