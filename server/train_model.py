import json
import os
import pickle

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split

from preprocess import clean_text

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(BASE_DIR, "dataset", "Dataset-SA.csv")
MODEL_DIR = os.path.join(BASE_DIR, "model")
METRICS_PATH = os.path.join(MODEL_DIR, "metrics.json")
MODEL_PATH = os.path.join(MODEL_DIR, "model.pkl")
VECTORIZER_PATH = os.path.join(MODEL_DIR, "vectorizer.pkl")

os.makedirs(MODEL_DIR, exist_ok=True)

# 1. Load
df = pd.read_csv(DATASET_PATH)

print("Columns:", df.columns)
print("Rows:", len(df))

# 2. Keep only needed columns
df = df[["review", "rating"]]

# 3. Clean text
df = df.dropna(subset=["review"])
df["review"] = df["review"].astype(str)
df["review"] = df["review"].apply(clean_text)
df.drop_duplicates(subset=["review"], inplace=True)

# 4. Features + labels
X_text = df["review"]
y = df["rating"]

# 5. Train-test split
X_train_text, X_test_text, y_train, y_test = train_test_split(
    X_text, y, test_size=0.2, stratify=y, random_state=42
)

# 6. TF-IDF
vectorizer = TfidfVectorizer(max_features=5000)
X_train = vectorizer.fit_transform(X_train_text)
X_test = vectorizer.transform(X_test_text)

# 7. Train model
model = LogisticRegression()
model.fit(X_train, y_train)

# 8. Evaluate
pred = model.predict(X_test)
acc = float(accuracy_score(y_test, pred))

print("Accuracy:", acc)
print(classification_report(y_test, pred))

metrics = {"accuracy": acc}
with open(METRICS_PATH, "w", encoding="utf-8") as fh:
    json.dump(metrics, fh)
print(f"Saved model metrics to {METRICS_PATH}")

# 9. Save
with open(MODEL_PATH, "wb") as model_fh:
    pickle.dump(model, model_fh)
with open(VECTORIZER_PATH, "wb") as vec_fh:
    pickle.dump(vectorizer, vec_fh)

print("Model saved")