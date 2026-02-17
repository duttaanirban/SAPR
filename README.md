<<<<<<< HEAD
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
=======
# Sentiment Analysis for Product Review Rating

This project predicts sentiment from product reviews and maps that sentiment to a star rating (1-5).
It includes:
- A Flask backend API for sentiment prediction
- A React + Vite frontend for entering reviews and showing results
- Supporting training/preprocessing scripts for a classical ML baseline

## What the App Currently Does

1. User enters a product review in the frontend.
2. Frontend sends the review to `POST /predict` on the Flask server.
3. Backend classifies sentiment (`positive`, `neutral`, `negative`) and computes confidence.
4. Backend maps sentiment + confidence to stars:
- `positive` -> `4` or `5`
- `neutral` -> `3`
- `negative` -> `1` or `2`
5. Frontend displays sentiment text and star icons.

## Project Structure

```text
Sentiment_analysis_for_product_review/
|- README.md
|- .gitignore
|- client/
|  |- src/
|  |  |- App.jsx
|  |  |- api/api.js
|  |  |- components/
|  |  |- pages/
|  |- package.json
|  |- vite.config.js
|  |- index.html
|- server/
|  |- app.py
|  |- predict.py
|  |- transformer_predict.py
|  |- preprocess.py
|  |- train_model.py
|  |- test_predict.py
|  |- dataset/
|  |  |- reviews.csv
|  |  |- Dataset-SA.csv
|  |- model/
|     |- model.pkl
|     |- vectorizer.pkl
```

## Backend Details (`server/`)

### `app.py`
- Runs Flask app with CORS enabled.
- Exposes `POST /predict`.
- Reads JSON body: `{"review": "..."}`.
- Calls `predict_sentiment(review)`.
- Converts sentiment/confidence to stars with `map_to_stars`.
- Returns:
```json
{
  "sentiment": "positive",
  "confidence": 0.93,
  "stars": 5
}
```

### `predict.py`
- Uses Hugging Face Transformers `pipeline("sentiment-analysis")`.
- Converts labels into app-friendly labels:
- `positive` -> `positive`
- everything else -> `negative`
- Adds a neutral band when score is between `0.45` and `0.65`.

### `transformer_predict.py`
- Similar to `predict.py`, but loads a specific model revision:
- `distilbert-base-uncased-finetuned-sst-2-english`
- In `app.py`, `predict.py` is currently the active source used at runtime.

### `preprocess.py`
- Text cleaning helper for training workflows.
- Lowercases text, removes non-letters, removes NLTK stopwords.

### `train_model.py`
- Trains a classical ML baseline:
- Input features: TF-IDF
- Model: Logistic Regression
- Saves artifacts to `server/model/model.pkl` and `server/model/vectorizer.pkl`.
- Uses `server/dataset/Dataset-SA.csv` in current script flow.

### `test_predict.py`
- Quick local test script for prediction output.

## Frontend Details (`client/`)

### `src/App.jsx`
- Main UI.
- Contains review text area, `Analyze` button, and `Reset` button.
- Calls API client and renders:
- Predicted sentiment text
- Star visualization (filled + unfilled stars)

### `src/api/api.js`
- Sends POST request to:
- `http://127.0.0.1:5000/predict`
- Returns parsed JSON response.

### Stack
- React 19
- Vite 7
- Tailwind CSS 4

## How to Run

## 1) Backend

From project root:

```powershell
cd server
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install flask flask-cors transformers torch nltk pandas scikit-learn
python app.py
```

Backend will run at `http://127.0.0.1:5000`.

## 2) Frontend

Open a second terminal:

```powershell
cd client
npm install
npm run dev
```

Frontend will run at the Vite local URL (typically `http://localhost:5173`).

## API Contract

### Endpoint
- `POST /predict`

### Request Body
```json
{
  "review": "This phone is excellent and battery lasts long."
}
```

### Response Body
```json
{
  "sentiment": "positive",
  "confidence": 0.96,
  "stars": 5
}
```

## Training Flow (Classical ML Script)

If you want to retrain TF-IDF + Logistic Regression artifacts:

```powershell
cd server
python train_model.py
```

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
>>>>>>> 9d99fc1 (partially implemented)
