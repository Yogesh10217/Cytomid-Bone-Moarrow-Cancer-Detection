"use client";

import { useState } from "react";

export default function ResultsDisplay({ results, loading }) {
  const [error, setError] = useState(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Analyzing image...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        <div className="text-4xl mb-4">❌</div>
        <p>{error}</p>
        <button
          onClick={() => setError(null)}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="text-center py-12 text-gray-500">
        <div className="text-4xl mb-4">📊</div>
        <p>Upload an image to see analysis results</p>
      </div>
    );
  }

  const isAboveThreshold = results.malignancyPercentage > results.threshold;

  return (
    <div className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">Classification</h3>
        <p className={`text-xl font-bold ${results.classification === "Cancerous" ? "text-red-600" : "text-green-600"}`}>
          {results.classification}
        </p>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">Malignancy Percentage</h3>
        <div className="flex items-center space-x-4">
          <div className="flex-1 bg-gray-200 rounded-full h-4">
            <div
              className={`h-4 rounded-full ${isAboveThreshold ? "bg-red-500" : "bg-green-500"}`}
              style={{ width: `${Math.min(results.malignancyPercentage, 100)}%` }}
            ></div>
          </div>
          <span className="font-bold text-xl">{results.malignancyPercentage}%</span>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">Clinical Threshold Comparison</h3>
        <div className="flex justify-between items-center">
          <span>Threshold: {results.threshold}%</span>
          <span className={`font-bold ${isAboveThreshold ? "text-red-600" : "text-green-600"}`}>
            {isAboveThreshold ? "Above Threshold" : "Below Threshold"}
          </span>
        </div>
      </div>

      <div className={`p-4 rounded-lg ${isAboveThreshold ? "bg-red-50 border border-red-200" : "bg-green-50 border border-green-200"}`}>
        <h3 className="font-semibold text-lg mb-2">Status</h3>
        <p className={`text-lg ${isAboveThreshold ? "text-red-700" : "text-green-700"}`}>
          {results.status}
        </p>
      </div>

      <div className="text-sm text-gray-600">
        <p><strong>Note:</strong> This analysis is powered by ResNet-50 and ViT models trained on the TCIA Bone-Marrow-Cytomorphology dataset. Consult with a medical professional for final diagnosis.</p>
      </div>
    </div>
  );
}
