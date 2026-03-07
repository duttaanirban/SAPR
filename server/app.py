from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

from predict import predict_sentiment

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
METRICS_PATH = os.path.join(BASE_DIR, "model", "metrics.json")


def map_to_stars(sentiment, confidence):
    if sentiment == "positive":
        return 5 if confidence >= 0.85 else 4
    if sentiment == "neutral":
        return 3
    return 1 if confidence >= 0.85 else 2


@app.route("/", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


@app.route("/predict", methods=["POST"])
def predict():
    data = request.json or {}
    review = data.get("review", "")

    sentiment, confidence = predict_sentiment(review)
    stars = map_to_stars(sentiment, confidence)

    return jsonify(
        {
            "sentiment": sentiment,
            "confidence": round(confidence, 2),
            "stars": int(stars),
        }
    )


@app.route("/metrics", methods=["GET"])
def metrics():
    if os.path.exists(METRICS_PATH):
        try:
            with open(METRICS_PATH, "r", encoding="utf-8") as fh:
                data = json.load(fh)
            return jsonify(data)
        except Exception:
            return jsonify({"accuracy": None})

    return jsonify({"accuracy": None})


if __name__ == "__main__":
    app.run(debug=True)
