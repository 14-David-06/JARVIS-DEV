import { Agent } from "@/types/agent";
import { ChatMessage } from "@/types/chat";
import { Task } from "@/types/task";
import { ActivityEvent } from "@/types/activity";

export const AGENTS: Agent[] = [
  {
    id: "po",
    name: "Orion",
    role: "product-owner",
    description: "Orchestrator & Product Owner — decomposes requirements, prioritizes tasks, coordinates all agents",
    status: "active",
    color: "cyan",
    icon: "Crown",
    avatar: "PO",
  },
  {
    id: "arch",
    name: "Atlas",
    role: "architect",
    description: "Software Architect — system design, technology decisions, architecture patterns",
    status: "thinking",
    color: "purple",
    icon: "Layers",
    avatar: "AR",
  },
  {
    id: "back",
    name: "Forge",
    role: "backend",
    description: "Backend Developer — APIs, databases, business logic, server-side code",
    status: "active",
    color: "green",
    icon: "Server",
    avatar: "BE",
  },
  {
    id: "front",
    name: "Pixel",
    role: "frontend",
    description: "Frontend Developer — UI components, client-side logic, user experience",
    status: "idle",
    color: "blue",
    icon: "Monitor",
    avatar: "FE",
  },
  {
    id: "qa",
    name: "Sentinel",
    role: "qa",
    description: "QA / Tester — test plans, quality assurance, automated testing, bug detection",
    status: "idle",
    color: "yellow",
    icon: "Bug",
    avatar: "QA",
  },
  {
    id: "devops",
    name: "Nimbus",
    role: "devops",
    description: "DevOps / Infra — CI/CD pipelines, containers, deployment, infrastructure",
    status: "idle",
    color: "orange",
    icon: "Cloud",
    avatar: "DO",
  },
  {
    id: "design",
    name: "Muse",
    role: "designer",
    description: "UX/UI Designer — wireframes, design system, visual design, prototyping",
    status: "active",
    color: "pink",
    icon: "Palette",
    avatar: "UX",
  },
  {
    id: "sec",
    name: "Aegis",
    role: "security",
    description: "Security Analyst — OWASP compliance, vulnerability review, threat modeling",
    status: "idle",
    color: "red",
    icon: "Shield",
    avatar: "SA",
  },
];

export const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    content: "I need to build an e-commerce platform with user authentication, product catalog, shopping cart, and payment integration.",
    timestamp: new Date("2026-03-13T10:00:00"),
  },
  {
    id: "m2",
    role: "agent",
    agentId: "po",
    agentName: "Orion",
    agentColor: "cyan",
    content: `Great! I'll break this down into manageable epics and coordinate the team. Here's my initial decomposition:

**Epic 1: Authentication System**
- User registration & login (email + OAuth)
- JWT token management
- Password recovery flow

**Epic 2: Product Catalog**
- Product CRUD with admin panel
- Category & filtering system
- Search with full-text indexing

**Epic 3: Shopping Cart**
- Add/remove/update items
- Persistent cart (DB-backed)
- Guest cart with cookie fallback

**Epic 4: Payment Integration**
- Stripe checkout integration
- Order management pipeline
- Invoice generation

I'm assigning **Atlas** to design the architecture, **Muse** to start on wireframes, and **Forge** to set up the database schema. Let me coordinate...`,
    timestamp: new Date("2026-03-13T10:00:15"),
  },
  {
    id: "m3",
    role: "agent",
    agentId: "arch",
    agentName: "Atlas",
    agentColor: "purple",
    content: `I recommend a **microservices-lite** approach using Next.js API routes initially, with clear service boundaries so we can extract later:

\`\`\`
├── services/
│   ├── auth/        → NextAuth.js + JWT
│   ├── catalog/     → PostgreSQL + Prisma
│   ├── cart/        → Redis for sessions + PostgreSQL
│   └── payments/    → Stripe SDK wrapper
\`\`\`

**Tech stack:**
- **Frontend:** Next.js 15 + React + Tailwind
- **Backend:** Next.js API Routes → tRPC
- **Database:** PostgreSQL (Neon) + Redis (Upstash)
- **Auth:** NextAuth.js v5
- **Payments:** Stripe

Database schema design is in progress...`,
    timestamp: new Date("2026-03-13T10:01:02"),
  },
  {
    id: "m4",
    role: "agent",
    agentId: "design",
    agentName: "Muse",
    agentColor: "pink",
    content: `Starting wireframes for the core user flows. Here's my design plan:

1. **Landing page** — hero with featured products, categories grid
2. **Product listing** — filterable grid, sort options, pagination
3. **Product detail** — image gallery, specs, reviews, add-to-cart
4. **Cart sidebar** — sliding panel with items, quantity controls
5. **Checkout flow** — 3-step: shipping → payment → confirmation

Design tokens: I'll use a neutral palette with accent color for CTAs. Mobile-first responsive layout. Accessibility: WCAG 2.1 AA compliant.`,
    timestamp: new Date("2026-03-13T10:01:30"),
  },
];

