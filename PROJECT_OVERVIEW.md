# BarPrep Daily App - Development Handoff to Cursor

## 📱 App Overview & Purpose

**BarPrep Daily** is a comprehensive bar exam preparation mobile app (React Native/Expo) with web admin panel. The core concept is daily legal rule delivery with gamification, premium trial flows, and comprehensive practice features.

### Key Value Proposition
- **Daily Rule Delivery**: One legal rule per day with practice questions
- **Freemium Model**: 3 free rules → trial paywall → $99 lifetime or $9.99/month
- **Comprehensive Practice**: MBE questions, essays, weekend drills, legal research
- **Progress Tracking**: Streaks, achievements, personalized learning paths

---

## 🏗️ Current Architecture & Code Structure

### **Frontend (Mobile - React Native/Expo)**
```unknown
/apps/mobile/src/
├── app/                          # Expo Router pages
│   ├── (tabs)/                   # Main navigation
│   │   ├── today.jsx            # Daily rule delivery
│   │   ├── progress.jsx         # User stats & achievements  
│   │   ├── research.jsx         # Legal research (premium)
│   │   ├── quiz.jsx             # Practice quizzes
│   │   ├── archive.jsx          # Past rules (premium)
│   │   └── settings.jsx         # User preferences
│   ├── onboarding.jsx           # User setup flow
│   ├── trial.jsx                # Trial conversion page ✨ NEW
│   ├── premium.jsx              # Subscription management
│   ├── bar-exam-practice.jsx    # MBE/Essay practice
│   └── weekend-drill.jsx        # Weekend practice sessions
├── components/                   # Reusable UI components
├── utils/                        # Hooks & utilities
│   ├── auth/                    # Authentication hooks
│   ├── useTrialManager.js       # Trial state management ✨ NEW
│   └── [feature]/               # Feature-specific hooks
```
### **Backend (Node.js/Next.js API)**
```unknown
/apps/web/src/app/api/
├── auth/                        # Authentication endpoints
├── user/                        # User management
│   ├── settings/               # User preferences
│   ├── progress/               # Learning analytics
│   └── daily-rule/             # Daily rule assignment
├── rules/                       # Legal rules CRUD
├── bar-exam-questions/          # Practice questions
├── stripe-checkout/             # Payment processing ✨ UPDATED
├── weekend-drills/              # Weekend practice
├── research/                    # Legal research API
└── admin/                       # Content management
```
### **Database (PostgreSQL)**
```sql
-- Core Tables
├── auth_users, auth_accounts, auth_sessions  # NextAuth tables
├── user_settings                             # User preferences & premium status
├── subscriptions                             # Trial/premium tracking ✨ UPDATED
├── rules                                     # Legal rules content
├── bar_exam_questions                        # Practice questions  
├── user_progress                             # Learning analytics
├── daily_rules                               # Daily assignments
├── weekend_drills                            # Practice sessions
└── [additional tables for features]
```
---

## ✅ Completed Features & Recent Updates

### **🆕 Recently Implemented Trial Flow**
1. **Trial Page** (`/trial.jsx`) - Conversion-optimized landing page
2. **Trial Manager** (`useTrialManager.js`) - State management for trials
3. **3-Rule Paywall** - Shows trial after viewing 3 free rules
4. **Premium Feature Blocking** - Research, weekend drills, bar exam questions
5. **Trial Status Components** - UI elements showing trial state
6. **Backend Trial Support** - API endpoints for trial activation

### **📱 Core Mobile Features**
- ✅ **Authentication** - NextAuth with Google/credentials
- ✅ **Daily Rule Delivery** - Assigned rules with questions
- ✅ **Progress Tracking** - Streaks, correct answers, time spent
- ✅ **Onboarding Flow** - Multi-step user setup
- ✅ **Premium Subscription UI** - Stripe integration frontend
- ✅ **Practice Features** - Weekend drills, bar exam questions
- ✅ **Legal Research** - Google integration for case law
- ✅ **Audio Features** - Text-to-speech, voice notes

### **⚙️ Admin Features**
- ✅ **Content Management** - Rules and questions CRUD
- ✅ **AI Content Generation** - Automated rule creation
- ✅ **User Analytics** - Usage statistics and progress
- ✅ **Bulk Import** - CSV/JSON content import

