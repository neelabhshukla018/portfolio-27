# Architecture Diagrams

> Generated from actual source files in `src/`.

## 1. High-Level Application Architecture

```mermaid
flowchart TB
    Browser["Browser Client"]
    CF["Cloudflare Workers (OpenNext)"]

    subgraph NextApp["Next.js 16 App Router"]
        Layout["layout.tsx\n(Fonts, Metadata, JSON-LD, Theme Script)"]
        Page["page.tsx\n(HomePage Server Component)"]
        CertFS["lib/certificates.ts\n(fs scan public/certificates)"]
        StaticData["lib/data.ts & lib/techStack.ts"]
        ContactAPI["POST /api/contact\n(Rate Limit, Zod, Honeypot)"]
        GitHubAPI["GET /api/stats/github\n(force-dynamic)"]
        LeetCodeAPI["GET /api/stats/leetcode & /api/leetcode"]
    end

    subgraph External["External Services"]
        Resend["Resend Email API"]
        GitHubGQL["GitHub GraphQL / REST API\n+ Contributions Proxy"]
        LeetCodeGQL["LeetCode GraphQL\n+ Public Mirror"]
        IconCDN["Devicon & Simple Icons CDNs"]
        GFonts["Google Fonts (next/font/google)"]
    end

    Browser --> CF --> Layout --> Page
    Page --> CertFS
    Page --> StaticData
    Browser -.->|"fetch on mount"| GitHubAPI --> GitHubGQL
    Browser -.->|"form POST"| ContactAPI --> Resend
    LeetCodeAPI --> LeetCodeGQL
    Browser -.->|"SVG icons"| IconCDN
    Layout -.->|"self-hosted"| GFonts
```

## 2. Active Page Section & Component Flow

```mermaid
flowchart LR
    Dock["Dock\n(Left Vertical / Mobile Bottom Pill)"]
    Hero["#home Hero\n(PenAnimator + Phone Showcase)"]
    About["#about About\n(Editorial Lead + LanyardCard)"]
    Edu["#education EducationTimeline\n(Horizontal / Vertical Track)"]
    Exp["#experience Experience\n(3-Item Editorial List)"]
    Skills["#skills Skills\n(7 Infinite LTR Marquee Rows)"]
    Projects["#projects Projects\n(4 Sticky Stacked Cards)"]
    Certs["#achievements CertificatesGallery\n(Museum Triptych Frames)"]
    Stats["#stats StatsSection\n(Live GitHub Metrics + Heatmap)"]
    Contact["#contact ContactForm\n(Form + Closing Greeting)"]

    Dock --> Hero
    Hero --> About --> Edu --> Exp --> Skills --> Projects --> Certs --> Stats --> Contact
```

## 3. Contact Form Request Lifecycle

```mermaid
sequenceDiagram
    participant U as User
    participant CF as ContactForm (Client)
    participant API as POST /api/contact
    participant R as Resend API

    U->>CF: Fill name, email, subject, message
    CF->>CF: Validate with Zod (contactFormSchema)
    CF->>API: POST JSON payload
    API->>API: Check IP rate limit (5 / 10 min)
    API->>API: Enforce 16KB body limit
    API->>API: Re-validate with Zod schema
    API->>API: Check honeypot field (website)
    alt Honeypot filled
        API-->>CF: 200 OK (silent drop)
    else Valid submission
        API->>R: resend.emails.send(HTML + text)
        R-->>API: Message ID / error
        API-->>CF: 200 OK / 502 / 503
        CF-->>U: Animated status banner (auto-dismiss 2.8s)
    end
```
