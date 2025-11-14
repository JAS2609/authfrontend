# Frontend – Next.js Authentication UI

This is the frontend for the authentication system built using **Next.js (App Router)** with UI components from **shadcn/ui**.  
It connects to an Express + MongoDB backend for authentication and authorization.

---

## 🚀 Features
- Next.js 13+ App Router
- Signup, Login, Logout
- Role-based routing (Admin / User)
- Protected dashboard pages
- Responsive UI using shadcn/ui
- Designed for deployment on **Netlify**

---

## 📦 Installation
```bash
npm install
npm run dev
```

Runs at:
```
https://authproj123.netlify.app
```

---

## 🔗 Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=https://authbackend-nne3.onrender.com
```

Replace with your actual Render backend URL.

---

## 🌍 Deployment on Netlify

1. Push the frontend to GitHub  
2. Go to Netlify → "Add new site" → "Import from Git"  
3. Select your repo  
4. Set build settings:

```
Build command: npm run build
Publish directory: .next
```

5. Add environment variable:

```
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
```

6. Deploy 🚀

---



## 🧪 Routes
| Route | Purpose |
|-------|---------|
| `/auth/login` | Login page |
| `/auth/signup` | Signup page |
| `/dashboard` | User dashboard |
| `/dashboard/admin` | Admin dashboard |

---

## ✔️ Tech Stack
- Next.js  
- TypeScript  
- shadcn/ui  
- Lucide Icons  
- React Hooks  

---


# 🎉 Frontend ready to deploy!
