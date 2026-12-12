# 🌾 KisanEdge

### Smart Agricultural Counselling & Farmer Support Platform

A full-stack agricultural counselling platform connecting farmers with agricultural experts through secure enrollment, KYC verification, online payments and consultation scheduling.

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## 📌 Overview

KisanEdge is a full-stack web application designed to bridge the gap between farmers and agricultural experts.

The platform provides farmers with access to agricultural counselling services through a structured digital enrollment and consultation process.

It simplifies the process of exploring counselling plans, completing identity verification, making online payments and requesting consultations.

The platform also provides administrators with a centralized dashboard to manage farmers, purchases, callback requests and business analytics.

## ✨ Key Features

### 👨‍🌾 Farmer Portal

- 🔐 **Secure Authentication:** User authentication using Clerk.
- 📦 **Counselling Plans:** Explore available agricultural counselling plans.
- 📄 **KYC Verification:** Upload land and verification documents.
- 💳 **Online Payments:** Secure payment processing through Razorpay.
- 📞 **Consultation Scheduling:** Request callbacks from agricultural experts.
- 🛒 **Purchase History:** Track previous plan purchases and enrollment details.

### 🛡️ Admin Dashboard

- 🔑 **Admin Authentication:** JWT-based authentication.
- 👥 **Farmer Management:** Manage registered farmer information.
- 📊 **Revenue Analytics:** Monitor revenue and business performance.
- 📞 **Callback Management:** View and manage consultation requests.
- 💰 **Purchase Monitoring:** Track farmer purchases and payments.
- 📈 **Sales Reports:** Access sales and enrollment information.

---

## 🖥️ Application Screenshots

### Farmer Portal

#### Homepage

![KisanEdge Homepage](screenshots/homepage.png)

#### Counselling Plans

![Counselling Plans](screenshots/counselling-plans.png)

#### KYC Verification

![KYC Verification](screenshots/kyc-verification.png)

#### Payment Interface

![Payment Interface](screenshots/payment.png)

### Admin Dashboard

#### Admin Overview

![Admin Dashboard](screenshots/admin-dashboard.png)

*Add your actual application screenshots to the screenshots folder using the filenames above.*

---

## 🏗️ System Architecture

KisanEdge follows a full-stack architecture connecting the farmer portal and admin dashboard to a centralized backend.

```mermaid
flowchart TD
    A[Farmer Portal - React + Vite]
    B[Admin Dashboard - React + Vite]
    C[Express.js Backend]
    D[(MongoDB Atlas)]
    E[MongoDB GridFS]
    F[Razorpay Payment Gateway]
    G[Clerk Authentication]
    H[JWT Authentication]

    A --> C
    B --> C
    C --> D
    C --> E
    C --> F
    A --> G
    B --> H
```

## 🔄 Farmer Enrollment Workflow

```mermaid
flowchart TD
    A[Visit KisanEdge]
    B[Sign Up / Login]
    C[Explore Counselling Plans]
    D[Upload KYC Documents]
    E[Select and Purchase Plan]
    F[Complete Razorpay Payment]
    G[Enrollment Confirmation]
    H[Request Consultation Callback]
    I[Connect with Agricultural Expert]

    A --> B --> C --> D --> E
    E --> F --> G --> H --> I
```

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | User interface development |
| Vite | Frontend build tooling |
| Tailwind CSS | Styling and responsive UI |
| Clerk | Farmer authentication |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Server-side runtime |
| Express.js | Backend framework and REST APIs |
| MongoDB | Database |
| Mongoose | Database modeling |

### Security & Authentication

| Technology | Purpose |
|---|---|
| Clerk | User authentication |
| JWT | Admin authentication and authorization |
| bcrypt | Password hashing |

### Payments & Storage

| Technology | Purpose |
|---|---|
| Razorpay | Online payment processing |
| MongoDB GridFS | Document storage |

---

## 📂 Project Structure

```text
KisanEdge/
│
├── backend/
│   ├── controller/
│   ├── middleware/
│   ├── model/
│   ├── routes/
│   └── utils/
│
├── kisan/
│   └── src/
│
├── admin/
│   └── src/
│
├── README.md
└── LICENSE
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Clerk account
- Razorpay account

### 1. Clone the repository

```bash
git clone https://github.com/Nataksha/KisanEdge.git
cd KisanEdge
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Configure the required environment variables in your backend `.env` file.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

Use the exact variable names required by your backend code. Configure Clerk credentials and other required settings as well.

Start the backend:

```bash
npm start
```

### 3. Setup Farmer Portal

Open another terminal:

```bash
cd kisan
npm install
npm run dev
```

### 4. Setup Admin Dashboard

Open another terminal:

```bash
cd admin
npm install
npm run dev
```

The frontend development servers will display their local URLs in the terminal.

---

## 🔐 Security Features

- Clerk-based farmer authentication.
- JWT-based admin authentication.
- bcrypt password hashing.
- Razorpay payment signature verification.
- GridFS-based document storage.
- Protected administrative routes.
- Environment-based configuration for sensitive credentials.

---

## 🔮 Future Enhancements

- 🤖 AI-powered crop recommendations.
- 📱 SMS and WhatsApp notifications.
- 🌐 Regional language support.
- 📊 Advanced agricultural analytics.
- 📲 Dedicated mobile application.
- 🌱 Personalized agricultural advisory services.

---

## 📄 License

This project is licensed under the MIT License.

See the LICENSE file for more information.

---

<div align="center">

### 🌾 Empowering Farmers Through Technology

**Connecting Farmers | Simplifying Counselling | Enabling Digital Agriculture**

⭐ If you find this project interesting, consider giving it a star!

</div>
