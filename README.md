# FinDash - Financial Dashboard

A modern, full-featured financial dashboard application built with React and Vite. FinDash helps users manage and visualize their financial transactions with an intuitive interface, real-time analytics, and role-based access control.

## 🌟 Features

- **Dashboard Overview**: Visual summary of financial activity with key metrics
- **Transaction Management**: Add, view, and organize financial transactions
- **Transaction Analytics**: Chart visualizations of income and expenses by category
- **Insights Panel**: AI-powered financial insights and recommendations
- **Role-Based Access**: Support for different user roles (Viewer and Admin)
- **Theme Toggle**: Light and dark mode support with persistent storage
- **Responsive Design**: Fully responsive layout optimized for desktop, tablet, and mobile
- **Local Storage**: Persistent data storage for transactions and user preferences
- **Real-time Updates**: Instant UI updates with React Context API

## 🛠️ Tech Stack

### Frontend Framework & Build
- **React** ^19.2.4 - UI library
- **Vite** ^8.0.1 - Fast build tool and dev server
- **React Router** - Client-side routing integration

### Styling & UI
- **Tailwind CSS** ^3.4.19 - Utility-first CSS framework
- **PostCSS** ^8.5.8 - CSS transformations
- **Autoprefixer** ^10.4.27 - Vendor prefix automation

### Components & Utilities
- **Lucide React** ^1.7.0 - Beautiful icon library
- **Recharts** ^3.8.1 - Data visualization and charts
- **date-fns** ^4.1.0 - Modern date utility library
- **clsx** ^2.1.1 - Conditional CSS classes
- **tailwind-merge** ^3.5.0 - Merge Tailwind CSS classes

### Development Tools
- **ESLint** ^9.39.4 - Code linting
- **ESLint React Hooks Plugin** ^7.0.1 - React hooks rules
- **ESLint React Refresh Plugin** ^0.5.2 - Fast refresh support

## 📁 Project Structure

```
src/
├── assets/                     # Static assets
├── components/
│   ├── layout/
│   │   └── DashboardLayout.jsx      # Main layout with sidebar navigation
│   └── ui/
│       └── Card.jsx                 # Reusable card component
├── context/
│   └── AppContext.jsx          # Global state management with Context API
├── features/
│   ├── dashboard/
│   │   ├── DashboardOverview.jsx    # Main dashboard page
│   │   ├── SummaryCards.jsx         # Financial summary metrics
│   │   └── Visualizations.jsx       # Chart visualizations
│   ├── insights/
│   │   └── InsightsPanel.jsx        # Financial insights display
│   └── transactions/
│       ├── TransactionForm.jsx      # Form to add new transactions
│       └── TransactionList.jsx      # Display list of transactions
├── data/                       # Data utilities and constants
├── App.jsx                     # Main App component
├── main.jsx                    # Application entry point
├── App.css                     # Global styles
└── index.css                   # Root styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ass-intern
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173` (or the next available port)

## 📝 Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with hot module replacement (HMR) for instant updates during development.

### Production Build
```bash
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview Build
```bash
npm run preview
```
Locally preview the production build before deploying.

### Linting
```bash
npm run lint
```
Runs ESLint to check for code style issues and potential errors.

## 🎨 Key Features Explained

### Dashboard Overview
The main dashboard displays:
- Summary cards showing total income, expenses, and balance
- Visual charts for transaction distribution by category
- Recent transactions list
- Financial insights and recommendations

### Transaction Management
Users can:
- Add new transactions with date, amount, category, and type (income/expense)
- View all transactions in a sortable and filterable list
- Categorize transactions (Salary, Housing, Food, Utilities, Entertainment, Freelance, etc.)

### Analytics & Visualizations
- Pie charts showing expense breakdown by category
- Bar charts tracking income vs. expenses
- Category-wise spending patterns
- Date-based transaction trends

### Theme & Accessibility
- Toggle between light and dark modes
- Preferences saved to browser's localStorage
- Fully responsive design with mobile-first approach
- Accessible navigation with role-based controls

### State Management
The application uses React Context API for global state:
- **Theme state** - Light/dark mode preference
- **Role state** - User role (Viewer/Admin)
- **Transactions state** - All financial transactions
- All state is persisted to localStorage

## 💾 Data Persistence

The application stores the following data in browser's localStorage:
- User theme preference
- User role
- All transactions (with fallback to mock data)

This allows users' data and preferences to persist across browser sessions.

## 📱 Responsive Design

The dashboard is fully responsive and works seamlessly on:
- Desktop (1024px and above)
- Tablet (768px - 1023px)
- Mobile (below 768px)

Navigation and layout automatically adjust for smaller screens with a collapsible sidebar.

## 🔐 Role-Based Access

The application supports two roles:
- **Viewer**: Can view and analyze transactions
- **Admin**: Can view, create, and manage transactions

## 🚧 Future Enhancements

- [ ] Backend API integration
- [ ] Export transactions to CSV/PDF
- [ ] Advanced filtering and search
- [ ] Budget planning and goals
- [ ] Multi-currency support
- [ ] Recurring transactions
- [ ] Transaction categorization customization
- [ ] Data backup and sync

## 📦 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created as an internship assignment project.

---

**Happy coding! 🎉**
