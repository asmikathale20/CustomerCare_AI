import json
import random
import re

# -----------------------------
# Load intents
# -----------------------------
with open("intents.json", "r", encoding="utf-8") as file:
    data = json.load(file)


# -----------------------------
# Clean user text
# -----------------------------
def preprocess(text):
    text = text.lower()
    text = re.sub(r'[^a-z0-9 ]', '', text)
    return text


# -----------------------------
# Find best matching intent
# -----------------------------
def get_response(user_message):

    user_message = preprocess(user_message)

    best_score = 0
    best_intent = None

    for intent in data["intents"]:

        score = 0

        for pattern in intent["patterns"]:

            pattern = preprocess(pattern)

            words = pattern.split()

            for word in words:

                if word in user_message:
                    score += 1

        if score > best_score:
            best_score = score
            best_intent = intent

    # If nothing matched
    if best_score == 0:

        for intent in data["intents"]:

            if intent["tag"] == "fallback":
                return {
                    "response": random.choice(intent["responses"]),
                    "intent": "Unknown",
                    "confidence": 0
                }

    confidence = min(100, best_score * 25)

    return {
        "response": random.choice(best_intent["responses"]),
        "intent": best_intent["tag"].replace("_", " ").title(),
        "confidence": confidence
    }