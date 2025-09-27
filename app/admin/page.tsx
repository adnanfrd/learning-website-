"use client";

import { useEffect, useState } from "react";

type QuizItem = {
  id: string;
  type: string;
  text?: string;
  title?: string;
  options?: string[];
};

type QuizStep = {
  id: string;
  items: QuizItem[];
};

export default function QuizAdminPage() {
  const [steps, setSteps] = useState<QuizStep[]>([]);
  const [loading, setLoading] = useState(false);
  const [newStep, setNewStep] = useState({ id: "", items: [] as QuizItem[] });

  // Load quiz steps from API
  useEffect(() => {
    fetchSteps();
  }, []);

  async function fetchSteps() {
    setLoading(true);
    try {
      const res = await fetch("/api/quiz/steps");
      const data = await res.json();
      setSteps(data);
    } catch (err) {
      console.error("Failed to fetch steps", err);
    } finally {
      setLoading(false);
    }
  }

  // Create step
  async function addStep() {
    try {
      const res = await fetch("/api/quiz/steps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStep),
      });
      if (res.ok) {
        fetchSteps();
        setNewStep({ id: "", items: [] });
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Update step
  async function updateStep(step: QuizStep) {
    try {
      const res = await fetch(`/api/quiz/steps/${step.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(step),
      });
      if (res.ok) {
        fetchSteps();
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Delete step
  async function deleteStep(id: string) {
    try {
      const res = await fetch(`/api/quiz/steps/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchSteps();
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Quiz Steps Admin</h1>

      {/* Add Step Form */}
      <div className="border p-4 rounded mb-6">
        <h2 className="font-semibold mb-2">Add New Step</h2>
        <input
          type="text"
          placeholder="Step ID"
          className="border p-2 w-full mb-2"
          value={newStep.id}
          onChange={(e) => setNewStep({ ...newStep, id: e.target.value })}
        />
        <button
          onClick={addStep}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Step
        </button>
      </div>

      {/* Steps List */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        steps.map((step) => (
          <div
            key={step.id}
            className="border p-4 rounded mb-4 bg-gray-50 shadow-sm"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold">{step.id}</h3>
              <div className="space-x-2">
                <button
                  onClick={() => updateStep(step)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded"
                >
                  Update
                </button>
                <button
                  onClick={() => deleteStep(step.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>

            {/* Items inside step */}
            {step.items.length > 0 ? (
              <ul className="list-disc pl-6">
                {step.items.map((item) => (
                  <li key={item.id}>
                    <strong>{item.type}</strong>:{" "}
                    {item.text || item.title || "No text"}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No items in this step</p>
            )}
          </div>
        ))
      )}
    </div>
  );
}
