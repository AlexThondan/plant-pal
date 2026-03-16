const cron = require('node-cron');
const Notification = require('../models/Notification');
const firebaseAdmin = require('./firebase'); 
const User = require('../models/User');

// Check every hour for pending notifications
cron.schedule('0 * * * *', async () => {
    console.log('Running Notification Cron Job...');
    try {
        const now = new Date();
        const pendingNotifications = await Notification.find({
            scheduledTime: { $lte: now },
            isSent: false
        }).populate('plantId');

        for (let notif of pendingNotifications) {
            const user = await User.findById(notif.userId);
            
            if (user && user.firebaseUid) {
                // In a real app, you would send a FCM message here using the device token,
                // not just firebaseUid. E.g., admin.messaging().sendToDevice(...)
                console.log(`[FCM MOCK] Sending push notification to User ID: ${user._id} for Plant: ${notif.plantId.name} | Task: ${notif.type}`);
            }

            notif.isSent = true;
            await notif.save();
        }
    } catch (error) {
        console.error('Error processing cron job notifications', error);
    }
});
