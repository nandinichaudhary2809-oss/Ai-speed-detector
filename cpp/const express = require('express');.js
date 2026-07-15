const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.static('public'));  // serve frontend files

app.post('/detect', upload.single('frame'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  // Random speed (demo purpose)
  const speed = (Math.random() * 100).toFixed(2);

  // Delete uploaded file (optional)
  fs.unlink(req.file.path, () => {});

  res.json({ speed: speed, unit: "km/h" });
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));