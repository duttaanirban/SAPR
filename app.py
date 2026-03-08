import os
import sys
import json

# Ensure the server module is importable
sys.path.append(os.path.join(os.path.dirname(__file__), "server"))

from predict import predict_sentiment

import gradio as gr


def map_to_stars(sentiment, confidence):
    if sentiment == "positive":
        return 5 if confidence >= 0.85 else 4
    if sentiment == "neutral":
        return 3
    return 1 if confidence >= 0.85 else 2


def analyze(review: str):
    sentiment, confidence = predict_sentiment(review)
    stars = map_to_stars(sentiment, confidence)
    return sentiment, round(confidence, 2), int(stars)


demo = gr.Interface(
    fn=analyze,
    inputs=gr.Textbox(lines=5, placeholder="Enter a product review...", label="Review"),
    outputs=[
        gr.Textbox(label="Sentiment"),
        gr.Number(label="Confidence"),
        gr.Number(label="Stars (approx)")
    ],
    title="Product Review Sentiment",
    description="Lightweight sentiment analysis for product reviews using a Hugging Face transformer model.",
)


if __name__ == "__main__":
    demo.launch(server_name="0.0.0.0", server_port=7860)
