# Deployment Notes

## Build Issue Resolution

### Current Build Status

The application has a known build issue related to Turbopack and Firebase initialization during static generation. This is expected behavior when Firebase is not configured with valid credentials during build time.

### Solutions

#### Option 1: Use Development Mode (Recommended for Development)
```bash
npm run dev
```
This works perfectly as Firebase initializes at runtime with proper environment variables.

#### Option 2: Configure Firebase Before Building
1. Set up a Firebase project at https://console.firebase.google.com
2. Add all required environment variables to `.env`:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_actual_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_actual_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_actual_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_actual_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_actual_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_actual_measurement_id
GEMINI_API_KEY=your_gemini_key
```

3. Run build:
```bash
npm run build
```

#### Option 3: Deploy to Vercel/Firebase (Recommended for Production)
The application is designed to work perfectly when deployed to:
- **Vercel**: Automatic environment variable handling
- **Firebase Hosting**: Native Firebase integration

Configure environment variables in the deployment platform and the build will succeed.

## Environment Variables Required

### Firebase (Required)
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

### AI Features (Required for AI)
- `GEMINI_API_KEY`

### Optional
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` (for analytics)
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (for payments)
- `STRIPE_SECRET_KEY` (for payments)

## Firebase Setup Steps

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com
   - Create a new project
   - Enable Google Analytics (optional)

2. **Enable Authentication**
   - Go to Authentication > Sign-in method
   - Enable Email/Password
   - Enable Google (optional)

3. **Create Firestore Database**
   - Go to Firestore Database
   - Create database in production mode
   - Set up security rules (see below)

4. **Enable Storage**
   - Go to Storage
   - Get started with default rules

5. **Get Configuration**
   - Go to Project Settings
   - Copy web app configuration
   - Add to `.env` file

## Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products - read by all, write by admin
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'super_admin'];
    }

    // Orders - read/write by owner or admin
    match /orders/{orderId} {
      allow read: if request.auth != null &&
        (resource.data.userId == request.auth.uid ||
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'super_admin']);
      allow create: if request.auth != null;
      allow update: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'super_admin'];
    }

    // Users - read/write own data
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
      allow update: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'super_admin'];
    }

    // Newsletter - read by admin, create by anyone
    match /newsletter_subscribers/{subscriberId} {
      allow read: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'super_admin'];
      allow create: if true;
      allow update: if true;
    }

    // Analytics - read/write by admin
    match /analytics/{docId} {
      allow read, write: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'super_admin'];
    }

    match /product_analytics/{docId} {
      allow read, write: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'super_admin'];
      allow create: if true;
      allow update: if true;
    }
  }
}
```

## Initial Data Setup

After Firebase is configured, you need to:

1. **Create Admin User**
   - Sign up through the app
   - Manually update user role in Firestore to 'admin'

2. **Add Initial Products**
   - Use the admin dashboard at `/admin-craft-trap`
   - Or import products via Firestore console

## Deployment Checklist

- [ ] Firebase project created
- [ ] Authentication enabled
- [ ] Firestore database created
- [ ] Security rules configured
- [ ] Environment variables set
- [ ] Initial admin user created
- [ ] Products added to database
- [ ] Test checkout flow
- [ ] Stripe configured (if using)
- [ ] Analytics verified

## Known Limitations

1. **Build Time**: Requires valid Firebase credentials for production build
2. **Admin Auth**: Simple password-based (enhance for production)
3. **Stripe**: Integration ready but requires webhook setup
4. **Email**: Service needs to be implemented
5. **Image Upload**: Currently uses URLs, needs upload implementation

## Production Recommendations

1. **Security**
   - Implement proper Firebase authentication for admin
   - Set up rate limiting
   - Enable reCAPTCHA for forms
   - Implement CSRF tokens

2. **Performance**
   - Enable Firestore caching
   - Implement Redis for session management
   - Add CDN for images
   - Enable Next.js ISR for product pages

3. **Monitoring**
   - Set up Firebase Performance Monitoring
   - Enable Error tracking (Sentry)
   - Configure Analytics dashboards
   - Set up uptime monitoring

4. **Payments**
   - Complete Stripe webhook handlers
   - Implement payment retry logic
   - Add refund workflows
   - Set up payment notifications

5. **Email**
   - Integrate SendGrid/Mailgun
   - Create email templates
   - Set up order confirmations
   - Configure newsletter campaigns

## Support

For issues:
1. Check browser console for errors
2. Verify environment variables
3. Check Firebase console for database issues
4. Review security rules
5. Test authentication flow

## Success Metrics

The application is fully functional when:
- ✅ Users can browse products
- ✅ Cart functionality works
- ✅ Checkout completes orders
- ✅ Admin can manage products
- ✅ Analytics track user behavior
- ✅ Newsletter subscriptions work
- ✅ Firebase authentication works
