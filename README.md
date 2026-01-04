# Product Management System

A modern, responsive **Product Management Dashboard** built with **React** and **Tailwind CSS**, designed to demonstrate strong frontend fundamentals, clean UI/UX, and real-world product management features.

This project was developed as part of a **Frontend Assignment for Grey Scientific Labs**.

---

## ✨ Project Overview

The Product Management System allows users to manage products efficiently through an intuitive and visually appealing interface.  
It supports multiple product views, real-time search with debounce, and product creation and editing with validation — all implemented **without any backend or API integration**.

The primary goal of this project is to showcase:
- Component-based architecture
- State management using React hooks
- Clean UI/UX practices
- Maintainable and scalable frontend code

---

## 🚀 Features

### 📦 Product List Display
- **Card View (Grid Layout)** with product images for visual browsing
- **Table View (List Layout)** for structured data presentation
- Seamless toggle between Card and Table views

### 🔍 Real-time Search
- Search products by product name
- **500ms debounce** for optimized performance
- Instant filtering of results

### ➕ Add & ✏️ Edit Products
- User-friendly product form
- Required fields:
  - Name
  - Price
  - Category
- Optional fields:
  - Stock
  - Description
- Inline form validation with clear error messages
- All product data managed **in-memory**

### 📄 Product Listing
- Displays all available products in a single view
- Clean grid and table layouts for easy browsing
- Optimized for small-to-medium product datasets

### 🎨 Modern UI / UX
- Clean gradient-based layout
- Responsive design (desktop, tablet, mobile)
- Card-based UI with consistent image dimensions
- Professional color scheme and typography
- Smooth hover and interaction effects

---

## 🛠️ Technologies Used

- **React 18**
- **Tailwind CSS**
- **Lucide React** (icons)
- **JavaScript (ES6+)**
- HTML5 & CSS3

---

## 📁 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

---

### 🔧 Setup Instructions

1. **Create the React Project**
```bash
npx create-react-app product-management-system
cd product-management-system
