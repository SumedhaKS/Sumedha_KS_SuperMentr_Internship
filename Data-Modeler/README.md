# Data Modeler — Blog Platform Schema

MongoDB schema design for a blogging platform using Mongoose.

## Setup

```bash
npm install
npm run dev
```

## Models

### User
Represents registered users of the platform.

| Field | Type | Notes |
|-------|------|-------|
| username | String | required, unique |
| email | String | required, unique, lowercase |
| password | String | required, min 6 chars |
| avatar | String | profile image URL |
| bio | String | max 300 chars |
| role | String | `reader`, `author`, `admin` |
| isVerified | Boolean | default false |

---

### Category
Organises blog posts into topics.

| Field | Type | Notes |
|-------|------|-------|
| name | String | required, unique |
| slug | String | required, unique, lowercase |
| description | String | optional |

---

### Post
The main blog post document.

| Field | Type | Notes |
|-------|------|-------|
| title | String | required, max 200 chars |
| slug | String | required, unique |
| content | String | required, full post body |
| excerpt | String | short summary, max 500 chars |
| coverImage | String | image URL |
| author | ObjectId | ref: User |
| category | ObjectId | ref: Category |
| tags | [String] | array of tag strings |
| status | String | `draft`, `published`, `archived` |
| views | Number | default 0 |
| likes | [ObjectId] | ref: User |
| publishedAt | Date | auto-set when published |

---

### Comment
Comments and nested replies on posts.

| Field | Type | Notes |
|-------|------|-------|
| content | String | required, max 1000 chars |
| author | ObjectId | ref: User |
| post | ObjectId | ref: Post |
| parentComment | ObjectId | ref: Comment (null = top-level) |
| likes | [ObjectId] | ref: User |
| isEdited | Boolean | default false |

## Relationships

```
User ──< Post (author)
User ──< Comment (author)
Category ──< Post
Post ──< Comment
Comment ──< Comment (parentComment, for replies)
```
