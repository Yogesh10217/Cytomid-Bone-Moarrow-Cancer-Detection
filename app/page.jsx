"use client";

import { useState } from "react";
import FileUpload from "./components/FileUpload";
import ResultsDisplay from "./components/ResultsDisplay";

export default function Home() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (file) => {
    setLoading(true);
    
    setTimeout(() => {
      // Mock results for demo
      setResults({
        classification: "Cancerous",
        malignancyPercentage: 75,
        threshold: 50,
        status: "Potential Cancer Detected"
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Bone Marrow Analysis System</h1>
          <p className="mt-2 text-gray-600">AI-powered diagnosis using ResNet-50 and ViT models</p>
        </div>
      </header>

      <main className="min-h-[66.3vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Upload Marrow Cell Image</h2>
            <FileUpload onUpload={handleUpload} loading={loading} />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Analysis Results</h2>
            <ResultsDisplay results={results} loading={loading} />
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center">© 2024 Bone Marrow Analysis System. Powered by AI for accurate diagnosis.</p>
        </div>
      </footer>
    </div>
  );
}