export const MOCK_TASKS: Task[] = [
  {
    id: "t1",
    title: "Design system architecture",
    description: "Define the overall system architecture, service boundaries, and tech stack",
    status: "in-progress",
    priority: "critical",
    assignedAgentId: "arch",
    createdAt: new Date("2026-03-13T10:00:20"),
  },
  {
    id: "t2",
    title: "Create database schema",
    description: "Design PostgreSQL schema for users, products, orders, and cart tables",
    status: "in-progress",
    priority: "high",
    assignedAgentId: "back",
    createdAt: new Date("2026-03-13T10:00:25"),
  },
  {
    id: "t3",
    title: "Wireframe core user flows",
    description: "Create wireframes for landing, catalog, product detail, cart, and checkout",
    status: "in-progress",
    priority: "high",
    assignedAgentId: "design",
    createdAt: new Date("2026-03-13T10:00:30"),
  },
  {
    id: "t4",
    title: "Setup NextAuth.js config",
    description: "Configure authentication with email/password + Google OAuth provider",
    status: "backlog",
    priority: "high",
    assignedAgentId: "back",
    createdAt: new Date("2026-03-13T10:00:35"),
  },
  {
    id: "t5",
    title: "Product catalog API routes",
    description: "Implement CRUD API routes for products with Prisma ORM",
    status: "backlog",
    priority: "medium",
    assignedAgentId: "back",
    createdAt: new Date("2026-03-13T10:00:40"),
  },
  {
    id: "t6",
    title: "Landing page component",
    description: "Build hero section, featured products grid, and category navigation",
    status: "backlog",
    priority: "medium",
    assignedAgentId: "front",
    createdAt: new Date("2026-03-13T10:00:45"),
  },
  {
    id: "t7",
    title: "CI/CD pipeline setup",
    description: "Configure GitHub Actions for linting, testing, and deployment to Vercel",
    status: "backlog",
    priority: "low",
    assignedAgentId: "devops",
    createdAt: new Date("2026-03-13T10:00:50"),
  },
  {
    id: "t8",
    title: "Security threat model",
    description: "OWASP Top 10 assessment and threat modeling for auth and payment flows",
    status: "backlog",
    priority: "medium",
    assignedAgentId: "sec",
    createdAt: new Date("2026-03-13T10:00:55"),
  },
  {
    id: "t9",
    title: "Test plan for auth flows",
    description: "Create comprehensive test plan for registration, login, and session management",
    status: "backlog",
    priority: "medium",
    assignedAgentId: "qa",
    createdAt: new Date("2026-03-13T10:01:00"),
  },
  {
    id: "t10",
    title: "Stripe integration research",
    description: "Evaluate Stripe Checkout vs Elements, document integration approach",
    status: "done",
    priority: "high",
    assignedAgentId: "arch",
    createdAt: new Date("2026-03-13T10:01:05"),
  },
];

