const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Temporary storage for verification codes
const verificationCodes = {};

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// API endpoint to generate a verification code
app.post('/api/generate-code', (req, res) => {
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'User ID is required.' });
  }

  // Generate a random 5-digit code
  const code = Math.floor(10000 + Math.random() * 90000);

  // Store the code with a 15-minute expiration time
  verificationCodes[userId] = {
    code,
    expiresAt: Date.now() + 15 * 60 * 1000, // 15 minutes in milliseconds
  };

  console.log(`Code generated for user ${userId}: ${code}`); // Temporarily added for testing

  res.status(200).json({ message: 'Code generated successfully.' });
});

// API endpoint to verify the code
app.post('/api/verify-code', (req, res) => {
  const { userId, code } = req.body;

  if (!userId || !code) {
    return res.status(400).json({ error: 'User ID and code are required.' });
  }

  const storedCodeData = verificationCodes[userId];

  if (!storedCodeData || storedCodeData.code !== parseInt(code, 10)) {
    return res.status(400).json({ error: 'Invalid code.' });
  }

  if (Date.now() > storedCodeData.expiresAt) {
    return res.status(400).json({ error: 'Code has expired.' });
  }

  // If code is valid, delete it to prevent reuse
  delete verificationCodes[userId];

  res.status(200).json({ message: 'Code verified successfully.' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});