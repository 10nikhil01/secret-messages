import { useState } from "react";

export default function SecretMessages() {
  const [encodeInput, setEncodeInput] = useState("");
  const [decodeInput, setDecodeInput] = useState("");

  const [encodedOutput, setEncodedOutput] = useState("");
  const [decodedOutput, setDecodedOutput] = useState("");

  const [copied, setCopied] = useState("");

  // Encode
  const encodeMessage = () => {
    if (!encodeInput.trim()) {
      setEncodedOutput("⚠️ Please enter text to encode.");
      return;
    }
    const encoded = btoa(encodeInput);
    setEncodedOutput(encoded);
  };

  // Decode
  const decodeMessage = () => {
    try {
      const decoded = atob(decodeInput.trim());
      setDecodedOutput(decoded);
    } catch {
      setDecodedOutput(
        "❌ Invalid encoded text. Please ensure it's valid Base64."
      );
    }
  };

  // Copy (FIXED)
  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      alert("Clipboard access denied.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-blue-100 px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          🔐 Secret Messages – Encode & Decode
        </h1>

        {/* ENCODER */}
        <div>
          <label className="block font-medium mb-2 text-gray-700">
            Enter Text to Encode
          </label>

          <textarea
            rows={4}
            value={encodeInput}
            onChange={(e) => setEncodeInput(e.target.value)}
            placeholder="Type your message here..."
            className="w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={encodeMessage}
            className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Encode Message
          </button>

          {encodedOutput && (
            <div className="mt-4 bg-gray-50 border rounded-lg p-3 text-sm">
              <p className="break-words">
                🔒 <strong>Encoded:</strong> {encodedOutput}
              </p>

              <button
                onClick={() => copyToClipboard(encodedOutput, "encoded")}
                className="mt-2 w-full bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg"
              >
                {copied === "encoded" ? "✅ Copied!" : "Copy Encoded Message"}
              </button>
            </div>
          )}
        </div>

        {/* DECODER */}
        <div className="mt-8">
          <label className="block font-medium mb-2 text-gray-700">
            Paste Encoded Text to Decode
          </label>

          <textarea
            rows={4}
            value={decodeInput}
            onChange={(e) => setDecodeInput(e.target.value)}
            placeholder="Paste encoded text here..."
            className="w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            onClick={decodeMessage}
            className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Decode Message
          </button>

          {decodedOutput && (
            <div className="mt-4 bg-gray-50 border rounded-lg p-3 text-sm">
              <p className="break-words">
                🔓 <strong>Decoded:</strong> {decodedOutput}
              </p>

              {!decodedOutput.startsWith("❌") && (
                <button
                  onClick={() => copyToClipboard(decodedOutput, "decoded")}
                  className="mt-2 w-full bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg"
                >
                  {copied === "decoded" ? "✅ Copied!" : "Copy Decoded Message"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
