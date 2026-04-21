# Tax Filing Management Portal - Setup Guide

## 📋 Terminal Commands

### Initial Setup
```bash
# 1. Install Node.js (Windows)
winget install OpenJS.NodeJS

# 2. Create project folder
mkdir tax-portal
cd tax-portal

# 3. Initialize Next.js 14+ with TypeScript, Tailwind, ESLint, and App Router
npx create-next-app@latest . --ts --tailwind --eslint --app --import-alias "@/*" --use-npm

# 4. Install Prisma ORM
npm install -D prisma @prisma/client

# 5. Initialize Prisma
npx prisma init

# 6. Create database migration
npx prisma migrate dev --name init
```

### Development Commands
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Open Prisma Studio (database GUI)
npx prisma studio

# Create a new database migration
npx prisma migrate dev --name <migration_name>

# Generate Prisma Client
npx prisma generate
```

## 📁 Project Folder Structure

```
tax-portal/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── api/                     # API routes
│   │   └── route.ts             # API endpoints
│   ├── dashboard/               # Dashboard pages
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   └── globals.css              # Global styles
│
├── components/                   # Reusable React components
│   ├── Header.tsx               # Navigation header
│   ├── Footer.tsx               # Footer component
│   ├── TaxForm.tsx              # Tax form component
│   ├── DocumentUpload.tsx        # File upload component
│   └── ui/                      # UI components (buttons, modals, etc.)
│       ├── Button.tsx
│       ├── Modal.tsx
│       └── Card.tsx
│
├── lib/                         # Utility functions & helpers
│   ├── db.ts                    # Prisma client instance
│   ├── auth.ts                  # Authentication utilities
│   └── validators.ts            # Data validation functions
│
├── utils/                       # General utilities
│   ├── formatters.ts            # Format currency, dates, etc.
│   ├── constants.ts             # App constants
│   └── api-helpers.ts           # API utility functions
│
├── prisma/                      # Prisma ORM
│   ├── schema.prisma            # Database schema
│   ├── migrations/              # Database migrations
│   │   └── [migration_name]/
│   │       └── migration.sql
│   └── seed.ts                  # Database seeding script
│
├── public/                      # Static files
│   ├── favicon.ico
│   └── images/
│
├── .env                         # Environment variables
├── .env.example                 # Example env variables
├── .gitignore                   # Git ignore rules
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── eslint.config.mjs            # ESLint configuration
├── prisma.config.ts             # Prisma configuration
├── package.json                 # Project dependencies
└── README.md                    # Project documentation
```

## 🗄️ Database Schema

### Models

#### User
- `id`: Unique identifier
- `email`: User email (unique)
- `name`: User full name
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp
- **Relations**: One-to-many with TaxReturn

#### TaxReturn
- `id`: Unique identifier
- `userId`: Foreign key (User)
- `year`: Tax year
- `status`: draft | submitted | accepted | rejected
- `grossIncome`: Total income
- `deductions`: Total deductions
- `taxLiability`: Calculated tax amount
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp
- **Relations**: Many to one with User, One-to-many with Document

#### Document
- `id`: Unique identifier
- `taxReturnId`: Foreign key (TaxReturn)
- `name`: Document name
- `type`: W2 | 1099 | Receipt | etc.
- `fileUrl`: Document URL
- `uploadedAt`: Upload timestamp
- **Relations**: Many to one with TaxReturn

## 🔧 Configuration Files

### Environment Variables (.env)
```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_APP_NAME="Tax Filing Portal"
```

### tsconfig.json
- TypeScript 5+ configuration
- Path alias: `@/*` → project root

### tailwind.config.ts
- Tailwind CSS with Next.js support
- Custom color palette and plugins

### eslint.config.mjs
- ESLint rules for Next.js/React
- TypeScript support

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment**:
   - Copy `.env.example` to `.env`
   - Update configuration as needed

3. **Run development server**:
   ```bash
   npm run dev
   ```
   Visit: http://localhost:3000

4. **Access Prisma Studio**:
   ```bash
   npx prisma studio
   ```

## 📦 Key Dependencies

- **Next.js 14+**: React framework with App Router
- **React 18+**: UI library
- **Tailwind CSS 4**: Utility-first CSS framework
- **Prisma 7**: ORM for database management
- **TypeScript 5**: Type-safe JavaScript
- **ESLint**: Code quality tool

## 🔐 Security Considerations

- Add `.env` to `.gitignore` (already configured)
- Validate all user inputs
- Implement proper database constraints
- Use prepared statements (Prisma does this automatically)
- Add authentication/authorization

## 📝 Next Steps

1. Create authentication system
2. Build tax return submission flow
3. Implement document upload functionality
4. Add dashboard analytics
5. Create admin panel
6. Set up automated notifications
7. Implement payment processing
8. Add audit logging

