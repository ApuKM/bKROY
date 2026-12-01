# bKroy - Second-Hand Marketplace

## Project Purpose

bKroy is a robust second-hand product marketplace designed to connect local sellers and buyers seamlessly. It provides a platform where sellers can easily advertise their used goods, and buyers can browse, filter, and purchase items safely. The application includes a comprehensive administration and wallet system to monitor user activity, manage listings, process payouts, and ensure a secure and trustworthy environment for all transactions.

## Live URL

🔗 https://b-kroy.vercel.app

## Test Credentials

- **Admin Email:** `admin180@gmail.com`
- **Admin Password:** `123$%Apu`

## Key Features & Role Capabilities

### 🛍️ Buyer Features

- **My Orders & Payment History:** Track recent purchases and view detailed transaction histories.
- **Wishlist:** Save favorite products for later viewing or purchasing.
- **Profile Management:** Update personal information and manage account settings.
- **Advanced Search & Categories:** Browse products through a dedicated categories page or use the main products page to search and filter (generates shareable URLs).

### 🏪 Seller Features

- **Product Management:** Add new second-hand products, monitor active inventory, and edit listings.
- **Order Fulfillment:** Manage incoming orders by updating their status (`pending`, `processing`, `shipped`, `delivered`, `cancelled`).
- **Wallet & Payouts:** Analyze sales revenue and request fund payouts from the Admin.
- **Profile Management:** Maintain public seller identity and contact information.

### 👑 Admin Features

- **Listing Moderation:** Manage all products across the platform (delete inappropriate items, or toggle the `isFeatured` status to showcase specific products on the homepage).
- **User Management:** Oversee the community with the ability to suspend or permanently ban users.
- **Revenue & Payout Analytics:** Analyze gross platform earnings, marketplace commission, and total owed to sellers. View payout trends via interactive 6-month charts.
- **Process Payouts:** Review and approve withdrawal requests from sellers.

## NPM Packages Used

Here are the major dependencies and tools used to build this project:

- `next` - React framework for building fast, server-rendered web applications.
- `react` / `react-dom` - Core libraries for building interactive user interfaces.
- `stripe` - Payment processing backend integration for handling secure transactions.
- `mongodb` - Native MongoDB driver for efficient database connection and data storage.
- `tailwindcss` / `@heroui/react` - Utility-first CSS framework and component library for rapid, responsive UI development.
- `react-icons` / `lucide-react` - Libraries for easily including popular icon sets.
- `better-auth` - Comprehensive authentication framework for managing users, sessions, and role-based access.
- `react-hook-form` - Performant, flexible form library used for seamless validation on listings, login, and checkout forms.
- `recharts` - A composable charting library used for visualizing sales data, revenue, and payout analytics in the dashboards.
