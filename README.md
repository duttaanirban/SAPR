---
title: SAPR
emoji: 📚
colorFrom: blue
colorTo: green
sdk: gradio
sdk_version: 6.9.0
app_file: app.py
pinned: false
---

Check out the configuration reference at https://huggingface.co/docs/hub/spaces-config-reference
# Sentiment Analysis for Product Review Rating

A full-stack app that analyzes product reviews and returns:
- sentiment (`positive` / `neutral` / `negative`)
- confidence score
- mapped star rating (`1`-`5`)

It includes a Flask backend for inference and a React + Vite frontend for interactive analysis.

## Features

- Review input form with loading/error states
- Result panel with sentiment, confidence, stars, and model accuracy
- `POST /predict` for sentiment prediction
- `GET /metrics` for training accuracy display
- Contrast-aware sentiment logic for mixed/critical phrasing (for example: "good screen but terrible battery")

## Project Structure

```text
Sentiment_analysis_for_product_review/
|- README.md
|- client/
|  |- src/
|  |  |- App.jsx
|  |  |- api/api.js
|  |  |- components/
|  |  |  |- ReviewForm.jsx
|  |  |  |- ResultCard.jsx
|  |  |- index.css
|  |  |- main.jsx
|  |- package.json
|  |- vite.config.js
|- server/
|  |- app.py
|  |- predict.py
|  |- transformer_predict.py
|  |- preprocess.py
|  |- train_model.py
|  |- test_predict.py
|  |- dataset/
|  |  |- Dataset-SA.csv
|  |  |- reviews.csv
|  |- model/
|     |- model.pkl
|     |- vectorizer.pkl
|     |- metrics.json
```

## Backend Overview (`server/`)

### `app.py`
- Flask app with CORS enabled.
- Endpoints:
  - `POST /predict`: returns sentiment, confidence, stars.
  - `GET /metrics`: returns saved metrics JSON (`{"accuracy": ...}`) if available.
- Uses absolute paths for metrics file loading so it works regardless of launch directory.

### `predict.py`
- Uses Hugging Face sentiment pipeline (`distilbert-base-uncased-finetuned-sst-2-english`).
- Improves handling of mixed and critical reviews by:
  - sentence splitting
  - contrast-clause weighting (`but`, `however`, etc.)
  - lightweight contradiction cues for sarcasm-like wording
- Returns `(sentiment, confidence)`.

### `train_model.py`
- Trains TF-IDF + Logistic Regression baseline on `Dataset-SA.csv`.
- Saves:
  - `server/model/model.pkl`
  - `server/model/vectorizer.pkl`
  - `server/model/metrics.json` (used by frontend `Model Accuracy`).
- Uses absolute paths for dataset/model outputs.

## Frontend Overview (`client/`)

### `src/App.jsx`
- Main app shell and layout.
- Calls API methods:
  - `analyzeReview()` for predictions
  - `getMetrics()` for accuracy
- Displays system summary and analysis panels.

### `src/components/ReviewForm.jsx`
- Textarea input + analyze/clear actions.
- Client-side empty-input guard.

### `src/components/ResultCard.jsx`
- Shows sentiment, confidence, star band, and model accuracy.
- Displays backend/API errors.

### `src/api/api.js`
- Requests:
  - `POST http://127.0.0.1:5000/predict`
  - `GET http://127.0.0.1:5000/metrics`

## Run Locally

### 1) Backend

```powershell
cd server
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install flask flask-cors transformers torch nltk pandas scikit-learn
python app.py
```

Backend: `http://127.0.0.1:5000`

### 2) Frontend

```powershell
cd client
npm install
npm run dev
```

Frontend: usually `http://localhost:5173`

## API Contract

### `POST /predict`

Request:

```json
{
  "review": "This phone is excellent but battery backup is poor."
}
```

Response:

```json
{
  "sentiment": "negative",
  "confidence": 0.65,
  "stars": 2
}
```

### `GET /metrics`

Response (when available):

```json
{
  "accuracy": 0.7974683544303798
}
```

If `metrics.json` is missing/unreadable:

```json
{
  "accuracy": null
}
```

## Notes

- Frontend accuracy display depends on `server/model/metrics.json`.
- If accuracy shows unavailable, run:

```powershell
cd server
python train_model.py
```

<<<<<<< HEAD
This will regenerate:
- `server/model/model.pkl`
- `server/model/vectorizer.pkl`

Note: current API prediction path uses Transformer inference (`predict.py`), not the saved `.pkl` model artifacts.

## Current Status / Notes

- The repository currently includes generated folders/files (`client/node_modules`, `server/__pycache__`, `.pkl` model artifacts).
  Updated `.gitignore` now excludes these from future commits.
- `server/requirements.txt` and `server/api.py` are currently empty.
- Some frontend component files exist but are not yet implemented (`Navbar.jsx`, `ReviewForm.jsx`, `ResultCard.jsx`, `pages/Home.jsx`).

## Suggested Next Improvements

1. Populate `server/requirements.txt` with exact pinned dependencies.
2. Choose one inference path (Transformer or saved ML model) and remove duplicate logic.
3. Add input validation and error handling in both frontend and backend.
4. Add unit/API tests and sample request/response fixtures.
- Current sarcasm handling is heuristic and not a dedicated sarcasm model. For better robustness, fine-tune a model on sarcastic/mixed review data.

