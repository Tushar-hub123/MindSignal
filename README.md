# 🧠 MindSignal — AI-Powered Mental Health Score Predictor

<p align="center">
  <strong>Understand your digital habits. Explore your mental wellbeing.</strong>
</p>

<p align="center">
  MindSignal is a full-stack Machine Learning web application that estimates a mental health score using lifestyle, academic, sleep, physical activity, stress, and social media usage information.
</p>

<p align="center">
  <a href="https://mind-signal-chi.vercel.app/">Live Demo</a> •
  <a href="https://mindsignal-38xv.onrender.com/docs">API Documentation</a> •
  <a href="https://github.com/Tushar-hub123/MindSignal">GitHub Repository</a>
</p>

---

## 📌 Overview

MindSignal explores how everyday lifestyle patterns and digital habits may relate to mental wellbeing.

Users enter information about their daily routines, including screen time, sleep duration, study hours, physical activity, and perceived stress.

The application sends this information to a FastAPI backend, where a trained Machine Learning model generates an estimated mental health score.

MindSignal demonstrates how Machine Learning can be integrated into a modern web application to create an interactive, data-driven experience.

## 🌐 Live Application

| Component | Link |
|---|---|
| Frontend | https://mind-signal-chi.vercel.app/ |
| Backend API | https://mindsignal-38xv.onrender.com/ |
| Interactive API Docs | https://mindsignal-38xv.onrender.com/docs |
| GitHub Repository | https://github.com/Tushar-hub123/MindSignal |

## ✨ Key Features

| Feature | Description |
|---|---|
| 🤖 ML Prediction | Generates an estimated mental health score using a trained model. |
| 📱 Digital Habits | Considers daily social media and platform usage. |
| 🌙 Sleep Patterns | Includes average nightly sleep duration. |
| 📚 Academic Lifestyle | Considers study hours and academic information. |
| 🏃 Physical Activity | Includes daily physical activity. |
| 🧠 Stress Assessment | Takes the user's reported stress level into account. |
| 🌍 User Information | Collects demographic and country information. |
| ⚡ Interactive Interface | Provides a React-based interface for entering information. |
| 🔗 REST API | Connects the frontend and ML backend through FastAPI. |
| ☁️ Cloud Deployment | Frontend hosted on Vercel and backend hosted on Render. |

## 🛠️ Technology Stack

**Frontend**
- React.js
- JavaScript
- Vite
- React Router
- CSS

**Backend**
- Python
- FastAPI
- Pydantic
- Pandas
- Uvicorn

**Machine Learning**
- Scikit-learn
- NumPy
- Joblib
- Jupyter Notebook

**Deployment & Version Control**
- Vercel
- Render
- GitHub

## 🏗️ System Architecture

```text
             USER
               |
               v
       React + Vite Frontend
               |
               | Form Data (JSON)
               v
         FastAPI Backend
               |
               v
       Pydantic Validation
               |
               v
       Input Data Processing
               |
               v
      Trained ML Model (.pkl)
               |
               v
       Predicted Score (JSON)
               |
               v
       React Results Interface
```

## 🔄 How MindSignal Works

1. **User Input:** The user enters lifestyle and personal information through the frontend form.
2. **Data Collection:** React collects the submitted form values.
3. **API Request:** The frontend sends the information to the backend through a POST request.
4. **Validation:** FastAPI and Pydantic validate the incoming data.
5. **Prediction:** The backend passes the prepared input to the trained Machine Learning model.
6. **Result:** The model generates a predicted score.
7. **Display:** FastAPI returns the result as JSON, and React displays it to the user.

## 📂 Project Structure

```text
MindSignal/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── .python-version
│   └── Mental_Health_Model.pkl
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
├── notebook/
│   └── Model_Training.ipynb
│
├── .gitignore
└── README.md
```

*Note: Update this structure to match the actual files and folders in your repository.*

## ⚙️ Getting Started

Follow these steps to run MindSignal locally.

### Prerequisites

Make sure you have installed:

- Python 3.11 (or the version compatible with your model dependencies)
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Tushar-hub123/MindSignal.git
```

```bash
cd MindSignal
```

### 2. Set up the backend

Navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Start the backend server:

```bash
uvicorn main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

Open the interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Set up the frontend

Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install the required packages:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

The frontend will typically run at:

```text
http://localhost:5173
```

## 🔌 API Reference

### Health Check

**GET /**

Checks whether the backend API is running.

Example response:

```json
{
  "message": "Mental Health Predictor API is running"
}
```

### Mental Health Prediction

**POST /predict**

Accepts lifestyle and user information and returns the model-generated score.

**Example request:**

```json
{
  "age": 21,
  "gender": "Male",
  "country": "India",
  "academic_level": "Undergraduate",
  "most_used_platform": "Instagram",
  "purpose_of_use": "Entertainment",
  "avg_daily_usage_hours": 5.0,
  "daily_unlocks": 80,
  "study_hours": 4.0,
  "physical_activity_hours": 1.0,
  "sleep_hours_per_night": 7.0,
  "stress_level": "Medium"
}
```

**Example response:**

```json
{
  "predicted_mental_health_score": 7.25
}
```

*The response value above is illustrative, not a verified prediction.*

For the actual request schema and endpoint behavior, visit the [interactive API documentation](https://mindsignal-38xv.onrender.com/docs).

## ☁️ Deployment

MindSignal uses separate hosting platforms for its frontend and backend.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Source Code | GitHub |
| Model Serialization | Joblib |

**Production frontend:**  
https://mind-signal-chi.vercel.app/

**Production backend:**  
https://mindsignal-38xv.onrender.com/

## 🎯 Project Objectives

- Explore relationships between lifestyle habits and mental wellbeing.
- Apply Machine Learning to a practical prediction problem.
- Build a complete full-stack web application.
- Connect a React frontend with a Python-based REST API.
- Understand model deployment and backend integration.
- Gain practical experience with cloud hosting and version control.

## 🚀 Future Improvements

Potential enhancements for future versions include:

- Interactive data visualizations.
- Historical prediction tracking.
- User authentication and personalized dashboards.
- Improved model evaluation and explainability.
- More detailed insights into lifestyle patterns.
- Better accessibility and mobile responsiveness.

## ⚠️ Disclaimer

MindSignal is an educational and experimental Machine Learning project.

The generated score is an estimate based on the model and submitted information. It is not a medical diagnosis, clinical assessment, or substitute for professional mental health care.

Users should not make medical or treatment decisions based on its predictions.

## 👨‍💻 Author

**Tushar**

GitHub: [@Tushar-hub123](https://github.com/Tushar-hub123)

---

<p align="center">
  If you find MindSignal interesting, consider giving the repository a ⭐!
</p>

<p align="center">
  <strong>Built with React, FastAPI, and Machine Learning.</strong>
</p>