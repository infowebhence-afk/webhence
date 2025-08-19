# 🔐 Firebase Security Rules Setup Guide

## 📋 Overview
This guide provides comprehensive Firebase security rules for your Webhence website, covering Firestore database and Storage bucket security.

## 🗂️ Collections Covered
- **blogs**: Blog posts management
- **portfolio**: Project portfolio items
- **contacts**: Contact form submissions
- **seo**: SEO metadata management
- **admin_users**: Admin user management (optional)

## 🚀 Implementation Steps

### 1. Deploy Firestore Rules
```bash
# Navigate to your project directory
cd /path/to/your/firebase/project

# Deploy Firestore rules
firebase deploy --only firestore:rules

# Or deploy specific rules file
firebase deploy --only firestore:rules --project your-project-id
```

### 2. Deploy Storage Rules
```bash
# Deploy Storage rules
firebase deploy --only storage:rules

# Or deploy specific rules file
firebase deploy --only storage:rules --project your-project-id
```

### 3. Configure Admin Authentication

#### Option A: Email-based Admin (Recommended for small teams)
1. Update the admin email list in the rules:
```javascript
function isAdmin() {
  return request.auth != null && 
    request.auth.token.email in [
      'admin@webhence.com',        // Replace with your admin email
      'yourname@yourdomain.com'    // Add more admin emails as needed
    ];
}
```

#### Option B: Custom Claims (Recommended for larger teams)
1. Set up custom claims using Firebase Admin SDK:
```javascript
// Server-side code to set admin claims
admin.auth().setCustomUserClaims(uid, { admin: true });
```

2. Update the rules to use custom claims:
```javascript
function isAdmin() {
  return request.auth != null && 
    request.auth.token.admin == true;
}
```

#### Option C: Admin Users Collection
1. Create an `admin_users` collection in Firestore
2. Add documents with admin user IDs
3. Use the collection-based check in rules

## 🔒 Security Features

### Firestore Security
- ✅ **Public Read**: Published blogs, portfolio items, SEO data
- ✅ **Admin Write**: All admin operations require authentication
- ✅ **Contact Forms**: Public can submit, only admins can manage
- ✅ **Data Validation**: Strict validation for all data structures
- ✅ **Field Restrictions**: Prevents unauthorized field modifications

### Storage Security
- ✅ **Public Read**: All uploaded images publicly readable
- ✅ **Admin Write**: Only admins can upload/modify images
- ✅ **File Validation**: Image type and size restrictions
- ✅ **Organized Structure**: Separate folders for each content type

## 📊 Collection Structures

### Blogs Collection
```javascript
{
  title: string (required),
  content: string (required),
  published: boolean (required),
  slug: string (optional),
  excerpt: string (optional),
  keywords: string (optional),
  images: array (optional),
  thumbnailUrl: string (optional),
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Portfolio Collection
```javascript
{
  title: string (required),
  description: string (required),
  category: string (required),
  status: string (completed|in-progress|upcoming),
  featured: boolean (optional),
  technologies: array (optional),
  images: array (optional),
  thumbnailUrl: string (optional),
  projectUrl: string (optional),
  githubUrl: string (optional),
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Contacts Collection
```javascript
{
  name: string (required, max 100 chars),
  email: string (required, 5-100 chars),
  message: string (required, max 2000 chars),
  phone: string (optional, max 20 chars),
  subject: string (optional, max 200 chars),
  services: array (optional),
  status: string (unread|read|replied),
  reply: string (optional),
  createdAt: timestamp,
  updatedAt: timestamp,
  repliedAt: timestamp (optional)
}
```

### SEO Collection
```javascript
{
  type: string (global|page),
  pagePath: string (for page-specific SEO),
  title: string (optional),
  description: string (optional),
  keywords: string (optional),
  canonical: string (optional),
  ogTitle: string (optional),
  ogDescription: string (optional),
  ogImage: string (optional),
  analytics: object (optional),
  schema: object (optional),
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## 🛡️ Security Best Practices

### 1. Admin Authentication
- Use strong passwords for admin accounts
- Enable 2FA for admin accounts
- Regularly rotate admin credentials
- Limit admin email list to necessary personnel

### 2. Data Validation
- All user inputs are validated for type, length, and content
- Prevent XSS and injection attacks through input sanitization
- Enforce required fields and optional field constraints

### 3. Access Control
- Public users can only read published content
- Contact form submissions are write-only for public users
- Admin operations require proper authentication
- Sensitive operations require additional validation

### 4. File Upload Security
- Restrict file types to images only
- Limit file size to prevent abuse (10MB max)
- Organize files in structured folders
- Public read access for SEO and performance

## 🔧 Testing Your Rules

### 1. Firestore Rules Testing
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Test rules locally
firebase emulators:start --only firestore

# Run your application against local emulator
# Check console for any rule violations
```

### 2. Storage Rules Testing
```bash
# Test storage rules
firebase emulators:start --only storage

# Upload test files through your application
# Verify permissions work as expected
```

### 3. Manual Testing Checklist
- [ ] Public users can read published blogs
- [ ] Public users cannot read unpublished blogs
- [ ] Admin users can create/update/delete blogs
- [ ] Contact form submissions work for public users
- [ ] Admin users can manage contact messages
- [ ] Portfolio items are publicly readable
- [ ] Only admins can manage portfolio items
- [ ] SEO data is publicly readable
- [ ] Only admins can manage SEO settings
- [ ] Image uploads work for admins
- [ ] Public users can view uploaded images

## 🚨 Common Issues & Solutions

### Issue 1: Rules not deploying
**Solution**: Check Firebase CLI authentication and project ID
```bash
firebase login
firebase use your-project-id
```

### Issue 2: Admin authentication failing
**Solution**: Verify admin email in rules matches authenticated user email exactly

### Issue 3: Public read access denied
**Solution**: Ensure `published: true` for blogs and proper collection structure

### Issue 4: Image upload failing
**Solution**: Check file size (<10MB) and file type (image formats only)

## 📞 Support

If you encounter issues with these rules:
1. Check Firebase Console > Rules tab for syntax errors
2. Review Firebase Debug logs for permission denials
3. Test with Firebase Emulator for local debugging
4. Ensure your admin authentication setup matches the rules

## 🔄 Updates & Maintenance

### Regular Tasks
- Review admin user list monthly
- Monitor Firebase usage and security alerts
- Update rules when adding new features
- Test rules after any Firebase SDK updates

### Version Control
- Keep rules files in your Git repository
- Document rule changes in commit messages
- Use staging environment for rule testing
- Deploy rules as part of your CI/CD pipeline

---

**⚠️ Important**: Always test rules in a development environment before deploying to production!
