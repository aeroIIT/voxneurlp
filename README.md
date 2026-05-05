This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Deploy on Netlify

You can also deploy this Next.js app to [Netlify](https://www.netlify.com/), which provides first-class support for Next.js via the [`@netlify/plugin-nextjs`](https://github.com/netlify/next-runtime) build plugin.

### Option 1: Deploy via Netlify UI

1. Push your project to a Git provider (GitHub, GitLab, or Bitbucket).
2. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
3. Select your repository. Netlify auto-detects Next.js and applies the correct build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
4. Add any required environment variables under **Site settings → Environment variables**.
5. Click **Deploy site**.

### Option 2: Deploy via Netlify CLI

```bash
# Install the Netlify CLI globally
npm install -g netlify-cli

# Authenticate with Netlify
netlify login

# Link this project to a Netlify site (or create a new one)
netlify init

# Deploy a preview build
netlify deploy

# Deploy to production
netlify deploy --prod
```

The `.netlify` folder is git-ignored and stores your local site link. See the [Netlify Next.js docs](https://docs.netlify.com/frameworks/next-js/overview/) for advanced configuration.


[![Netlify Status](https://api.netlify.com/api/v1/badges/7a08a635-fa39-42cb-9187-1366cd54060b/deploy-status)](https://app.netlify.com/projects/voxneur/deploys)