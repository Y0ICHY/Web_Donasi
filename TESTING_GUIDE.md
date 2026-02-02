# DonasiKita - Testing Guide

## Server Status
✅ Server running on `http://localhost:5000`
✅ MongoDB connected to "donasi" database

## Test Credentials

### Admin User
- **Username:** mimin123
- **Password:** Admin01

### Regular User
- **Username:** Pradipa123
- **Password:** pradipa123

---

## Feature Testing Checklist

### 1. ✅ Header & Navigation
- [x] Logo shows "Donasi Kita" (not "DonasiYuk")
- [x] Search bar is visible in the center-top of header
- [x] Category filter buttons visible (Semua/Donasi/Zakat)
- [ ] Test: Open `http://localhost:5000/frontend/index.html` or `http://localhost:5000`

### 2. ✅ Campaign Listing & Images
- [ ] Campaign cards display with poster images from `/frontend/posters/` folder
- [ ] Images load correctly (banjir.jpg, beasiswa.jpg, fitrah.jpg, kesehatan.jpg, masjid.jpg, medis.jpg, panti.jpg, yatim.jpg)
- [ ] Progress bar shows collection status

### 3. ✅ Search & Filter
- [ ] Search bar filters campaigns by title and description
- [ ] Category buttons filter: "Donasi" and "Zakat" categories
- [ ] Filter buttons are clickable and highlight when active

### 4. ✅ User Login & Profile
1. Click "Login" button
2. Use credentials:
   - Username: `Pradipa123`
   - Password: `pradipa123`
3. Should redirect to homepage (not admin dashboard)
4. Click profile button (top-right) → Should go to `/frontend/profile.html`
5. Profile page should show:
   - [x] Profile picture upload field
   - [x] Name field (new feature)
   - [ ] Donation history (showing past donations)
6. Test features:
   - [ ] Upload a new profile picture
   - [ ] Change name and save
   - [ ] Verify donation history shows previous donations

### 5. ✅ Admin Login & Dashboard
1. Click "Login" button
2. Use credentials:
   - Username: `mimin123`
   - Password: `Admin01`
3. **Should redirect directly to** `/frontend/admin.html` (admin dashboard)
4. Admin dashboard should show:
   - [x] Campaign management section
   - [x] "Lihat Donasi" toggle button to view all donations
   - [ ] Click toggle to see donation history table with columns:
     - Waktu (timestamp)
     - Campaign (campaign title)
     - Donor (user who donated)
     - Metode (payment method: QRIS/Kartu Kredit/Gopay/OVO)
     - Jumlah (amount)

### 6. ✅ Campaign Details & Donations
1. Click "Lihat Detail" on any campaign
2. Page should show:
   - [ ] Campaign poster image loading correctly
   - [ ] Campaign title, description, progress bar
   - [ ] Collection status (Terkumpul/Target amount)
   - **For Regular Users:**
     - [ ] Donation form with amount input
     - [ ] NO update kegiatan form
   - **For Admin Users:**
     - [ ] Donation form with amount input
     - [ ] "Update Kegiatan" section showing:
       - [ ] Judul (title) field
       - [ ] Deskripsi (description) field
       - [ ] Foto (photo upload) field ✨ NEW
     - [ ] Previous updates displayed with photos if uploaded

### 7. ✅ Payment Simulation
1. On campaign detail page, enter donation amount (e.g., 100000)
2. Click "Donasi Sekarang" button
3. Choose payment method:
   - [ ] QRIS
   - [ ] Kartu Kredit
   - [ ] Gopay
   - [ ] OVO
4. Verify:
   - [ ] Campaign's "Terkumpul" amount increases
   - [ ] Payment recorded in admin donations list

### 8. ✅ Donation History
**For Regular Users (Profile page):**
- [ ] "Riwayat Donasi" section shows all user's donations
- [ ] List displays: Timestamp - Campaign - Amount - Method
- [ ] Example: "3/24/2025, 10:30:45 AM — Bantu Korban Banjir — Rp 100,000 — QRIS"

**For Admin Users:**
- [ ] Donation history section should be **HIDDEN** (not visible in profile)
- [ ] Must use admin dashboard to view all donations

### 9. ✅ Update Kegiatan (Admin Only)
**Access:** Campaign Detail Page → Update Kegiatan Form
1. Log in as admin (mimin123/Admin01)
2. Go to any campaign detail page
3. Fill in update form:
   - [ ] Judul: "Proses Bantuan Dimulai"
   - [ ] Deskripsi: "Tim kami telah mulai distribusi bantuan"
   - [ ] Foto: Upload an image
4. Click "Tambah Update"
5. Verify:
   - [ ] Update appears in "Update Kegiatan" section above the form
   - [ ] Photo displays correctly below update text
   - [ ] Timestamp shows correctly

