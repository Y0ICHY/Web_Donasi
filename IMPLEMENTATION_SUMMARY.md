# DonasiKita - Project Summary & Changes

## 🎯 Overview
Complete donation platform with admin and user management, payment simulation, campaign management with photo uploads, and user profiles.

**Server:** Running on http://localhost:5000  
**Database:** MongoDB Atlas - "donasi" cluster  
**Status:** ✅ All features implemented and ready for testing

---

## 📋 Implementation Summary

### ✅ Completed Features

#### 1. **User Authentication System**
- Dual login endpoints (user + admin)
- JWT token-based authentication
- Password hashing with bcryptjs
- Role-based access control (user/admin)
- Automatic role normalization (User→user, Admin→admin)

#### 2. **Campaign Management**
- Create campaigns with title, description, goal, poster image
- Campaign categories (Donasi/Zakat)
- Collection tracking (Terkumpul/Target)
- Campaign-specific updates with photo uploads
- Status tracking (active, completed, expired)

#### 3. **Donation System**
- Custom payment simulation (no Stripe)
- Payment methods: QRIS, Kartu Kredit, Gopay, OVO
- Donation tracking with campaign reference
- User donation history
- Admin view of all donations

#### 4. **User Profile Management**
- Profile picture upload
- Full name editing
- Username and email display
- Donation history (regular users only)

#### 5. **Admin Dashboard**
- Campaign management overview
- View all user donations
- Direct redirect to admin.html on login
- Admin-only update kegiatan feature with photo upload

#### 6. **Frontend Features**
- Responsive design with Bootstrap 5.3
- Search bar for campaign filtering
- Category filters (Donasi/Zakat/Semua)
- Campaign cards with progress bars
- Image lazy loading with fallback
- Modal-based login system

---

## 📁 File Structure & Changes

### Configuration Files

**`.env`**
```
DB_URI=mongodb+srv://pradipaadicandra2003:Admin01@cluster0.6dkk3nv.mongodb.net/donasi
PORT=5000
JWT_SECRET=PradipaFaizAdicandraNarendra0311
```

**`index.js`** - Main server file
- Added `/uploads` static route for uploaded files
- Added `/frontend` static route for HTML/CSS files
- All middleware configured (helmet, cors, compression, morgan)

**`package.json`**
- Start script uses `node` (not nodemon)
- Dependencies: express, mongoose, bcryptjs, multer, jsonwebtoken, dotenv, cors, helmet, compression, morgan

---

### Database Models

**`models/campaign.model.js`**
```javascript
{
  title: String,
  description: String,
  goal: Number,
  raised: Number (default: 0),
  imageUrl: String,
  category: String (enum: ['donasi', 'zakat']),
  updates: [{
    text: String,
    photo: String (URL),
    createdAt: Date
  }],
  endDate: Date,
  status: String (default: 'active'),
  createdBy: ObjectId (User ref),
  timestamps: true
}
```

**`backend/models/payment.model.js`**
```javascript
{
  campaign: ObjectId (Campaign ref),
  donor: ObjectId (User ref),
  method: String,
  amount: Number,
  createdAt: Date
}
```

**`login/User/user.model.js`**
- Fields: username, email, password (hashed), role, profilePicture, fullName

---

### Backend Controllers

**`backend/controllers/campaign.controller.js`**
- `getAllCampaigns()` - GET all active campaigns
- `getCampaignById()` - GET single campaign details
- `createCampaign()` - POST new campaign (with image upload)
- `addCampaignUpdate()` - POST update with optional photo

**`backend/controllers/payment.controller.js`**
- `processPayment()` - POST simulated payment
  - Accepts: campaignId, method, amount
  - Updates campaign.raised
  - Creates Payment document

**`login/Admin/admin.controller.js`**
- `adminLogin()` - Admin authentication
- `getAllDonations()` - GET all donations (admin only)

**`login/User/user.controller.js`**
- `registerUser()` / `loginUser()` - User authentication
- `getUserProfile()` - GET user data
- `updateUserProfile()` - PUT profile with photo upload
- `getUserDonations()` - GET user's donations

---

### Frontend Files

**`frontend/index.html`** - Homepage
- Search bar (visible in header with proper flex layout)
- Category filter buttons (Semua/Donasi/Zakat)
- Campaign grid with image loading
- Dual login system (user/admin detection)
- Admin redirects to `/frontend/admin.html`
- Regular users reload to homepage
- Image path auto-prefix for relative URLs

**`profile.html`** - User profile
- Profile picture upload
- Full name input field ✨ NEW
- Username and email display
- Donation history section (hidden for admin users)

**`campaign-detail.html`** - Campaign details
- Campaign poster image with path handling
- Progress bar and collection tracking
- Donation form (all users)
- Update kegiatan form (admin only)
- Photo upload for updates ✨ NEW
- Displays update history with photos

**`frontend/admin.html`** - Admin dashboard
- Campaign management section
- Donations toggle button
- Donations table (Waktu/Campaign/Donor/Metode/Jumlah)
- All functionality for admin users

