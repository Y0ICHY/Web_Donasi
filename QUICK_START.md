# 🚀 DonasiKita - Quick Start Guide

## Server Status
✅ **Running on http://localhost:5000**

## Access the Application
- **Homepage:** http://localhost:5000
- **Alternative:** http://localhost:5000/frontend/index.html

---

## 👤 Login Credentials

### Regular User
```
Username: Pradipa123
Password: pradipa123
```
→ **Redirect after login:** Homepage (with logout option)

### Admin User  
```
Username: mimin123
Password: Admin01
```
→ **Redirect after login:** Admin Dashboard (/frontend/admin.html)

---

## 🎯 What You Can Do

### As a Regular User
- ✅ Browse campaigns with search and category filters
- ✅ View campaign details and progress
- ✅ Donate to campaigns (choose payment method)
- ✅ Edit your profile (name, picture)
- ✅ View your donation history

### As an Admin
- ✅ See admin dashboard with all campaigns
- ✅ View all user donations in one place
- ✅ Add updates to campaigns with photos
- ✅ Manage campaign details

---

## 🧪 Test Flow (5 minutes)

### 1. View Homepage (1 min)
- Open http://localhost:5000
- See campaigns with images
- Try search bar (search any word)
- Try category filters (Donasi/Zakat)

### 2. Login & Donate (2 min)
- Click "Login" button
- Username: `Pradipa123` Password: `pradipa123`
- Click any campaign → Click "Lihat Detail"
- Enter donation amount (e.g., 100000)
- Click "Donasi Sekarang"
- Choose payment method (any option)
- See amount update in campaign progress

### 3. Check Admin Features (1 min)
- Logout and login as admin
  - Username: `mimin123` Password: `Admin01`
- You're now in admin dashboard
- Click "Lihat Donasi" to see all donations
- Click campaign → Add update with photo

### 4. Check Profile (1 min)
- Logout and login as regular user again
- Click profile icon (top-right)
- See your donation history
- Upload new profile picture
- Edit your name

---

## 📸 Campaign Images
These images are displayed from the `/frontend/posters/` folder:
- banjir.jpg
- beasiswa.jpg
- fitrah.jpg
- kesehatan.jpg
- masjid.jpg
- medis.jpg
- panti.jpg
- yatim.jpg

---

## 💡 Key Features

| Feature | User | Admin |
|---------|------|-------|
| Search campaigns | ✅ | ✅ |
| Filter by category | ✅ | ✅ |
| View details | ✅ | ✅ |
| Donate | ✅ | ✅ |
| Edit profile | ✅ | ✅ |
| Upload photo | ✅ | ✅ |
| View own donations | ✅ | ❌ |
| View all donations | ❌ | ✅ |
| Add campaign updates | ❌ | ✅ |
| Upload update photos | ❌ | ✅ |

---

## 🔧 If Server Not Running

Open terminal and run:
```bash
cd c:\Users\user\Documents\pi\project\Web-Pi-main\backend-pradipa
node index.js
```

You should see:
```
Mongoose default connection is open to...
Server is running on port 5000
```

---

## 📱 Pages to Visit

| Page | URL |
|------|-----|
| Homepage | http://localhost:5000 |
| Login | http://localhost:5000/login.html |
| User Profile | http://localhost:5000/profile.html |
| Admin Dashboard | http://localhost:5000/frontend/admin.html |
| Campaign Detail | http://localhost:5000/campaign-detail.html?id=... |
| Add Campaign | http://localhost:5000/frontend/add-campaign.html |

---

## ⚠️ Common Issues

**Images not showing?**
- Refresh page (Ctrl+F5)
- Check browser console for errors (F12)

**Can't login?**
- Verify username and password exactly
- Try "Pradipa123" / "pradipa123" first

**Admin not redirecting?**
- Clear browser cache
- Close all tabs and try fresh login

**Donation not working?**
- Make sure you're logged in
- Try admin user credentials
- Check browser console for errors

---

## 🎨 UI Overview

```
┌─────────────────────────────────────────────┐
│  Logo "Donasi Kita"  [Search Bar]  [Login]  │  ← Header
├─────────────────────────────────────────────┤
│  [Semua] [Donasi] [Zakat]                   │  ← Filters
├─────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Campaign  │  │Campaign  │  │Campaign  │   │  ← Campaign Cards
│  │Image     │  │Image     │  │Image     │   │
│  │Title     │  │Title     │  │Title     │   │
│  └──────────┘  └──────────┘  └──────────┘   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Campaign  │  │Campaign  │  │Campaign  │   │
│  │Image     │  │Image     │  │Image     │   │
│  │Title     │  │Title     │  │Title     │   │
│  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────┘
```

---

## 🎁 All Features Working

- ✅ Search bar (visible and functional)
- ✅ Category filters
- ✅ Campaign images (from posters folder)
- ✅ Login system (user + admin)
- ✅ Profile editing with photo
- ✅ Donation tracking
- ✅ Admin dashboard
- ✅ Campaign updates with photos
- ✅ Donation history
- ✅ "Donasi Kita" branding

---

## 📞 Help

For detailed information, see:
- **TESTING_GUIDE.md** - Complete testing checklist
- **IMPLEMENTATION_SUMMARY.md** - Full technical details
- **FINAL_CHECKLIST.md** - Implementation status

---

**🚀 READY TO USE!**

Just open http://localhost:5000 in your browser.
