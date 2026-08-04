# Glicksberg Lab

This is a monorepo containing a Next.js web application and a Strapi CMS, configured with Turbo and pnpm workspaces.

## 🏗️ Architecture

The monorepo consists of two main applications:

- **`apps/web`** - Next.js 15 frontend application with TypeScript and Tailwind CSS
- **`apps/cms`** - Strapi v5 headless CMS with PostgreSQL database

## 🛠️ Technology Stack

- **Package Manager**: pnpm 9.12.1
- **Build System**: Turbo 2.5.4
- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **CMS**: Strapi v5, PostgreSQL
- **Development**: Docker Compose for database

## 📁 Project Structure

```
glicksberg/
├── apps/
│   ├── web/          # Next.js frontend application
│   └── cms/          # Strapi CMS application
├── package.json       # Root package.json with workspace scripts
├── turbo.json         # Turbo build configuration
└── pnpm-workspace.yaml # pnpm workspace configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm 9.12.1+
- Docker and Docker Compose

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/BenGlicksberg/GlicksbergLabWebsite.git
   cd GlicksbergLabWebsite
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   Create `.env` files in both `apps/web` and `apps/cms` directories with the required environment variables.

### Development

#### Start all applications

```bash
pnpm dev
```

#### Start specific applications

```bash
# Frontend only
pnpm web:dev

# CMS only
pnpm cms:dev
```

#### Build applications

```bash
# Build all
pnpm build

# Build specific app
pnpm web:build
pnpm cms:build
```

When running the development servers, you can access each application at:

- **web**: [http://localhost:3000](http://localhost:3000)
- **cms**: [http://localhost:1337](http://localhost:1337)

## Pull data from remote database

This will pull data and assets from the remote instance to your local instance. You must be sure the database schema is synced between both instances.

It will prompt for the transfer token, which you need to retrieve from `apps/cms/.env` (`STRAPI_TRANSFER_TOKEN`).

> [!CAUTION]
> This will override all your local content data.

```bash
cd apps/cms
npm run strapi transfer -- --from https://jubilant-rhythm-b3c4030ce3.strapiapp.com/admin
```

## 📚 Additional Resources

- [Turbo Documentation](https://turbo.build/repo/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Strapi Documentation](https://docs.strapi.io/)
- [pnpm Workspaces](https://pnpm.io/workspaces)
