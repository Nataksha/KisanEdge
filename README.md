<div align="center">

# 🌾 KisanEdge

### Empowering Indian Farmers with Smart Agricultural Counselling

A full-stack agricultural counselling platform that connects farmers with agricultural experts through secure enrollment, KYC verification, online payments, and consultation scheduling.

<br>

![React](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge\&logo=node.js\&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge\&logo=tailwindcss\&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-0C2451?style=for-the-badge\&logo=razorpay\&logoColor=white)

<br>

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

---

# 📖 Overview

KisanEdge is a full-stack web platform designed to bridge the gap between farmers and agricultural experts.

The platform enables farmers to:

* Browse counselling plans
* Complete KYC verification
* Upload land documents securely
* Purchase plans using Razorpay
* Schedule consultation callbacks
* Track their purchase history

Administrators can manage farmers, callback requests, purchases, and analytics from a centralized dashboard.

---

# ✨ Features

## 👨‍🌾 Farmer Portal

* 🔐 Clerk Authentication
* 📦 Counselling Plan Explorer
* 📄 KYC Document Upload
* 💳 Razorpay Payment Gateway
* 📞 Consultation Callback Requests
* 🛒 Purchase History Tracking

## 🛡️ Admin Dashboard

* 🔑 JWT Authentication
* 📊 Revenue Analytics
* 👥 Farmer Management
* 📞 Callback Management
* 💰 Purchase Monitoring
* 📈 Sales Reports

---

# 🏗️ System Architecture

```mermaid
graph LR

A[Farmer Portal<br/>React + Vite]
B[Admin Dashboard<br/>React + Vite]

C[Express Backend]

D[(MongoDB Atlas)]
E[(GridFS)]
F[Razorpay]
G[Clerk]

A --> C
B --> C

C --> D
C --> E
C --> F
C --> G
```

---

# 🔄 User Flow

```mermaid
flowchart TD

A[Visit Platform]
B[Sign Up/Login]
C[Browse Plans]
D[Upload KYC Documents]
E[Make Payment]
F[Enrollment Success]
G[Request Callback]
H[Agricultural Expert Consultation]

A --> B
B --> C
C --> D
D --> E
E --> F
F --> G
G --> H
```

---

# 💳 Enrollment & Payment Flow

```mermaid
sequenceDiagram

participant Farmer
participant Frontend
participant Backend
participant Razorpay
participant MongoDB

Farmer->>Frontend: Select Plan

Frontend->>Backend: Submit Enrollment

Backend->>MongoDB: Save Enrollment

Frontend->>Backend: Create Order

Backend->>Razorpay: Create Payment Order

Razorpay-->>Frontend: Order Details

Farmer->>Razorpay: Complete Payment

Frontend->>Backend: Verify Payment

Backend->>MongoDB: Update Status

Backend-->>Frontend: Payment Success
```

---

# 🛠️ Tech Stack

## Frontend

* React 19
* Vite
* Tailwind CSS
* Clerk Authentication

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

## Security

* JWT Authentication
* bcrypt Password Hashing
* Clerk Verification

## Payments

* Razorpay

## File Storage

* MongoDB GridFS

---

# 📂 Project Structure

```text
KisanEdge/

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

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/KisanEdge.git
```

## Backend

```bash
cd backend
npm install
npm start
```

## Farmer Portal

```bash
cd kisan
npm install
npm run dev
```

## Admin Panel

```bash
cd admin
npm install
npm run dev
```

---

# 🔐 Security Features

* Clerk Authentication
* JWT Authorization
* bcrypt Password Hashing
* Razorpay Signature Verification
* GridFS Secure File Storage
* Protected Admin Routes

---

# 📸 Screenshots

Add screenshots here:
<img width="1900" height="921" alt="Screenshot 2026-06-12 205852" src="https://github.com/user-attachments/assets/1bfb4fdf-0869-4c5b-a49d-09c3ce216424" />
<img width="1907" height="912" alt="Screenshot 2026-06-12 205938" src="https://github.com/user-attachments/assets/3d02a745-eb0d-4c96-a48b-4a1b1bfd6415" />
<img width="1912" height="912" alt="Screenshot 2026-06-12 205904" src="https://github.com/user-attachments/assets/1004bbdf-17ba-455d-b890-8fa68756b451" />
<img width="1897" height="927" alt="image" src="https://github.com/user-attachments/assets/88c2a185-1049-48c1-a59a-3f9668e847dc" />
<img width="1911" height="911" alt="Screenshot 2026-06-12 210443" src="https://github.com/user-attachments/assets/64eefab2-2954-4d6f-9fb8-577b9846d668" />


---

# 🚀 Future Enhancements

* AI Crop Recommendation System
* SMS Notifications
* WhatsApp Integration
* Mobile Application
* Regional Language Support

---

# 📄 License

This project is licensed under the MIT License.

See the LICENSE file for details.

