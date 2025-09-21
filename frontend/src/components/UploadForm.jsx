// frontend/src/components/UploadForm.jsx
import React, { useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function UploadForm() {
  const [files, setFiles] = useState([]);
  const [site, setSite] = useState("");
  const [cid, setCid] = useState(null);
  const [mintResult, setMintResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setMintResult(null);
    setCid(null);

    if (!site) {
      setMessage({ type: "error", text: "Please enter a site name." });
      setLoading(false);
      return;
    }
    if (!files.length) {
      setMessage({ type: "error", text: "Please choose at least one file." });
      setLoading(false);
      return;
    }

    try {
      const fd = new FormData();
      for (const f of files) fd.append("files", f);
      fd.append("metadata", JSON.stringify({ site, uploader: "demo", date: new Date().toISOString() }));

      const res = await axios.post(`${API}/api/projects/upload`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 120000,
      });

      setCid(res.data.cid);
      setMessage({ type: "success", text: "Uploaded! IPFS CID created." });
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Upload failed: " + (err?.response?.data?.error || err.message) });
    } finally {
      setLoading(false);
    }
  };

  const onMint = async () => {
    if (!cid) return;
    setLoading(true);
    setMessage(null);
    try {
      const res = await axios.post(`${API}/api/chain/mock-mint`, { cid, projectId: "demo-1" }, { timeout: 120000 });
      setMintResult(res.data);
      setMessage({ type: "success", text: "Mint simulated successfully." });
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Mint failed: " + err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-root">
      <div className="card">
        <h1 className="title">🌿 BlueCarbon Demo</h1>
        <p className="subtitle">Upload evidence → IPFS CID → (simulated) mint</p>

        <form onSubmit={onSubmit} className="form">
          <input
            className="input"
            placeholder="Site name (e.g., Kovalam Plot A)"
            value={site}
            onChange={(e) => setSite(e.target.value)}
            disabled={loading}
          />

          <input
            className="file"
            type="file"
            multiple
            onChange={(e) => setFiles(Array.from(e.target.files))}
            disabled={loading}
          />

          <div className="buttons">
            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? "Uploading..." : "Upload to IPFS"}
            </button>
            <button
              type="button"
              className="btn outline"
              onClick={() => {
                setFiles([]);
                setCid(null);
                setMintResult(null);
                setMessage(null);
                setSite("");
              }}
              disabled={loading}
            >
              Reset
            </button>
          </div>
        </form>

        {message && (
          <div className={`alert ${message.type === "error" ? "err" : "ok"}`}>
            {message.text}
          </div>
        )}

        {cid && (
          <div className="cid-row">
            <strong>IPFS CID:</strong>{" "}
            <a href={`https://ipfs.io/ipfs/${cid}`} target="_blank" rel="noreferrer" className="link">
              {cid}
            </a>
            <button className="btn small" onClick={onMint} disabled={loading} style={{ marginLeft: 12 }}>
              {loading ? "Minting..." : "Simulate Approve & Mint"}
            </button>
          </div>
        )}

        <div className="response">
          <h3>Response</h3>
          <pre>{JSON.stringify(mintResult || (cid ? { cid } : {}), null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}
