
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Predict.css";

const initialData = {
  age: "",
  gender: "Male",
  country: "India",
  academic_level: "Undergraduate",
  most_used_platform: "Instagram",
  purpose_of_use: "Entertainment",
  avg_daily_usage_hours: "",
  daily_unlocks: "",
  study_hours: "",
  physical_activity_hours: "",
  sleep_hours_per_night: "",
  stress_level: "Medium"
};

const fields = [
  {
    name: "age",
    label: "Your Age",
    type: "number",
    placeholder: "Enter your age",
    min: 10,
    max: 100
  },
  {
    name: "gender",
    label: "Gender",
    options: ["Male", "Female"]
  },
  {
    name: "country",
    label: "Country",
    options: [
      "India", "USA", "Canada", "Australia", "UK",
      "Germany", "Mexico", "Turkey", "France", "Other"
    ]
  },
  {
    name: "academic_level",
    label: "Academic Level",
    options: ["High School", "Undergraduate", "Graduate"]
  },
  {
    name: "most_used_platform",
    label: "Most Used Social Platform",
    options: [
      "Facebook", "LinkedIn", "Instagram", "Snapchat",
      "Twitter", "YouTube", "TikTok", "LINE",
      "KakaoTalk", "VKontakte", "WhatsApp", "WeChat"
    ]
  },
  {
    name: "purpose_of_use",
    label: "Purpose of Social Media Use",
    options: [
      "Networking", "Education", "Entertainment", "News"
    ]
  },
  {
    name: "avg_daily_usage_hours",
    label: "Average Daily Screen Time (hours)",
    type: "number",
    placeholder: "Example: 5",
    min: 0,
    max: 24,
    step: "0.1"
  },
  {
    name: "daily_unlocks",
    label: "Daily Phone Unlocks",
    type: "number",
    placeholder: "Example: 80",
    min: 0
  },
  {
    name: "study_hours",
    label: "Daily Study Hours",
    type: "number",
    placeholder: "Example: 4",
    min: 0,
    max: 24,
    step: "0.1"
  },
  {
    name: "physical_activity_hours",
    label: "Daily Physical Activity (hours)",
    type: "number",
    placeholder: "Example: 1",
    min: 0,
    max: 24,
    step: "0.1"
  },
  {
    name: "sleep_hours_per_night",
    label: "Sleep Per Night (hours)",
    type: "number",
    placeholder: "Example: 7",
    min: 0,
    max: 24,
    step: "0.1"
  },
  {
    name: "stress_level",
    label: "Current Stress Level",
    options: ["Low", "Medium", "High", "Very High"]
  }
];

export default function Predict() {
  const [formData, setFormData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setResult(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    const payload = {
      ...formData,
      age: Number(formData.age),
      avg_daily_usage_hours: Number(formData.avg_daily_usage_hours),
      daily_unlocks: Number(formData.daily_unlocks),
      study_hours: Number(formData.study_hours),
      physical_activity_hours: Number(formData.physical_activity_hours),
      sleep_hours_per_night: Number(formData.sleep_hours_per_night)
    };

    try {
      const response = await fetch("https://mindsignal-38xv.onrender.com/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail
            ? typeof data.detail === "string"
              ? data.detail
              : JSON.stringify(data.detail)
            : "Prediction failed. Please check your inputs."
        );
      }

      setResult(data.predicted_mental_health_score);

    } catch (err) {
      setError(
        err.message.includes("fetch")
          ? "Cannot connect to the backend. Please start your FastAPI server."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="predict-page">

      <nav className="predict-nav">
        <Link to="/" className="brand">
          <span className="brand-icon">✦</span>
          Mind<span>Signal</span>
        </Link>

        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
      </nav>

      <div className="predict-heading">
        <div className="hero-tag">
          YOUR PERSONAL WELLBEING CHECK
        </div>

        <h1>
          Let's understand <span>you.</span>
        </h1>

        <p>
          Answer these questions honestly to generate your
          personalized machine learning prediction.
        </p>
      </div>

      <form className="prediction-form" onSubmit={handleSubmit}>

        <div className="form-top">
          <div>
            <span className="form-label">YOUR ASSESSMENT</span>
            <h2>Personal Information</h2>
          </div>

          <span className="question-count">12 QUESTIONS</span>
        </div>

        <div className="form-grid">

          {fields.map((field, index) => (
            <div className="form-group" key={field.name}>

              <label htmlFor={field.name}>
                <span className="field-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {field.label}
              </label>

              {field.options ? (
                <select
                  id={field.name}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                >
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={handleChange}
                  min={field.min}
                  max={field.max}
                  step={field.step || "1"}
                  required
                />
              )}

            </div>
          ))}

        </div>

        <div className="form-bottom">

          <p>
            <span>ⓘ</span> Your answers are used to generate
            an estimated score, not a medical diagnosis.
          </p>

          <button
            type="submit"
            className="predict-button"
            disabled={loading}
          >
            {loading ? "Analyzing your data..." : "Generate My Score →"}
          </button>

        </div>

        {error && (
          <div className="error-message">
            ⚠ {error}
          </div>
        )}

      </form>

      {result !== null && (
        <div className="result-card">

          <div className="result-icon">✦</div>

          <span className="form-label">YOUR PREDICTION IS READY</span>

          <h2>Your Mental Health Score</h2>

          <div className="score-number">
            {result.toFixed(2)}
          </div>

          <p>
            Your machine learning model has generated
            a prediction based on the information provided.
          </p>

          <p className="result-note">
            This is an estimated model output, not a clinical
            assessment or diagnosis.
          </p>

          <button
            className="predict-button"
            onClick={() => {
              setResult(null);
              setFormData(initialData);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Take Another Assessment ↻
          </button>

        </div>
      )}

      <footer className="predict-footer">
        MindSignal © {new Date().getFullYear()} · Your wellbeing matters.
      </footer>

    </div>
  );
}
