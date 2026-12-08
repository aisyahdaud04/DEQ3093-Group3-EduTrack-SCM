# ERD (EDU-DES-002)

```mermaid
erDiagram
  users ||--o{ portfolio_items : owns
  portfolio_items ||--o{ assessments : receives
  users ||--o{ assessments : "marks (lecturer)"
  users { int id PK
          text name
          text email UK
          text password_hash
          text role }
  portfolio_items { int id PK
          int user_id FK
          text title
          text description
          text category
          text created_at }
  assessments { int id PK
          int item_id FK
          int lecturer_id FK
          int mark
          text comment
          text created_at }
```
