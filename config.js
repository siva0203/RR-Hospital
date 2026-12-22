/* RR Hospital HMS - cloud settings. Keep this file in the same folder as index.html.
   Fill in the values between the quotes, save, and commit to GitHub.
   WARNING: on a public website anyone can read this file. The firebase block is safe to publish.
   Do NOT put the login password or the Drive key here. Type them once in the app instead. */
window.HMS_CONFIG = {
  firebase: {
    apiKey: "AIzaSyC_q6M6hihsV8hCsGtwxeL6QKipHuJijiI",
  authDomain: "rr-hospital.firebaseapp.com",
  projectId: "rr-hospital",
  storageBucket: "rr-hospital.firebasestorage.app",
  messagingSenderId: "220715332395",
  appId: "1:220715332395:web:7e8d799cfd9a92b3434b6e"
  },
  loadDays: 35,      // days of visits, bills and orders kept on every device
  testMode: true,   // true = orange bar to switch users without a password. ONLY for testing, never with real patients
  drive: {
    url: "https://script.google.com/macros/s/AKfycbyWEysw8CY9t-EjxmsGTO0nrZ7O63HkHtQd8NHXx1ctTDlAHZ9FPi3hTCedf14qOfV9/exec",   // leave empty: enter it in Administrator > Settings > Cloud & data
    key: "RRHs5nH9R96QXuFFpvYkdy4wMy9BeauQ"    // leave empty: enter it in Administrator > Settings > Cloud & data
  },
  login: {
    e: "vaworkdesk2026@gmail.com",   // leave empty: each device asks for it once
    p: "Rr@1234"    // leave empty: each device asks for it once
  }
};
