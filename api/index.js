// api/index.js

const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());

// قاعدة بيانات مؤقتة
const userVerificationCodes = {};
const agencyData = {
    // يمكنك إضافة بيانات الوكالة هنا
    // مثال:
    // 'user-id-123': { agencyCode: 'ABC456', password: 'xyz' },
};

// مسار لإنشاء رمز التحقق
app.post('/api/generate-code', (req, res) => {
    const { userId } = req.body;
    if (!userId) {
        return res.status(400).send({ message: 'User ID is required.' });
    }
    const code = Math.floor(10000 + Math.random() * 90000);
    userVerificationCodes[userId] = code;
    console.log(`Code for user ${userId} is: ${code}.`);
    res.status(200).send({ message: 'Code generated successfully.' });
});

// مسار للتحقق من الرمز
app.post('/api/verify-code', (req, res) => {
    const { userId, code } = req.body;
    if (!userId || !code) {
        return res.status(400).send({ message: 'User ID and code are required.' });
    }
    if (userVerificationCodes[userId] && userVerificationCodes[userId] == code) {
        delete userVerificationCodes[userId];
        const userAgencyInfo = agencyData[userId];
        if (userAgencyInfo) {
             console.log(`User ${userId} successfully verified. Agency code: ${userAgencyInfo.agencyCode}, password: ${userAgencyInfo.password}`);
        }
        return res.status(200).send({ success: true, message: 'Verification successful.' });
    } else {
        return res.status(401).send({ success: false, message: 'Invalid code.' });
    }
});

// بدلاً من تشغيل الخادم، نقوم بتصدير التطبيق
// هذا هو الفرق الرئيسي ليعمل على Vercel
module.exports = app;