from flask import Flask, render_template, request, jsonify
from chatbot import get_response

app = Flask(__name__)


# ---------------- Home Page ---------------- #

@app.route("/")
def home():
    return render_template("index.html")


# ---------------- Chat API ---------------- #

@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    message = data.get("message", "").strip()

    if not message:
        return jsonify({
            "response": "⚠️ Please type a message.",
            "intent": "None",
            "confidence": 0
        })

    result = get_response(message)

    return jsonify(result)


# ---------------- Run App ---------------- #

if __name__ == "__main__":
    app.run(debug=True)