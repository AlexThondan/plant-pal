# PlantPal – Smart Home Plant Care Assistant

PlantPal is a complete production-ready mobile application that helps users manage and care for their indoor plants. It features tracking watering schedules, reminders, plant health monitoring, and AI-based plant identification and disease detection.

## Tech Stack
- **Frontend**: React Native, Expo, Redux Toolkit, React Navigation
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Services**: Node Cron (for notifications schedule simulation), Mock Firebase setup

## Project Structure
```text
.
├── backend
│   ├── models/           # Mongoose schemas (User, Plant, CareLog, Notification)
│   ├── routes/           # Express routes (auth, plants, carelogs, ai, notifications)
│   ├── middlewares/      # Express middlewares (JWT auth)
│   ├── services/         # Cron jobs and Firebase setup
│   ├── server.js         # Entry point for the backend API
│   └── .env              # Environment config for backend (DO NOT COMMIT real keys)
└── frontend
    ├── App.js            # Entry point for the Expo app
    └── src/
        ├── navigation/   # Stack and Tab Navigation config
        ├── screens/      # React Native Screens (Login, Home, PlantDetail, etc.)
        └── store/        # Redux store and slices (auth, plants)
```

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on standard port (27017) or update `.env` with cloud URI
- Expo CLI or Expo Go app on your physical device to test the frontend

### 1. Setup Backend
```bash
cd backend
npm install
```

Create `.env` file in the `backend` folder (already scaffolded):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/plantpal
JWT_SECRET=your_jwt_secret_key
PLANT_ID_API_KEY=your_plant_id_api_key
```

Run Backend Server
```bash
node server.js
```
The server will start at `http://localhost:5000`

### 2. Setup Frontend
```bash
cd frontend
npm install
```
Start Expo Development Server
```bash
npx expo start
```
Scan the QR code with the Expo Go app on your iOS or Android device. Or hit `i` to run in iOS Simulator, `a` for Android Emulator.

## Example API Requests

**1. Authentication:**
- `POST /auth/signup`
  `{ "email": "test@test.com", "password": "pass" }`
- `POST /auth/login`
  `{ "email": "test@test.com", "password": "pass" }`

**2. Plants:**
- `POST /plants`
  Header: `Authorization: Bearer <TOKEN>`
  `{ "name": "Monstera", "species": "M. deliciosa", "wateringFrequency": 7, "fertilizerFrequency": 30 }`
- `GET /plants`
  Header: `Authorization: Bearer <TOKEN>`

**3. AI Scan:**
- `POST /ai/identifyPlant`
  Header: `Authorization: Bearer <TOKEN>`
  Content-Type: `multipart/form-data` -> Send an image file to trigger the mock AI.

## Testing Steps
1. Launch the backend server, make sure MongoDB connection is successful.
2. Launch the frontend React Native app via Expo.
3. Once the app loads, create an account on the "Sign Up" screen. Test logging out and logging back in.
4. On the Home Dashboard, click the "+" button to add a new plant. Fill in the required details and save.
5. You should be navigated back to Home where your plant appears.
6. Click on the added plant to view its Care Details structure. Click the "Water" or "Fertilize" quick action buttons, ensuring care logs increment.
7. Navigate to the "Scan" tab. Either snap a photo using "Camera" or select from "Gallery". Tap "Scan with AI". The mocking backend logic will process it for 1.5 seconds and return disease or identity details based on the toggle.

## Advanced Features & Mocking Note
- **Cron Jobs:** `services/cronJobs.js` has a running cron task firing every hour, scanning the `Notification` collection and dispatching mocked Push Notification console logs for users based on triggers.
- **Firebase/AI Model:** Actual device push notifications and Vision AI inferences require valid paid keys to initialize. Thus, these processes are mocked in their respective backend routes logic (`routes/ai.js`, `services/firebase.js`).