---

## ✅ Recently Resolved Issues

### **1. Authentication System Fixed** ✅
**Previous Problem**: Authentication system was broken with import errors and API route issues.
**Solution Implemented**:
- Fixed `@auth/create` configuration and environment variable loading
- Resolved API route registration issues (404 errors)
- Implemented direct auth API routes in Hono server
- Created working sign-in/sign-up pages with proper authentication flow
- Fixed syntax errors in daily-rule API endpoint

**Current Status**: Authentication system is fully functional with working API endpoints and web pages.

### **2. Web App Development** ✅
**Previous Problem**: Web app was basic and not representative of mobile app features.
**Solution Implemented**:
- Created comprehensive landing page showcasing all mobile app features
- Built professional sign-in and sign-up pages matching mobile app design
- Implemented proper authentication flow with demo credentials
- Added professional branding and testimonials for Stripe approval
- Created feature showcase with all 6 major app features

**Current Status**: Web app is professional and ready for Stripe approval, showcasing all mobile app features.

### **3. Mobile App Dependencies Fixed** ✅
**Previous Problem**: Mobile app had dependency issues and connection errors.
**Solution Implemented**:
- Installed missing peer dependencies (expo-asset, expo-file-system)
- Updated all outdated Expo packages to compatible versions
- Fixed port conflicts and Metro bundler issues
- Successfully started mobile development server

**Current Status**: Mobile app is running successfully on port 8081 with Metro bundler.

## 🚨 Remaining Critical Issues to Resolve

### **1. Authentication Integration Disconnect**
**Problem**: Authentication works in isolation but doesn't properly connect to the rest of the app features.

**Symptoms**:
- Users can sign in but app doesn't recognize their authenticated state
- API endpoints return 401 even with valid sessions  
- User data not properly linked between auth tables and app features
- `useUser()` hook not returning user data consistently

**Required Fixes**:
```javascript
// Current auth flow issues:
// 1. Session not persisting across app navigation
// 2. User ID not properly passed to API endpoints  
// 3. Auth middleware not working on protected routes
// 4. AsyncStorage auth state out of sync with server
```
### **2. Database Connection & API Issues**
**Problem**: API endpoints work individually but database transactions and connections are unreliable.

**Symptoms**:
- Intermittent database connection errors
- API endpoints sometimes return empty results
- Transaction failures when creating related records
- Foreign key constraint errors

**Required Fixes**:
```sql
-- Database connection issues:
-- 1. Connection pooling not properly configured
-- 2. SQL queries need proper error handling
-- 3. Foreign key relationships need validation
-- 4. Database migrations/schema sync issues
```
### **3. User Data Flow Breakdown**
**Problem**: User data doesn't flow properly from auth → settings → app features.

**Current Broken Flow**:
```unknown
Auth Sign In → ❌ User Settings Creation → ❌ Feature Access → ❌ Progress Tracking
```
**Required Working Flow**:
```unknown
Auth Sign In → ✅ Auto-create user_settings → ✅ Link to subscriptions → ✅ Enable features
```
### **4. Premium Status Sync Issues**
**Problem**: Premium status not properly synced between:
- Database `user_settings.is_premium`
- Database `subscriptions` table  
- Mobile app `AsyncStorage`
- API endpoint responses

---

## 🚀 Current Development Status

### **✅ Working Systems**
- **Web App**: Fully functional with professional landing page, sign-in/sign-up, and authentication
- **Mobile App**: Development server running successfully on port 8081
- **Authentication API**: Working endpoints for sign-in, sign-up, and session management
- **Database**: Connected and accessible via API endpoints

### **🔄 In Progress**
- **Mobile-Web Integration**: Mobile app needs to connect to web authentication system
- **User Data Flow**: Need to complete auth → user_settings → app features connection

### **📱 Development Environment**
- **Web App**: `http://localhost:4001` (Professional landing page ready for Stripe approval)
- **Mobile App**: `http://localhost:8081` (Metro bundler running, ready for device connection)
- **Database**: PostgreSQL on Neon (connected and working)

---

## 🎯 Priority Development Tasks for Cursor