### 10. ✅ Password Security
- [ ] Login attempts with wrong password should fail
- [ ] Passwords are hashed in database (bcryptjs)
- [ ] Test with both user and admin accounts

### 11. ✅ Logout
- [ ] Click "Logout" button
- [ ] Should redirect to login page
- [ ] Token removed from localStorage
- [ ] Subsequent page reload asks to login again

---

## Database Verification

To verify campaign images are loading correctly, check MongoDB:

```javascript
// Connect to MongoDB and run:
db.campaigns.find().pretty()

// Should see imageUrl like: "banjir.jpg", "beasiswa.jpg", etc.
// Frontend will prepend "/frontend/posters/" to relative paths
```

---

## Common Issues & Solutions

### Images Not Loading
- **Problem:** Campaign posters show broken image icon
- **Solution:** 
  - Verify imageUrl in MongoDB is just filename (e.g., "banjir.jpg")
  - Frontend auto-prepends `/frontend/posters/` to relative paths
  - Check browser console for exact image URL being requested

### Search Bar Not Visible
- **Problem:** Search bar hidden at top of page
- **Solution:** Header layout uses flex with proper gap. If hidden:
  - Clear browser cache (Ctrl+F5)
  - Check browser's Developer Tools → Elements to see if search input has `display: none`

### Admin Not Redirecting to Dashboard
- **Problem:** Admin user sees homepage instead of admin dashboard
- **Solution:**
  - Check browser console for JavaScript errors
  - Verify user role in localStorage after login
  - Check auth middleware is returning `user.role === 'admin'` correctly

### Profile Picture Not Uploading
- **Problem:** Photo upload fails silently
- **Solution:**
  - Check `/uploads` folder exists
  - Verify multer middleware is configured
  - Check browser console for upload errors
  - Ensure profile picture input has `accept="image/*"`

---

## Test Scenarios

### Scenario 1: New User Experience
1. Open `http://localhost:5000`
2. Browse campaigns with search and filters
3. Click campaign → See details
4. Try to donate (will need to login first)
5. Login as new user
6. Complete donation
7. Check profile → See donation in history

### Scenario 2: Admin Campaign Management
1. Login as admin
2. Should redirect to admin dashboard
3. View all campaigns
4. Click campaign → See details
5. Add update with photo
6. See update appear immediately with photo
7. Check admin donations view
8. Verify your donation appears in the list

### Scenario 3: Category Filtering
1. Open homepage
2. Click "Donasi" filter → See only donasi category campaigns
3. Click "Zakat" filter → See only zakat category campaigns
4. Click "Semua" filter → See all campaigns
5. Try search while filtered → Filter stays active

---

## Performance Notes
- Campaigns load from MongoDB (currently showing active campaigns only)
- Images served from `/frontend/posters/` directory
- File uploads go to `/uploads/` directory
- All authenticated endpoints require valid JWT token

---

## Next Steps if Tests Fail
1. Check server logs in terminal (look for errors)
2. Open browser DevTools (F12) and check:
   - Console tab for JavaScript errors
   - Network tab to see API requests/responses
   - Application tab to verify localStorage has token/user data
3. Check MongoDB connection: Should see "Mongoose default connection is open" in server logs
4. Verify campaign images exist: `c:\Users\user\Documents\pi\project\Web-Pi-main\backend-pradipa\frontend\posters\`
5. Check uploads folder: `c:\Users\user\Documents\pi\project\Web-Pi-main\backend-pradipa\uploads\`

---

## File Changes Made in This Session

### Frontend Files
- ✅ `frontend/index.html` - Header layout fix, search bar, category filters, image path handling
- ✅ `profile.html` - Added fullName field, hide donation history for admin
- ✅ `campaign-detail.html` - Image path handling, update kegiatan with photo upload
- ✅ `frontend/admin.html` - Donations view (already updated)

### Backend Files
- ✅ `models/campaign.model.js` - Added category enum, photo field to updates
- ✅ `backend/controllers/campaign.controller.js` - Photo upload in updates
- ✅ `routes/campaign.routes.js` - Added authentication and upload middleware to updates route
- ✅ `middleware/auth.middleware.js` - Fixed token extraction
- ✅ `login/Admin/admin.controller.js` - Admin login and donations view
- ✅ `login/User/user.controller.js` - User profile and donations
- ✅ `connection/connect.js` - MongoDB connection to "donasi" database
- ✅ `scripts/migratePasswords.js` - Password hashing and role normalization (already executed)

### Configuration Files
- ✅ `.env` - DB_URI set to "donasi" database
- ✅ `index.js` - Static file routes for `/uploads` and `/frontend`
- ✅ `package.json` - Start script uses `node` instead of `nodemon`
