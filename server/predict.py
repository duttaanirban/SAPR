from transformers import pipeline

classifier = pipeline(
    "sentiment-analysis",
    model="distilbert/distilbert-base-uncased-finetuned-sst-2-english",
    revision="714eb0f"
)

def predict_sentiment(text):
    result = classifier(text)[0]

    label = result["label"].lower()
    confidence = float(result["score"])

    # map label
    if label == "positive":
        sentiment = "positive"
    else:
        sentiment = "negative"

    # neutral band
    if 0.45 <= confidence <= 0.65:
        sentiment = "neutral"

    return sentiment, confidence
