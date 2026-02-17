# MD Painting & Interior Decorations App

## 📋 Overview

A comprehensive interior painting and decoration service management system built with React, Vite, and Supabase.

---

## 🎨 Features

### Client Portal
- ✅ User registration and authentication
- ✅ Multi-step project request form
- ✅ Service selection (Residential, Commercial, Decorative, etc.)
- ✅ Colour picker with 16 popular colours
- ✅ Paint finish selection (Matte, Gloss, Satin, etc.)
- ✅ Photo/document uploads
- ✅ Project status tracking
- ✅ Payment options (Card, Bank Transfer, Crypto)
- ✅ Messaging with admin

### Admin Dashboard
- ✅ View all client projects
- ✅ Filter and search projects
- ✅ Update project status
- ✅ View client colour selections
- ✅ Approve/reject photos
- ✅ Send messages to clients
- ✅ Payment tracking

### Services Offered
| Service | Starting Price (NGN) |
|---------|---------------------|
| Residential Painting | ₦150,000 |
| Commercial Painting | ₦300,000 |
| Decorative Finishes | ₦200,000 |
| Wall Treatments | ₦100,000 |
| POP & Ceiling Design | ₦250,000 |
| Colour Consultation | ₦25,000 |

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite 7, React Router DOM 7
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Hosting:** Vercel
- **Icons:** Lucide React

---

## 🔧 Setup Instructions

### 1. Supabase Setup

1. Create a new project at supabase.com
2. Get your Project URL and Anon Key from Settings → API
3. Run the database setup SQL (same as ITSA Travels)

### 2. Vercel Deployment

1. Push code to GitHub
2. Import to Vercel
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy

### 3. Configure Supabase Auth

In Supabase Dashboard → Authentication → URL Configuration:
- Site URL: `https://your-app.vercel.app`
- Redirect URL: `https://your-app.vercel.app/auth/callback`

### 4. Disable RLS (for development)

```sql
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE application_documents DISABLE ROW LEVEL SECURITY;
ALTER TABLE messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE agency_staff DISABLE ROW LEVEL SECURITY;
```

---

## 📞 Contact Information

- **WhatsApp:** +234 803 371 9884
- **Email:** abumonday009@gmail.com

---

## 🎨 Brand Colors

- **Primary Blue:** #1e3a8a
- **Secondary Blue:** #3b82f6
- **Accent Red:** #dc2626
- **Gold/Yellow:** #fbbf24

---

**Last Updated:** February 2026
