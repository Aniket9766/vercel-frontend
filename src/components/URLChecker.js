import React, { useState } from "react";
import axios from "axios";

function URLChecker() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setUrl(e.target.value);
    setError("");
  };

  const handleCheckURL = async (e) => {
    e.preventDefault();

    // Validate input
    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }

    setLoading(true);
    setResult(null);
    setError("");

    try {
      // Call backend API
      const response = await axios.post("/api/analyze", { url });
      setResult(response.data);
    } catch (err) {
      setError("Error analyzing URL. Please try again.");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUrl("");
    setResult(null);
    setError("");
  };

  return (
    <div className="checker-container">
      <div className="checker-card">
        {/* Header */}
        <h1 className="checker-title">🔍 Phishing URL Checker</h1>
        <p className="checker-subtitle">
          Analyze URLs for suspicious characteristics
        </p>

        {/* Input Form */}
        <form onSubmit={handleCheckURL} className="checker-form">
          <input
            type="text"
            className="url-input"
            placeholder="Enter a URL (e.g., https://example.com)"
            value={url}
            onChange={handleInputChange}
            disabled={loading}
          />
          <button type="submit" className="check-button" disabled={loading}>
            {loading ? "Checking..." : "Check URL"}
          </button>
        </form>

        {/* Loading Spinner */}
        {loading && (
          <div className="spinner-container">
            <div className="spinner"></div>
            <p>Analyzing URL...</p>
          </div>
        )}

        {/* Result Display */}
        {result && !loading && (
          <div
            className={`result-container ${result.isPhishing ? "phishing" : "safe"}`}
          >
            <div className="result-header">
              <div className="result-icon">
                {result.isPhishing ? "⚠️" : "✔️"}
              </div>
              <div className="result-status">
                {result.isPhishing ? "Likely Phishing" : "Likely Safe"}
              </div>
            </div>

            {/* Score */}
            <div className="result-score">
              Risk Score: <strong>{result.score.toFixed(1)}/10</strong>
            </div>

            {/* Rules Triggered */}
            {result.reasons && result.reasons.length > 0 && (
              <div className="result-reasons">
                <h3>Triggered Rules:</h3>
                <ul>
                  {result.reasons.map((reason, index) => (
                    <li key={index}>{reason}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* No Rules Message */}
            {(!result.reasons || result.reasons.length === 0) && (
              <div className="result-reasons">
                <p>✓ No suspicious patterns detected</p>
              </div>
            )}

            {/* Reset Button */}
            <button className="reset-button" onClick={handleReset}>
              Check Another URL
            </button>
          </div>
        )}

        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        {/* Disclaimer */}
        <footer className="disclaimer">
          <p>
            ⚠️ This tool uses basic rule-based checks and may not be 100%
            accurate. Always verify suspicious URLs through other means.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default URLChecker;
