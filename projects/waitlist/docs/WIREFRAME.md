# Waitlist Application Wireframe

**Author:** Vulcan CodeWorks

This is a structural wireframe for the existing learning application. It describes the visitor experience that the starter app implements today; it does not imply that admin dashboards, waitlist rankings, or email notifications already exist.

## Desktop layout

The diagram uses Mermaid flowchart shapes and grouped regions to represent the page layout.

```mermaid
flowchart TB
  subgraph PAGE["WAITLIST LANDING PAGE · DESKTOP"]
    direction TB
    subgraph HEADER["Site header"]
      direction LR
      BRAND["VULCAN CODEWORKS"]
      COMMUNITY["Community link ↗"]
    end

    subgraph MAIN["Main content"]
      direction TB
      EYEBROW["BUILD · LEARN · GROW"]
      HERO["Build good things together."]
      INTRO["Join the Vulcan CodeWorks community waitlist.\nLeave your details and we'll keep you informed."]
      subgraph FORM["Waitlist registration card"]
        direction TB
        NAME_LABEL["Full name"]
        NAME_INPUT(["Your full name"])
        EMAIL_LABEL["Email address"]
        EMAIL_INPUT(["you@example.com"])
        SUBMIT(["JOIN THE WAITLIST"])
        FEEDBACK["Inline validation / submission feedback"]
      end
      PRIVACY["Your details are used to manage your waitlist registration."]
    end

    FOOTER["© Vulcan CodeWorks"]
    BRAND --> COMMUNITY
    HEADER --> EYEBROW
    EYEBROW --> HERO --> INTRO --> FORM
    NAME_LABEL --> NAME_INPUT --> EMAIL_LABEL --> EMAIL_INPUT --> SUBMIT --> FEEDBACK
    FORM --> PRIVACY --> FOOTER
  end

  classDef brand fill:#eee7fb,stroke:#5b2ca0,color:#28183b,stroke-width:2px
  classDef heading fill:#f3effa,stroke:#7b4bc4,color:#28183b,stroke-width:2px
  classDef field fill:#ffffff,stroke:#9b83c5,color:#28183b
  classDef action fill:#5b2ca0,stroke:#452078,color:#ffffff,stroke-width:2px
  classDef muted fill:#faf8fd,stroke:#cfc3e3,color:#514366
  class BRAND,COMMUNITY brand
  class HERO,EYEBROW heading
  class NAME_INPUT,EMAIL_INPUT field
  class SUBMIT action
  class INTRO,FEEDBACK,PRIVACY,FOOTER muted
```

## Mobile layout

At narrow widths, the header stays compact and the content becomes one vertical column. The form uses the available width with consistent side padding.

```mermaid
flowchart TB
  subgraph MOBILE["WAITLIST LANDING PAGE · MOBILE"]
    direction TB
    M_HEADER["VULCAN CODEWORKS  ☰"]
    M_HERO["Build good things together."]
    M_INTRO["Join the community waitlist."]
    subgraph M_FORM["Registration form · full width"]
      direction TB
      M_NAME["Full name"]
      M_EMAIL["Email address"]
      M_SUBMIT["JOIN THE WAITLIST"]
      M_FEEDBACK["Validation / status feedback"]
    end
    M_PRIVACY["Privacy reassurance"]
    M_FOOTER["© Vulcan CodeWorks"]
    M_HEADER --> M_HERO --> M_INTRO --> M_FORM
    M_NAME --> M_EMAIL --> M_SUBMIT --> M_FEEDBACK
    M_FORM --> M_PRIVACY --> M_FOOTER
  end

  classDef panel fill:#f3effa,stroke:#7b4bc4,color:#28183b
  classDef field fill:#ffffff,stroke:#9b83c5,color:#28183b
  classDef action fill:#5b2ca0,stroke:#452078,color:#ffffff
  class M_HEADER,M_HERO,M_INTRO,M_PRIVACY,M_FOOTER panel
  class M_NAME,M_EMAIL,M_FEEDBACK field
  class M_SUBMIT action
```

## Registration interaction

```mermaid
flowchart TD
  VISIT(["Visitor opens waitlist page"]) --> FORM["Enters name and email"]
  FORM --> SUBMIT["Submits registration"]
  SUBMIT --> VALID{"Request valid?"}
  VALID -- "No" --> ERR["Show validation feedback"]
  ERR --> FORM
  VALID -- "Yes" --> DUP{"Email already registered?"}
  DUP -- "Yes" --> EXISTING["Show duplicate-registration response"]
  DUP -- "No" --> SAVE[("Save registration in SQLite")]
  SAVE --> SUCCESS["Show success confirmation"]
  EXISTING --> END(["Visitor sees outcome"])
  SUCCESS --> END

  classDef decision fill:#fff4dc,stroke:#d49a27,color:#513b12
  classDef process fill:#f3effa,stroke:#7b4bc4,color:#28183b
  classDef success fill:#e4f6ec,stroke:#29965a,color:#174c30
  class VALID,DUP decision
  class FORM,SUBMIT,ERR,EXISTING process
  class SAVE success
```

## Layout and accessibility notes

- Keep the content in a readable, centered column with clear spacing.
- Use visible labels; placeholders are examples, not labels.
- Make keyboard focus clearly visible.
- Disable repeat submission while a request is in progress.
- Announce success and error feedback with an accessible live region.
- Keep controls comfortably tappable and prevent horizontal scrolling at a 320px viewport width.
- On mobile, stack all content and make inputs and the primary action full width.

## Scope

The current starter application implements the landing/registration experience and its validation, duplicate-email response, persistence, and submission feedback. Admin management, queue position, analytics, and email notifications are future learning extensions—not screens or capabilities in the current baseline.
