// backend/src/services/ipfs.js
const fs = require('fs');
const crypto = require('crypto');

let useInfura = false;
let ipfs;
if (process.env.INFURA_PROJECT_ID && process.env.INFURA_PROJECT_SECRET && process.env.IPFS_API) {
  try {
    // lazy require to avoid ESM issues when not used
    const { create } = require('ipfs-http-client');
    const auth = 'Basic ' + Buffer.from(process.env.INFURA_PROJECT_ID + ':' + process.env.INFURA_PROJECT_SECRET).toString('base64');
    ipfs = create({
      url: process.env.IPFS_API,
      headers: { authorization: auth }
    });
    useInfura = true;
    console.log('IPFS: using Infura/API at', process.env.IPFS_API);
  } catch (err) {
    console.warn('IPFS: failed to initialize Infura client, falling back to mock. Error:', err.message);
    useInfura = false;
  }
} else {
  console.log('IPFS: INFURA credentials not provided — using mock CID fallback for demo.');
}

async function uploadFiles(files, metadata = {}) {
  // If Infura / real IPFS available, upload; else return deterministic mock CID
  if (useInfura && ipfs) {
    const dir = [];
    for (const f of files) {
      const content = fs.readFileSync(f.path);
      dir.push({ path: f.originalname, content });
    }
    dir.push({
      path: 'metadata.json',
      content: Buffer.from(JSON.stringify(metadata, null, 2))
    });

    const result = [];
    for await (const file of ipfs.addAll(dir, { wrapWithDirectory: true })) {
      result.push(file);
    }
    const root = result[result.length - 1];
    return root.cid.toString();
  } else {
    // create a deterministic mock CID (sha256 hash) from filenames + metadata + file sizes
    const hash = crypto.createHash('sha256');
    const metaString = JSON.stringify(metadata || {});
    hash.update(metaString);
    for (const f of files) {
      // include file name and size (not content to keep quick)
      const stat = fs.existsSync(f.path) ? fs.statSync(f.path) : { size: 0 };
      hash.update(f.originalname + '|' + stat.size + '|');
    }
    const digest = hash.digest('hex').slice(0, 46); // shorten to look CID-like
    // prefix so it's obvious this is a mock CID
    return 'mockcid-' + digest;
  }
}

module.exports = { uploadFiles };
