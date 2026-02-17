from flask import Flask, request, jsonify
from flask_cors import CORS
from transformer_predict import predict_sentiment

app = Flask(__name__)
CORS(app)

from predict import predict_sentiment

def map_to_stars(sentiment, confidence):
    if sentiment == "positive":
        return 5 if confidence >= 0.85 else 4
    elif sentiment == "neutral":
        return 3
    else:
        return 1 if confidence >= 0.85 else 2


@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    review = data["review"]

    sentiment, confidence = predict_sentiment(review)
    stars = map_to_stars(sentiment, confidence)

    return jsonify({
        "sentiment": sentiment,
        "confidence": round(confidence, 2),
        "stars": int(stars)
    })


if __name__ == "__main__":
    app.run(debug=True)
