# Study Mate

A study companion application to help you manage and organize your study sessions effectively.

## Team Members

- Mario Brino (@mariohbrino)
- Joseph Budu Larbi (@budujoseph)
- Armando Martin Fernandez Jara (@Charmando000)
- Israel Essien (@israelessien48-art)
- Saleh Ntege (@salehish)

## Prerequisites

- Node.js (version 20.9 or later)
- npm

## Set up

```bash
npm install
```

Copy the example environment file:

```bash
cp .env.example .env
```

Update `.env` for your setup:

- **Local database:** If using a local database, set the database connection URL to your locally running database.
- **Docker database:** If using a Docker database, start the database as described in [Docker](#docker) and use the connection settings from `.env.example`, adjusting them to match your Docker configuration if needed.
- **Clerk:** Create an application in the [Clerk dashboard](https://dashboard.clerk.com/). Copy its test publishable key and secret key into the corresponding Clerk variables in `.env`, using the variable names in `.env.example`.

Keep `.env` and your Clerk secret key private; do not commit them.

## Development

To start the development server, run:

```bash
npm run dev
```

Code style, formatting, and type checking:

```bash
npm run lint
npm run format
npm run typecheck
```

## Docker

Before proceeding, ensure that Docker is installed and running on your system. Install
docker on your system, see the [official docs](https://www.docker.com/products/docker-desktop/),
and then set up the local database using docker compose:

```bash
docker compose up -d
```

To stop and remove the local database container, run:

```bash
docker compose down
```

> [!NOTE]
> To remove the volume use tag `-v` with the `docker compose down` command.
> This will remove the associated volumes along with the container, ensuring a clean
> state for the database.

## Migrate

To apply database migrations using the local database container, run:

```bash
npm run db:migrate
```

## API Endpoints and Actions

The API endpoints provide get entities, find by id, create, and edit operations for courses, assignments, and study sessions. The actions section below describes the corresponding functions for each operation.

### Authentication

- **Sign up:** `/sign-up`
- **Sign in:** `/sign-in`

### Courses Endpoints

- **Get all courses:** `/courses`
- **Get a specific course:** `/courses/:id`
- **Create a new course:** `/courses/new`
- **Edit a course:** `/courses/:id/edit`

### Assignment Endpoints

- **Get all assignments:** `/assignments`
- **Get a specific assignment:** `/assignments/:id`
- **Create a new assignment:** `/assignments/new`
- **Edit an assignment:** `/assignments/:id/edit`

### Study Sessions Endpoints

- **Get all study sessions:** `/study-sessions`
- **Get a specific study session:** `/study-sessions/:id`
- **Create a new study session:** `/study-sessions/new`

### Course Actions

- **Store a course:** `storeCourse`
- **Update a course:** `updateCourse`
- **Remove a course:** `removeCourse`

### Study Session Actions

- **Store a study session:** `storeStudySession`
- **Update a study session:** `updateStudySession`
- **Remove a study session:** `removeStudySession`

### Assignment Actions

- **Store an assignment:** `storeAssignment`
- **Update an assignment:** `updateAssignment`
- **Remove an assignment:** `removeAssignment`

## Opportunities

The application misses some features and improvements that could enhance the user expericene, such as:

- Adding notifications for upcoming assignments and study sessions.
- Implementing a calendar view for better visualization of study sessions.
- Providing analytics and progress tracking for courses and assignments.