---

### Routes

**`routes/campaign.routes.js`**
- GET `/` - All campaigns
- GET `/:id` - Single campaign
- POST `/` - Create campaign (auth required)
- POST `/:id/updates` - Add update (auth + file upload)

**`routes/payment.routes.js`**
- POST `/` - Process donation

**`login/Admin/admin.route.js`**
- POST `/register` - Admin registration
- POST `/login` - Admin login
- GET `/donations` - All donations (auth + admin only)

**`login/User/user.route.js`**
- POST `/register` - User registration
- POST `/login` - User login
- GET `/profile` - User profile (auth)
- PUT `/profile` - Update profile (auth)
- GET `/donations` - User donations (auth)

---

### Middleware

**`middleware/auth.middleware.js`**
- `authenticateToken()` - JWT verification
- `isAdmin()` - Role verification (optional)
- Properly extracts user from token

**`middleware/upload.middleware.js`**
- Multer configuration
- Accepts single file upload to `/uploads` folder
- File size limits: 5MB

---

### Database Scripts

**`scripts/migratePasswords.js`** ✅ EXECUTED
- Hashed all plaintext passwords in database
- Normalized roles (User→user, Admin→admin)
- Status: **Already run - do NOT re-execute**
- Updated 2 users successfully

---

## 🔐 Authentication & Security

### Password Security
- Passwords hashed with bcryptjs (salt rounds: 10)
- Plain text passwords converted to bcrypt format
- Never stored in localStorage (only JWT token)

### JWT Token Flow
1. User logs in → Server validates credentials
2. Server issues JWT token
3. Token stored in localStorage
4. All authenticated requests include token in Authorization header
5. Server verifies token before processing request
6. Token expires based on JWT_SECRET configuration

### Admin Role Check
- Login endpoint checks user.role === 'admin'
- Admin users redirected to `/frontend/admin.html`
- Regular users see homepage
- Admin-only endpoints require role verification middleware

---

## 🗂️ Directory Structure

```
backend-pradipa/
├── .env                          # Environment variables
├── index.js                      # Main server file
├── package.json                  # Dependencies
├── connection/
│   └── connect.js               # MongoDB connection
├── middleware/
│   ├── auth.middleware.js       # JWT authentication
│   └── upload.middleware.js     # File upload
├── models/
│   ├── campaign.model.js        # Campaign schema
│   └── yayasan.model.js         # Foundation schema
├── controllers/
│   ├── campaign.controller.js   # Campaign logic
│   ├── payment.controller.js    # Payment logic
│   └── yayasan.controller.js    # Foundation logic
├── routes/
│   ├── campaign.routes.js       # Campaign endpoints
│   ├── payment.routes.js        # Payment endpoints
│   └── yayasan.route.js         # Foundation endpoints
├── login/
│   ├── Admin/
│   │   ├── admin.controller.js  # Admin logic
│   │   └── admin.route.js       # Admin endpoints
│   └── User/
│       ├── user.controller.js   # User logic
│       ├── user.model.js        # User schema
│       └── user.route.js        # User endpoints
├── backend/
│   ├── models/
│   │   └── payment.model.js     # Payment schema
│   ├── controllers/
│   │   └── campaign.controller.js # Campaign updates
│   └── routes/
│       └── campaign.routes.js   # Campaign update routes
├── frontend/
│   ├── index.html               # Homepage
│   ├── admin.html               # Admin dashboard
│   ├── add-campaign.html        # Create campaign
│   ├── campaign-detail.html     # Campaign details
│   ├── bg.jpg                   # Background image
│   └── posters/                 # Campaign posters
│       ├── banjir.jpg
│       ├── beasiswa.jpg
│       ├── fitrah.jpg
│       ├── kesehatan.jpg
│       ├── masjid.jpg
│       ├── medis.jpg
│       ├── panti.jpg
│       └── yatim.jpg
├── login.html                   # Login page
├── profile.html                 # User profile
├── campaign-detail.html         # Campaign details (legacy)
├── uploads/                     # Uploaded files
│   └── (user profile pics, update photos)
└── scripts/
    └── migratePasswords.js      # Password migration (EXECUTED)
```

---

## 📊 Database Collections

### Users Collection
```javascript
{
  _id: ObjectId,
  username: "Pradipa123",
  email: "user@example.com",
  password: "$2b$10$...", // bcrypt hash
  role: "user", // 'user' or 'admin'
  profilePicture: "/uploads/...",
  fullName: "Pradipa Faiz",
  createdAt: Date,
  updatedAt: Date
}
```

