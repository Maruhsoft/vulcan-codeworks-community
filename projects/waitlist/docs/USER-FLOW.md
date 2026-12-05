# User Flow

**Author:** Vulcan CodeWorks

## Visitor journey

```mermaid
flowchart TD
  A[Open waitlist page] --> B[Read invitation]
  B --> C[Enter name and email]
  C --> D[Submit]
  D --> E{Input valid?}
  E -- No --> F[Show validation feedback]
  F --> C
  E -- Yes --> G[Send API request]
  G --> H{Email already exists?}
  H -- Yes --> I[Show already joined message]
  H -- No --> J[Save entry]
  J --> K[Show confirmation]
```

## Interface states

- Idle: form is ready.
- Loading: request is in progress and the submit button is disabled.
- Success: the visitor receives confirmation.
- Error: a clear message is displayed and the visitor can retry.

## Data collected

The current version collects only a name and email. A real deployment should explain why the information is collected, how it will be used, applicable consent/lawful basis, retention, and how deletion requests are handled. Do not collect data without a defined purpose.