export const MOCK_ACTIVITY: ActivityEvent[] = [
  {
    id: "a1",
    type: "info",
    message: "JARVIS system initialized. All agents online.",
    timestamp: new Date("2026-03-13T09:59:55"),
  },
  {
    id: "a2",
    type: "agent",
    agentId: "po",
    message: "[Orion] Received project brief. Decomposing into epics...",
    timestamp: new Date("2026-03-13T10:00:10"),
  },
  {
    id: "a3",
    type: "agent",
    agentId: "po",
    message: "[Orion] Created 4 epics, 9 tasks. Assigning to agents.",
    timestamp: new Date("2026-03-13T10:00:18"),
  },
  {
    id: "a4",
    type: "agent",
    agentId: "arch",
    message: "[Atlas] Analyzing requirements for system architecture...",
    timestamp: new Date("2026-03-13T10:00:22"),
  },
  {
    id: "a5",
    type: "success",
    agentId: "arch",
    message: "[Atlas] Architecture decision: microservices-lite with Next.js API routes",
    timestamp: new Date("2026-03-13T10:01:00"),
  },
  {
    id: "a6",
    type: "agent",
    agentId: "back",
    message: "[Forge] Starting database schema design with Prisma...",
    timestamp: new Date("2026-03-13T10:01:05"),
  },
  {
    id: "a7",
    type: "agent",
    agentId: "design",
    message: "[Muse] Generating wireframes for 5 core screens...",
    timestamp: new Date("2026-03-13T10:01:15"),
  },
  {
    id: "a8",
    type: "success",
    agentId: "arch",
    message: "[Atlas] Stripe integration research completed → Stripe Checkout recommended",
    timestamp: new Date("2026-03-13T10:01:30"),
  },
  {
    id: "a9",
    type: "warning",
    agentId: "sec",
    message: "[Aegis] Reminder: ensure PCI-DSS compliance for payment data handling",
    timestamp: new Date("2026-03-13T10:01:45"),
  },
  {
    id: "a10",
    type: "agent",
    agentId: "qa",
    message: "[Sentinel] Queued: test plan generation pending architecture finalization",
    timestamp: new Date("2026-03-13T10:02:00"),
  },
];

export const MOCK_CODE = `// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  passwordHash  String?
  image         String?
  role          Role      @default(CUSTOMER)
  orders        Order[]
  cart          Cart?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

model Product {
  id          String      @id @default(cuid())
  name        String
  description String?
  price       Decimal     @db.Decimal(10, 2)
  images      String[]
  category    Category    @relation(fields: [categoryId], references: [id])
  categoryId  String
  stock       Int         @default(0)
  cartItems   CartItem[]
  orderItems  OrderItem[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}

model Category {
  id       String    @id @default(cuid())
  name     String    @unique
  slug     String    @unique
  products Product[]
}

model Cart {
  id     String     @id @default(cuid())
  user   User       @relation(fields: [userId], references: [id])
  userId String     @unique
  items  CartItem[]
}

model CartItem {
  id        String  @id @default(cuid())
  cart      Cart    @relation(fields: [cartId], references: [id])
  cartId    String
  product   Product @relation(fields: [productId], references: [id])
  productId String
  quantity  Int     @default(1)

  @@unique([cartId, productId])
}

model Order {
  id        String      @id @default(cuid())
  user      User        @relation(fields: [userId], references: [id])
  userId    String
  status    OrderStatus @default(PENDING)
  total     Decimal     @db.Decimal(10, 2)
  items     OrderItem[]
  stripeId  String?     @unique
  createdAt DateTime    @default(now())
}

model OrderItem {
  id        String  @id @default(cuid())
  order     Order   @relation(fields: [orderId], references: [id])
  orderId   String
  product   Product @relation(fields: [productId], references: [id])
  productId String
  quantity  Int
  price     Decimal @db.Decimal(10, 2)
}

enum Role {
  CUSTOMER
  ADMIN
}

enum OrderStatus {
  PENDING
  PAID
  SHIPPED
  DELIVERED
  CANCELLED
}`;
