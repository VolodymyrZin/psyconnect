# PsyConnect

**PsyConnect** is a web application that helps users find psychologists, explore
their profiles, save specialists to favorites, and book sessions online.

The project provides a convenient way to discover psychologists by
specialization, therapeutic approach, and session price.

## Live Demo

**[Visit PsyConnect](https://psyconnect-ochre.vercel.app/)**

## Features

- **Psychologist Catalog** — browse psychologist profiles with information about
  their experience, specializations, therapeutic approaches, languages, ratings,
  and reviews.
- **Filtering** — find psychologists by specialization, therapeutic approach,
  and maximum hourly price.
- **Pagination** — load more psychologists without reloading the page.
- **Authentication** — register, log in, and log out.
- **Session Management** — maintain an authenticated session using HTTP-only
  cookies.
- **Favorites** — add and remove psychologists from your favorites and access
  your saved list.
- **Booking** — submit a session booking request through a modal form.
- **Form Validation** — validate form fields with clear feedback.
- **Loading States** — display loading indicators and skeleton placeholders
  while data is loading.
- **Error Handling** — provide feedback through toast notifications and
  dedicated error and not-found pages.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Library:** React 19
- **Language:** TypeScript
- **Styling:** CSS Modules
- **State Management:** Zustand
- **Server State & Data Fetching:** TanStack Query
- **HTTP Client:** Axios
- **Forms & Validation:** Formik, Yup
- **Date Picker:** React DatePicker
- **Notifications:** React Hot Toast
- **Icons:** Tabler Icons
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/VolodymyrZin/psyconnect.git
   ```

2. Navigate to the project directory:

   ```bash
   cd psyconnect
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env.local` file in the project root and add:

   ```env
   NEXT_PUBLIC_API_URL=https://psy-connect.b.goit.study/api
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command         | Description                           |
| --------------- | ------------------------------------- |
| `npm run dev`   | Starts the development server         |
| `npm run build` | Creates an optimized production build |
| `npm start`     | Starts the production server          |
| `npm run lint`  | Runs ESLint to check the code         |

## Deployment

The application is deployed on **Vercel**.

To deploy your own instance:

1. Import the GitHub repository into Vercel.
2. Open **Project Settings → Environment Variables**.
3. Add the following variable:

   | Variable              | Value                                  |
   | --------------------- | -------------------------------------- |
   | `NEXT_PUBLIC_API_URL` | `https://psy-connect.b.goit.study/api` |

4. Select the required deployment environment.
5. Deploy the project.

For subsequent updates, push changes to the connected GitHub branch to trigger a
new deployment.

## API Documentation

The application uses the PsyConnect REST API.

- **[Swagger API Documentation](https://psy-connect.b.goit.study/api-docs)**

## Design

The project interface is based on the provided Figma design:

- **[PsyConnect — Figma Design](https://www.figma.com/design/RYmB7bJkCgFP2gTskhQMSg/PsyConnect?node-id=12-2421&t=ojno95zlUnpKDopu-0)**

---

Developed as a frontend project using Next.js, React, and TypeScript.
