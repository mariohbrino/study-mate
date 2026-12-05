# Study Mate

Study Mate is a study companion application designed to help students organize their courses, assignments, deadlines, and study sessions. It helps students manage their academic responsibilities and plan their study activities in one place.

**Live Application:** https://study-mate-alpha-bay.vercel.app/

**Project Repository:** https://github.com/mariohbrino/study-mate

## Team Members

- Mario Brino (@mariohbrino)
- Joseph Budu Larbi (@budujoseph)
- Armando Martin Fernandez Jara (@Charmando000)
- Israel Essien (@israelessien48-art)
- Saleh Ntege (@salehish)

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- PostgreSQL
- Drizzle ORM
- Clerk Authentication

## Prerequisites

Before setting up the project, make sure you have:

- Node.js (version 20.9 or later)
- npm
- Docker Desktop
- Git

## Setup

Clone the repository:

```bash
git clone https://github.com/mariohbrino/study-mate.git
cd study-mate
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Update `.env` for your setup:

- **Local database:** Set the database connection URL to your locally running database.
- **Docker database:** Start the database as described in [Database Setup with Docker](#database-setup-with-docker) and use the connection settings from `.env.example`, adjusting them to match your Docker configuration if needed.
- **Clerk:** Create an application in the [Clerk dashboard](https://dashboard.clerk.com/). Copy its test publishable key and secret key into the corresponding Clerk variables in `.env`, using the variable names in `.env.example`.

Keep `.env` and your Clerk secret key private. Do not commit them to the repository.

## Development

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Code Quality

Run the following commands to check and format the code:

```bash
npm run lint
npm run format
npm run typecheck
```

## Database Setup with Docker

Make sure Docker Desktop is installed and running.

Start the local database:

```bash
docker compose up -d
```

To stop and remove the local database container:

```bash
docker compose down
```

To remove the associated database volume as well:

```bash
docker compose down -v
```

**Note:** Removing the volume also deletes the local database data.

## Database Migrations

After starting and configuring the local database, apply the migrations:

```bash
npm run db:migrate
```

## Deployment

Study Mate is deployed using Vercel.

**Live URL:** https://study-mate-alpha-bay.vercel.app/

To deploy your own copy:

1. Push the project to a GitHub repository.
2. Import the repository into Vercel.
3. Configure the required environment variables in the Vercel project settings, including database and Clerk authentication settings.
4. Make sure the production database is accessible to the deployment.
5. Deploy the application using Vercel.
6. Check the deployment and confirm that the application loads correctly.

For more information, see the [Next.js deployment documentation](https://nextjs.org/docs/app/getting-started/deploying).

**Authentication note:** The current team deployment uses Clerk Development Mode.

## API Documentation

The application provides API routes for managing courses, assignments, and study sessions.

| API Route | Description |
|---|---|
| `/api/courses` | Retrieves and creates courses. |
| `/api/courses/[id]` | Retrieves, updates, and deletes an individual course. |
| `/api/assignments` | Retrieves and creates assignments. |
| `/api/assignments/[id]` | Retrieves, updates, and deletes an individual assignment. |
| `/api/study-sessions` | Retrieves and creates study sessions. |
| `/api/study-sessions/[id]` | Retrieves, updates, and deletes an individual study session. |

These routes use authentication and database models to manage student records. Available operations depend on the HTTP method and the specific route.

## Main Features

- Student authentication and protected pages.
- Course management.
- Assignment management and status tracking.
- Study session scheduling and management.
- Search and filtering of study information.
- Responsive user interface.

## Known Limitations and Future Improvements

Possible improvements for future development include:

- Adding notifications and reminders for upcoming assignment deadlines.
- Adding a calendar view for assignments and study sessions.
- Introducing analytics to help students monitor their study progress.
- Improving application loading performance.
- Expanding the dashboard with additional study statistics.