### Campaigns Collection
```javascript
{
  _id: ObjectId,
  title: "Bantu Korban Banjir",
  description: "...",
  goal: 5000000,
  raised: 0,
  imageUrl: "banjir.jpg",
  category: "donasi",
  updates: [],
  endDate: Date,
  status: "active",
  createdBy: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

### Payments Collection
```javascript
{
  _id: ObjectId,
  campaign: ObjectId,
  donor: ObjectId,
  method: "QRIS",
  amount: 100000,
  createdAt: Date
}
```

---

## 🧪 Test Credentials

### Admin
- **Username:** mimin123
- **Password:** Admin01
- **Role:** admin

### Regular User
- **Username:** Pradipa123
- **Password:** pradipa123
- **Role:** user

---

## 🚀 Startup Instructions

### 1. Prerequisites
- Node.js installed
- MongoDB Atlas account (already configured)
- Port 5000 available

### 2. Start Server
```bash
cd backend-pradipa
node index.js
```

### 3. Access Application
- Homepage: http://localhost:5000
- Frontend: http://localhost:5000/frontend/index.html
- Admin Dashboard: http://localhost:5000/frontend/admin.html (requires admin login)

---

## 📝 API Endpoints Summary

### Campaigns
- `GET /api/campaigns` - All campaigns
- `GET /api/campaigns/:id` - Single campaign
- `POST /api/campaigns` - Create campaign (auth required)
- `POST /api/campaigns/:id/updates` - Add update (auth required)

### Payments
- `POST /api/payment` - Process donation

### Users
- `POST /api/users/register` - User signup
- `POST /api/users/login` - User login
- `GET /api/users/profile` - User profile (auth)
- `PUT /api/users/profile` - Update profile (auth)
- `GET /api/users/donations` - User donations (auth)

### Admin
- `POST /api/admin/register` - Admin signup
- `POST /api/admin/login` - Admin login
- `GET /api/admin/donations` - All donations (auth + admin)

---

## ✨ New Features Added (This Session)

1. **Search Bar Visibility** ✅
   - Fixed header flex layout
   - Search input now visible in center-top

2. **Campaign Image Loading** ✅
   - Auto-prefix `/frontend/posters/` to relative image paths
   - Images display correctly in campaign cards and details

3. **Category Filtering** ✅
   - Filter buttons working for Donasi/Zakat/Semua
   - Filter logic implemented in JavaScript

4. **Profile Name Editing** ✅
   - Added fullName field to profile form
   - Updates persist in MongoDB

5. **Admin Dashboard Redirect** ✅
   - Admin users redirected to `/frontend/admin.html` on login
   - Regular users see homepage

6. **Donation History Hiding** ✅
   - Donation history hidden for admin users
   - Only visible for regular users in profile

7. **Update Kegiatan Photo Upload** ✅
   - Admin can add photo to campaign updates
   - Photo displays in update history
   - File upload via multipart/form-data

8. **Branding** ✅
   - Project renamed to "Donasi Kita"
   - Logo and page titles updated

---

## 🔧 Technical Stack

- **Frontend:** HTML5, CSS3, Bootstrap 5.3, Vanilla JavaScript
- **Backend:** Express.js, Node.js
- **Database:** MongoDB Atlas (Cloud)
- **Authentication:** JWT, bcryptjs
- **File Upload:** Multer
- **HTTP Tools:** Axios (optional), Fetch API
- **Security:** Helmet, CORS

---

## 📌 Important Notes

1. **Database:** Connected to "donasi" cluster (not donasi_db)
2. **Images:** Served from `/frontend/posters/` directory
3. **Uploads:** User uploads go to `/uploads/` directory
4. **Password Migration:** Already executed - do not re-run
5. **Server Mode:** Running in production mode (node, not nodemon)
6. **Token Expiry:** Configure JWT expiration in routes if needed

---

## 🐛 Troubleshooting

### Images Not Loading
- Check `/frontend/posters/` folder exists
- Verify imageUrl in MongoDB is filename (not full URL)
- Clear browser cache (Ctrl+F5)

### Login Issues
- Ensure passwords are hashed in database (bcrypt format)
- Check token is stored in localStorage after login
- Verify JWT_SECRET matches in .env

### Donations Not Updating
- Check payment controller updates campaign.raised
- Verify Payment document is created
- Check admin dashboard for all donations

### Admin Not Redirecting
- Verify user.role is 'admin' after login
- Check browser console for JavaScript errors
- Clear localStorage and try again

---

## 📞 Support

For questions or issues:
1. Check browser console (F12) for errors
2. Check server terminal for MongoDB/Express errors
3. Verify all credentials match test credentials
4. Ensure server is running on port 5000
5. Clear cache and try fresh login

---

## ✅ Final Checklist

- [x] Server running on port 5000
- [x] MongoDB connected to "donasi" database
- [x] All routes implemented
- [x] User authentication working
- [x] Admin authentication working
- [x] Campaign CRUD working
- [x] Donation system working
- [x] User profiles with upload
- [x] Admin dashboard ready
- [x] Images loading correctly
- [x] Search and filters working
- [x] Update kegiatan with photos
- [x] Password security implemented
- [x] Roles properly assigned

---

**Last Updated:** $(date)
**Status:** ✅ Ready for Production Testing
