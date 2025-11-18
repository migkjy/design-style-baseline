import type { LucideIcon } from 'lucide-react'
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bell,
  Bold,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Code,
  FileText,
  Image as ImageIcon,
  Italic,
  LayoutGrid,
  Link,
  List,
  ListOrdered,
  MessageCircle,
  MessageSquare,
  Mic,
  Paperclip,
  PenSquare,
  PieChart,
  Quote,
  Search,
  Send,
  Settings,
  Share2,
  Sparkles,
  Trash2,
  Type,
  Underline,
  Undo2,
  Upload,
  Users,
} from 'lucide-react'

type NavItem = {
  label: string
  icon: LucideIcon
  active?: boolean
}

type SidebarSection = {
  title: string
  items: NavItem[]
}

const topNavItems: NavItem[] = [
  { label: 'Overview', icon: LayoutGrid, active: true },
  { label: 'Content', icon: FileText },
  { label: 'Students', icon: Users },
  { label: 'Analytics', icon: PieChart },
  { label: 'Library', icon: BookOpen },
]

const sidebarSections: SidebarSection[] = [
  {
    title: 'Workspace',
    items: [
      { label: 'Dashboard', icon: LayoutGrid, active: true },
      { label: 'Modules', icon: ClipboardList },
      { label: 'Messages', icon: MessageSquare },
      { label: 'Calendar', icon: Calendar },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Feedback', icon: MessageCircle },
      { label: 'Settings', icon: Settings },
    ],
  },
]

const miniSidebarItems: NavItem[] = [
  { label: 'Compose', icon: PenSquare, active: true },
  { label: 'Students', icon: Users },
  { label: 'Updates', icon: Bell },
  { label: 'Help', icon: Sparkles },
]

const actionBadges = ['Keep', 'Adjust', 'Regenerate', 'Delete']

const searchResults = [
  { title: 'Lesson Outline – Design Systems', meta: 'Updated 2h ago' },
  { title: 'Transcript – Session 12', meta: 'Shared with 3 viewers' },
  { title: 'Assessment Rubric – UI Cohort', meta: 'Draft' },
]

const replyActions: NavItem[] = [
  { label: 'Undo', icon: Undo2 },
  { label: 'Explain', icon: BookOpen },
  { label: 'Like', icon: CheckCircle2 },
  { label: 'Share', icon: Share2 },
]

const editorGroups: LucideIcon[][] = [
  [Type, Bold, Italic, Underline],
  [List, ListOrdered, Quote],
  [AlignLeft, AlignCenter, AlignRight],
  [Link, ImageIcon, Code],
]

const floatingToolbarIcons: NavItem[] = [
  { label: 'Undo', icon: Undo2 },
  { label: 'Upload', icon: Upload },
  { label: 'Share', icon: Share2 },
  { label: 'Delete', icon: Trash2 },
]

function IconBadge({ icon: Icon, active }: { icon: LucideIcon; active?: boolean }) {
  return (
    <button
      className={`flex size-11 items-center justify-center rounded-lg transition-colors ${
        active ? 'bg-background-controlDark text-text-inverted' : 'text-text-secondary hover:bg-background-surfaceMuted'
      }`}
    >
      <Icon size={18} strokeWidth={1.8} />
    </button>
  )
}

