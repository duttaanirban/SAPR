from transformers import pipeline

# load model once at startup
classifier = pipeline("sentiment-analysis")

def predict_sentiment(text):
    result = classifier(text)[0]

    label = result["label"].lower()
    score = result["score"]

    # map to your labels
    if label == "positive":
        sentiment = "positive"
    else:
        sentiment = "negative"

    # optional: neutral handling
    if 0.45 <= score <= 0.65:
        sentiment = "neutral"


    return sentiment, score