### **Phase 1: Complete Authentication Integration (Critical)**
1. **Connect Mobile App to Web Auth System**
   - Integrate mobile app with working web authentication
   - Fix `useUser()` hook to work with current auth system
   - Ensure mobile app can authenticate with web API endpoints

2. **Auto-create User Records**
   - On sign-up: create `user_settings` record
   - Link `auth_users.id` to `user_settings.user_id`
   - Handle onboarding data save properly

3. **Fix API Authentication Middleware**
   - Validate sessions on protected endpoints
   - Return proper user context to API functions
   - Handle mobile auth token passing

### **Phase 2: Database & API Stability**
1. **Database Connection Optimization**
   - Configure proper connection pooling
   - Add comprehensive error handling
   - Fix transaction management

2. **API Endpoint Hardening**
   - Add input validation
   - Improve error responses
   - Test all endpoints with real user data

### **Phase 3: Premium Features Integration**
1. **Trial Flow Backend**
   - Complete Stripe webhook integration
   - Fix subscription status updates
   - Sync premium status across all systems

2. **Feature Access Control**
   - Implement proper premium checks
   - Test paywall triggers
   - Validate trial expiration handling

---

## 📋 Testing Checklist for Cursor

### **✅ Completed Tests**
- [x] Web app loads and displays professional landing page
- [x] Web authentication system works (sign-in/sign-up pages)
- [x] API endpoints respond correctly (auth, daily-rule)
- [x] Mobile app development server starts successfully
- [x] Database connection is working

### **🔄 Authentication Flow (In Progress)**
- [ ] Mobile app can authenticate with web API
- [ ] User can sign up and immediately access today's rule
- [ ] User data appears in settings after onboarding
- [ ] API endpoints recognize authenticated user
- [ ] Premium status reflects properly throughout app

### **Core Features (Pending)**
- [ ] Daily rule assignment works for new users
- [ ] Progress tracking saves correctly
- [ ] Trial triggers after 3 rules viewed
- [ ] Premium features block non-premium users

### **Data Persistence (Pending)**
- [ ] User settings save and load properly
- [ ] Progress data survives app restart
- [ ] Premium status syncs between database and mobile

---

## 🔧 Development Environment Setup

I have created a series of secret keys that should allow the app to function properly. They are as follows (ask questions if you are unceratain about their purpose):
NEXT_PUBLIC_CREATE_HOST="www.barprepdaily.co"
EXPO_PUBLIC_HOST="www.barprepdaily.co"
NEXTAUTH_URL="https://www.barprepdaily.co"
NEXTAUTH_SECRET="f61311bbf62cb82e084f3e02670c3e41"
EXPO_PUBLIC_PROJECT_GROUP_ID="barprep-project-123"
EXPO_PUBLIC_BASE_URL="http://localhost:3000" (note: I suspect there may be an error here)
NEXT_PUBLIC_CREATE_BASE_URL="https://www.create.xyz"
NEXT_PUBLIC_PROJECT_GROUP_ID="barprep-project-123"
AUTH_SECRET="FOq2InWYhR3o7Hy0Tsp2wHntgihewUCvnef9wdEQ4OM="
DATABASE_URL="postgresql://neondb_owner:npg_zIaxl1rUYA8e@ep-tiny-frost-adzdp15k.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require"


### **Required Environment Variables**
```bash
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_SECRET="f61311bbf62cb82e084f3e02670c3e41"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."

# Stripe (for payments)
STRIPE_SECRET_KEY="..."
STRIPE_WEBHOOK_SECRET="..."
```
### **Key Files to Focus On**
```unknown
/apps/web/src/auth.js                    # NextAuth configuration
/apps/web/src/app/api/utils/sql.js       # Database connection
/apps/mobile/src/utils/auth/useAuth.js   # Mobile auth hook  
/apps/mobile/src/utils/auth/useUser.js   # User data fetching
/apps/web/src/app/api/user/settings/     # User management APIs


Lastly:
NEVER make UI changes unless I specifically tell you to do so.
```
**The main goal is to create a seamless user experience where authentication "just works" and users can immediately start using all the features we've built. Focus on the auth → database → API → mobile app connection chain.**