function ToolbarButton({
  icon: Icon,
  label,
  active,
}: {
  icon: LucideIcon
  label: string
  active?: boolean
}) {
  return (
    <button
      className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition ${
        active
          ? 'bg-background-controlDark text-text-inverted'
          : 'text-text-secondary hover:bg-background-surfaceMuted'
      }`}
    >
      <Icon size={18} strokeWidth={1.8} />
      <span className="hidden sm:inline">{label}</span>
    </button>
  )
}

function App() {
  const selectedAction = 'Adjust'

  return (
    <div className="min-h-screen bg-background-page px-4 py-8 text-base text-text-primary sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        {/* Top Navigation */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-background-surface px-6 py-4 shadow-floating">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold">Minimal Dashboard</span>
            <span className="rounded-full bg-background-control px-3 py-1 text-xs text-text-secondary">
              Design System Preview
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-background-surfaceMuted px-3 py-1 text-sm text-text-secondary">
              <Search size={16} />
              <span>Search</span>
            </div>
            <button className="rounded-full border border-border-default p-2 text-text-secondary transition hover:text-text-primary">
              <Bell size={18} strokeWidth={1.8} />
            </button>
          </div>
        </header>

        <nav className="flex flex-wrap gap-3 rounded-xl bg-background-surface px-4 py-3">
          {topNavItems.map((item) => (
            <ToolbarButton key={item.label} icon={item.icon} label={item.label} active={item.active} />
          ))}
        </nav>

        <div className="grid gap-6 lg:grid-cols-[260px,1fr]">
          {/* Sidebar column */}
          <div className="flex flex-col gap-4">
            <aside className="rounded-xl bg-background-surface p-5 shadow-floating">
              {sidebarSections.map((section) => (
                <div key={section.title} className="mb-6 last:mb-0">
                  <p className="mb-3 text-xs uppercase tracking-wide text-text-muted">{section.title}</p>
                  <div className="space-y-2">
                    {section.items.map((item) => (
                      <button
                        key={item.label}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                          item.active
                            ? 'bg-background-controlDark text-text-inverted'
                            : 'text-text-primary hover:bg-background-surfaceMuted'
                        }`}
                      >
                        <item.icon size={18} strokeWidth={1.8} />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </aside>

            <aside className="flex flex-col items-center gap-3 rounded-xl bg-background-surface py-5 shadow-floating">
              {miniSidebarItems.map((item) => (
                <IconBadge key={item.label} icon={item.icon} active={item.active} />
              ))}
            </aside>
          </div>

          {/* Main content column */}
          <main className="flex flex-col gap-6">
            <section className="rounded-xl bg-background-surface p-5 shadow-floating">
              <div className="mb-4 flex items-center justify-between text-sm text-text-secondary">
                <span>Floating toolbar</span>
                <span>Rich text controls</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <div className="flex w-full flex-wrap items-center gap-2 rounded-xl bg-background-surface px-3 py-2 shadow-floating sm:w-auto">
                  {floatingToolbarIcons.map((item) => (
                    <IconBadge key={item.label} icon={item.icon} active={item.label === 'Upload'} />
                  ))}
                </div>

                <div className="flex flex-1 flex-wrap items-center gap-3 rounded-lg bg-background-surface px-3 py-2 shadow-floating">
                  {editorGroups.map((group, idx) => (
                    <div key={`group-${idx}`} className="flex items-center gap-1">
                      {group.map((Icon, innerIdx) => (
                        <button
                          key={Icon.displayName ?? innerIdx}
                          className="flex size-9 items-center justify-center rounded-md text-text-secondary transition hover:bg-background-surfaceMuted"
                        >
                          <Icon size={16} strokeWidth={1.8} />
                        </button>
                      ))}
                      {idx < editorGroups.length - 1 && (
                        <span className="mx-2 hidden h-6 w-px bg-border-default sm:inline" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-full bg-background-surface px-3 py-2 shadow-floating">
              <div className="flex flex-wrap items-center gap-2">
                {actionBadges.map((badge) => (
                  <button
                    key={badge}
                    className={`rounded-full px-4 py-1 text-sm transition ${
                      badge === selectedAction
                        ? 'bg-background-controlDark text-text-inverted'
                        : 'text-text-secondary hover:bg-background-surfaceMuted'
                    }`}
                  >
                    {badge}
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-xl bg-background-surface p-5 shadow-floating">
              <div className="mb-3 flex items-center justify-between text-sm text-text-secondary">
                <span>Search dropdown</span>
                <span className="flex items-center gap-2 rounded-full bg-background-surfaceMuted px-3 py-1 text-xs">
                  <Search size={14} />
                  Cmd + K
                </span>
              </div>
              <div className="rounded-lg bg-background-surfaceMuted p-3">
                <div className="mb-3 flex items-center gap-2 rounded-md bg-background-surface px-3 py-2 text-sm text-text-secondary">
                  <Search size={16} />
                  Quick search files, lessons, cohorts...
                </div>
                <div className="space-y-2">
                  {searchResults.map((result) => (
                    <div
                      key={result.title}
                      className="rounded-lg px-3 py-2 transition hover:bg-background-surface"
                    >
                      <p className="text-sm font-medium">{result.title}</p>
                      <p className="text-xs text-text-secondary">{result.meta}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl bg-background-surface p-5 shadow-floating">
                <p className="mb-3 text-sm text-text-secondary">Chat input box</p>
                <div className="rounded-xl border border-border-default bg-background-surface p-4">
                  <div className="mb-3 flex items-center gap-2 text-text-secondary">
                    <Paperclip size={18} />
                    <ImageIcon size={18} />
                  </div>
                  <textarea
                    className="h-24 w-full resize-none border-0 bg-transparent text-base text-text-primary outline-none placeholder:text-text-secondary"
                    placeholder="Describe the adjustment you’d like to make to this lesson..."
                  />
                  <div className="flex items-center justify-end gap-2 text-text-secondary">
                    <Mic size={18} />
                    <Send size={18} className="text-background-page" />
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-background-surface p-5 shadow-floating">
                <p className="mb-3 text-sm text-text-secondary">Message input minimal</p>
                <div className="flex items-center gap-3 rounded-xl bg-background-surfaceMuted px-4 py-3 text-sm text-text-secondary">
                  <Paperclip size={16} />
                  <span className="flex-1">Share a quick note with the cohort...</span>
                  <Send size={16} />
                </div>
              </div>
            </section>

            <section className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl bg-background-surface p-5 shadow-floating">
                <p className="mb-3 text-sm text-text-secondary">Reply action card</p>
                <div className="rounded-lg border border-border-default p-4">
                  <p className="text-sm text-text-primary">
                    “Generated summary is almost there—can you highlight the interaction section and adjust the tone to
                    sound more confident?”
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {replyActions.map((action) => (
                      <button
                        key={action.label}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-secondary transition hover:bg-background-surfaceMuted"
                      >
                        <action.icon size={16} strokeWidth={1.8} />
                        {action.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-background-surface p-5 shadow-floating">
                <p className="mb-3 text-sm text-text-secondary">Status indicators</p>
                <div className="flex flex-wrap gap-4">
                  <span className="flex items-center gap-2 rounded-full bg-background-surfaceMuted px-3 py-1 text-xs text-text-secondary">
                    <span className="size-2 rounded-full bg-semantic-online" />
                    Online
                  </span>
                  <span className="flex items-center gap-2 rounded-full bg-background-surfaceMuted px-3 py-1 text-xs text-text-secondary">
                    <span className="size-2 rounded-full bg-semantic-warning" />
                    Needs review
                  </span>
                  <span className="flex items-center gap-2 rounded-full bg-background-surfaceMuted px-3 py-1 text-xs text-text-secondary">
                    <span className="size-2 rounded-full bg-semantic-danger" />
                    Blocked
                  </span>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
