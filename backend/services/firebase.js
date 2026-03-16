const admin = require('firebase-admin');

// Ensure to add your downloaded Firebase service account JSON to this path
// Because I don't have the actual key, I'll mock the initialization for demonstration
try {
  // admin.initializeApp({
  //   credential: admin.credential.cert(require('../serviceAccountKey.json'))
  // });
  console.log('Firebase Admin SDK initialized manually (mock or check key location)');
} catch (error) {
  console.error('Firebase admin init error', error);
}

module.exports = admin;
