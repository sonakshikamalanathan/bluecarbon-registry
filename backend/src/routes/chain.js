const express = require('express');
const router = express.Router();

router.post('/mock-mint', async (req, res) => {
  const { cid, projectId } = req.body || {};
  const fakeTx = '0x' + Math.random().toString(16).slice(2, 18).padEnd(64, 'a');
  const tokenId = Math.floor(Math.random() * 1000000);
  return res.json({ success: true, txHash: fakeTx, tokenId, cid, projectId });
});

module.exports = router;
