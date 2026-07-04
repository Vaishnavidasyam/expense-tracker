# SpendWise – AI Powered Expense Tracker

## Project Description

SpendWise is a web application that helps you keep track of your money. You can record your income and expenses, set budgets for different spending categories, and save up for financial goals. It also shows you charts and reports so you can see exactly where your money is going.

The app has two parts – a backend (built with Node.js and MongoDB) that stores your data and handles things like login, and a frontend (built with React) that you interact with in your browser. There is also a receipt scanner feature that can read text from uploaded receipt images or PDFs using OCR, so you do not have to type in every expense manually.

## Features

- **Dashboard** – See your balance, income, expenses, and recent transactions all in one place.
- **Transaction management** – Add, edit, and delete income or expense entries. Search and filter them by category or date.
- **Categories** – Organize your spending into custom categories like Food, Transport, Shopping, etc.
- **Budgets** – Set a monthly or yearly spending limit for each category and track how much you have used.
- **Savings goals** – Create goals (like "Dream Vacation" or "Emergency Fund") and track your progress with visual indicators.
- **Receipt scanner** – Upload a receipt image or PDF, and the app automatically reads the merchant name and total amount using OCR.
- **AI insights** – The app uses Google Gemini AI to analyze your transactions and give you tips on saving money and improving your financial health.
- **Reports and export** – View your spending trends in charts and export reports as CSV, PDF, or Excel files.
- **Analytics** – See spending patterns, category breakdowns, and savings growth in interactive charts.
- **Notifications** – Get notified about budget warnings, goal completions, and bill reminders.
- **Theme toggle** – Switch between light and dark mode.
- **Authentication** – Register an account and log in securely using JWT tokens.

## Technologies Used

**Frontend:**
- React 19 – UI library
- TypeScript – Type safety
- Vite – Build tool and dev server
- Tailwind CSS 4 – Styling
- Framer Motion – Animations
- Recharts – Charts and graphs
- React Router – Page navigation
- React Query – Data fetching
- React Hook Form – Form handling
- React Dropzone – File uploads
- Lucide React – Icons
- Tesseract.js – OCR (reading text from images)
- jsPDF / jspdf-autotable – PDF generation
- xlsx – Excel file export
- date-fns – Date formatting
- clsx + tailwind-merge – CSS class merging

**Backend:**
- Node.js + Express – Server and API
- MongoDB + Mongoose – Database
- JWT (jsonwebtoken) – Authentication
- bcryptjs – Password hashing
- Google Gemini AI – AI-powered financial insights
- Tesseract.js – OCR processing
- Cloudinary – Image/file uploads
- Nodemailer – Email notifications
- PDFKit – Server-side PDF generation
- ExcelJS – Server-side Excel generation
- Multer – File upload handling
- Helmet – Security headers
- express-rate-limit – Request limiting
- express-validator – Input validation
- Morgan – Request logging

## Project Structure

```
expense-tracker/
├── backend/                    # Server-side code
│   ├── controllers/            # Request handlers (auth, transactions, goals, etc.)
│   ├── middleware/              # Authentication middleware
│   ├── models/                 # MongoDB schemas (User, Transaction, Budget, etc.)
│   ├── routes/                 # API route definitions
│   ├── services/               # Business logic (Auth, Finance, AI, OCR, Reporting)
│   ├── app.js                  # Express app setup
│   └── server.js               # Server entry point
├── frontend/                   # Client-side code
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── ai-insights/    # AI-related components (chat, forecasts, etc.)
│   │   │   ├── cards/          # Display cards (BudgetCard, GoalCard, etc.)
│   │   │   ├── charts/         # Chart components
│   │   │   ├── common/         # Shared components like Card
│   │   │   ├── modals/         # Add/Edit modal popups
│   │   │   ├── tables/         # Transaction table
│   │   │   └── ui/             # Core UI components (Button, Input, Modal, etc.)
│   │   ├── contexts/           # Auth and Theme context providers
│   │   ├── context/            # Expense context (global state)
│   │   ├── layouts/            # App layout, sidebar, navbar
│   │   ├── lib/                # Utility functions (formatting, CSS merging)
│   │   ├── pages/              # Page components (Dashboard, Transactions, etc.)
│   │   ├── routes/             # Route definitions
│   │   └── types/              # TypeScript type definitions
│   ├── index.html              # HTML entry point
│   └── vite.config.ts          # Vite configuration
├── receipt_*.pdf               # Sample receipt PDFs for testing
└── README.md                   # This file
```

## Installation

### Prerequisites

Make sure you have these installed on your computer:
- **Node.js** (version 18 or higher)
- **MongoDB** (running locally, or a MongoDB Atlas connection string)

### Step 1 – Clone the project

```bash
cd expense-tracker
```

### Step 2 – Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder with the following content:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/expense_tracker_db
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
GEMINI_API_KEY=your_google_gemini_api_key
```

Then start the backend server:

```bash
node server.js
```

Or use nodemon for auto-restart:

```bash
npx nodemon server.js
```

The server will run on `http://localhost:5000`.

### Step 3 – Set up the frontend

Open a new terminal and go to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`.

### Step 4 – Open the app

Open your browser and go to `http://localhost:5173`. You should see the SpendWise landing page.

## How to Use

1. **Create an account** – Click "Get Started" on the landing page or go to `/register`. Enter your name, email, and password.
2. **Log in** – Go to `/login` with your email and password.
3. **Dashboard** – After logging in, you will see the dashboard with your balance, income, expenses, recent transactions, and upcoming bills.
4. **Add a transaction** – Click "Add Expense" or "Add Income" on the dashboard, or go to the Transactions page and click "Add Transaction".
5. **Set budgets** – Go to the Budgets page and click "Create Budget". Pick a category and set a spending limit.
6. **Create savings goals** – Go to the Goals page and click "Create New Goal". Enter a name, target amount, and deadline.
7. **Scan a receipt** – Go to the Receipt Scanner page and drag/drop a receipt image or PDF. The app will extract the merchant name and amount.
8. **View AI insights** – Go to the AI Insights page to see AI-generated tips about your spending and savings.
9. **Export reports** – Go to the Reports page to view charts and export your data as CSV or PDF.

## User Roles

The app currently has a single user role:

- **Regular user** – Can add/edit/delete their own transactions, budgets, categories, and savings goals. Can scan receipts, view AI insights, export reports, and manage their profile and notification preferences.

There is no admin role implemented yet. Family group sharing is defined in the database schema (FamilyGroup model) but is not fully built out in the UI.

## Screenshots

*(Add screenshots here)*

| Page | Screenshot |
|------|-----------|
| Landing Page | `[Insert screenshot]` |
| Dashboard | `[Insert screenshot]` |
| Transactions | `[Insert screenshot]` |
| Budgets | `[Insert screenshot]` |
| Savings Goals | `[Insert screenshot]` |
| Analytics | `[Insert screenshot]` |
| AI Insights | `[Insert screenshot]` |
| Receipt Scanner | `[Insert screenshot]` |
| Reports | `[Insert screenshot]` |
| Settings | `[Insert screenshot]` |

## Future Improvements

- Mobile app version using React Native
- Multi-user family groups with shared budgets
- Recurring transaction automation
- Bank account syncing via APIs
- Bill payment reminders via email/SMS
- More detailed AI reports with spending forecasts
- Expense splitting between users
- Dark mode improvements and more theme options

## Author

Author information is not specified in this project. If you built this project, add your name here.

---

*This README was generated based on the actual project files and code.*
