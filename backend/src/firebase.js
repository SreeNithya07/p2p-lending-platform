const admin = require('firebase-admin');
const path = require('path');

const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || '';

if (serviceAccountPath) {
  // load service account JSON by path
  const fullPath = path.isAbsolute(serviceAccountPath) ? serviceAccountPath : path.join(process.cwd(), serviceAccountPath);
  try {
    const serviceAccount = require(fullPath);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log('Firebase Admin initialized with service account');
  } catch (err) {
    console.warn('Firebase service account not found, using MongoDB only:', err.message);
  }
} else {
  console.warn('FIREBASE_SERVICE_ACCOUNT_PATH not set, using MongoDB only');
}

let db = null;
try {
  db = admin.firestore();
} catch (err) {
  console.warn('Firestore not available, using MongoDB models instead');
  db = null;
}

module.exports = { admin, db };

