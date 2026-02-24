import re
from transformers import pipeline

classifier = pipeline(
    "sentiment-analysis",
    model="distilbert/distilbert-base-uncased-finetuned-sst-2-english",
    revision="714eb0f",
)

CONTRAST_WORDS = (" but ", " however ", " although ", " though ", " yet ", " despite ")
NEGATIVE_CUES = (
    "crash",
    "crashed",
    "broken",
    "broke",
    "refund",
    "worst",
    "useless",
    "overheat",
    "overheating",
    "stopped working",
    "not working",
    "failed",
    "failure",
    "terrible",
    "awful",
    "bad",
    "lag",
    "laggy",
    "return",
)
POSITIVE_CUES = ("amazing", "great", "excellent", "awesome", "love", "perfect", "fantastic")


def _score_clause(clause):
    result = classifier(clause, truncation=True)[0]
    label = result["label"].upper()
    score = float(result["score"])

    # Convert model output to signed polarity in [-1, 1].
    # POSITIVE score near 1 => +1, NEGATIVE score near 1 => -1.
    signed = (2.0 * score - 1.0)
    if label != "POSITIVE":
        signed = -signed
    return signed


def _split_sentences(text):
    parts = re.split(r"(?<=[.!?])\s+", text.strip())
    return [p.strip() for p in parts if p and p.strip()]


def _split_contrast_clauses(sentence):
    lowered = f" {sentence.lower()} "
    has_contrast = any(word in lowered for word in CONTRAST_WORDS)
    if not has_contrast:
        return [(sentence, 1.0)]

    clauses = re.split(r"\b(?:but|however|although|though|yet|despite)\b", sentence, flags=re.IGNORECASE)
    clauses = [c.strip(" ,.;:-") for c in clauses if c.strip(" ,.;:-")]
    if not clauses:
        return [(sentence, 1.0)]

    weighted = []
    last_index = len(clauses) - 1
    for idx, clause in enumerate(clauses):
        weight = 1.0
        if idx == last_index and len(clauses) > 1:
            # In "X but Y", Y usually carries the final user judgment.
            weight = 1.4
        weighted.append((clause, weight))
    return weighted


def predict_sentiment(text):
    clean_text = (text or "").strip()
    if not clean_text:
        return "neutral", 0.5

    weighted_scores = []
    for sentence in _split_sentences(clean_text):
        for clause, weight in _split_contrast_clauses(sentence):
            weighted_scores.append((_score_clause(clause), weight))

    # Guardrail for very long reviews.
    weighted_scores = weighted_scores[:25]
    if not weighted_scores:
        return "neutral", 0.5

    numerator = sum(score * weight for score, weight in weighted_scores)
    denominator = sum(weight for _, weight in weighted_scores)
    aggregate = numerator / denominator

    # Lightweight contradiction heuristic for sarcasm-like wording:
    # positive opener + strong failure terms often signals negative intent.
    lowered = clean_text.lower()
    has_negative_cue = any(cue in lowered for cue in NEGATIVE_CUES)
    if re.search(r"\bno\s+(issues?|bugs?|problems?)\b", lowered):
        explicit_failure = (
            "crash",
            "crashed",
            "broken",
            "broke",
            "failed",
            "failure",
            "stopped working",
            "not working",
            "overheat",
            "overheating",
            "refund",
            "return",
            "worst",
            "useless",
            "terrible",
            "awful",
            "lag",
            "laggy",
        )
        if not any(cue in lowered for cue in explicit_failure):
            has_negative_cue = False
    has_positive_cue = any(cue in lowered for cue in POSITIVE_CUES)
    positive_opening_then_failure = bool(
        re.match(r"^\s*(amazing|great|excellent|awesome|perfect|fantastic)\b", lowered)
    ) and has_negative_cue

    if positive_opening_then_failure:
        aggregate = min(aggregate, -0.3)
    if has_negative_cue and has_positive_cue and -0.1 <= aggregate <= 0.4:
        aggregate -= 0.35
    elif has_negative_cue and aggregate > 0.15:
        aggregate -= 0.25

    if aggregate >= 0.15:
        sentiment = "positive"
    elif aggregate <= -0.15:
        sentiment = "negative"
    else:
        sentiment = "neutral"

    confidence = 0.5 + min(abs(aggregate), 1.0) * 0.5
    return sentiment, float(round(confidence, 4))
