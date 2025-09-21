const express = require('express');
const router = express.Router();
const multer = require('multer');
const ipfsService = require('../services/ipfs');

const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.array('files', 10), async (req, res) => {
  try {
    const metadata = req.body.metadata ? JSON.parse(req.body.metadata) : {};
    const cid = await ipfsService.uploadFiles(req.files, metadata);
    res.json({ success: true, cid, metadata });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: String(err) });
  }
});

module.exports = router;
