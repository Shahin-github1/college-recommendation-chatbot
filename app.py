"""from flask import Flask, render_template, request, session, redirect, url_for
from recommender import questions, extract_intent, calculate_relevancy

app = Flask(name)
app.secret_key = "your_secret_key_here"


@app.route("/", methods=["GET", "POST"])
def chat():
    if "answers" not in session:
        session["answers"] = {}
        session["current_q"] = 0

    if request.method == "POST":
        user_answer = request.form["answer"]
        key = questions[session["current_q"]][0]
        session["answers"][key] = extract_intent(key, user_answer)

        session["current_q"] += 1

        if session["current_q"] >= len(questions):
            return redirect(url_for("recommendations"))

    current_question = questions[session["current_q"]][1]
    return render_template("index.html", question=current_question)


@app.route("/recommendations")
def recommendations():
    user_input = session.pop("answers", {})
    session.pop("current_q", None)
    top_colleges = calculate_relevancy(user_input)
    return render_template("results.html", colleges=top_colleges.iterrows())


if name == "main":
    app.run(debug=True)"""

from flask import Flask, render_template, request, jsonify, session
from recommender import questions, extract_intent, calculate_relevancy
import random

app = Flask(__name__, static_folder='static')
app.secret_key = "your-secret-key"  # required for session handling

welcome_messages = [
    "Hi there! 👋 I'm your college recommendation assistant.",
    "Hello! Ready to discover the best colleges for you? 🎓",
    "Hey! Let's find your ideal college today. 😊",
]


@app.route("/")
def home():
    session.clear()  # Reset session each time homepage is visited
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    user_message = request.json.get("message")
    if not user_message:
        return jsonify({"response": "Sorry, I didn't get that. Please ask something!"})

    # Start a new session if needed
    if "question_index" not in session:
        session["question_index"] = 0
        session["answers"] = {}
        greeting = random.choice(welcome_messages)
        first_question = questions[0][1]
        return jsonify({"response": f"{greeting} {first_question}"})

    # Get current question
    question_index = session["question_index"]
    question_key = questions[question_index][0]

    # Extract intent and store answer
    user_response = extract_intent(question_key, user_message)
    session["answers"][question_key] = user_response

    # Move to next question
    question_index += 1
    session["question_index"] = question_index

    if question_index < len(questions):
        next_question = questions[question_index][1]
        return jsonify({"response": next_question})
    else:
        # All questions answered — generate recommendations
        recommendations_df = calculate_relevancy(session["answers"])
        session.clear()  # clear after use

        if recommendations_df.empty:
            return jsonify(
                {
                    "response": "Sorry, no matching colleges found based on your inputs. 😕"
                }
            )

        response_text = "Here are the top 5 recommended colleges for you:\n\n"
        for i, row in recommendations_df.iterrows():
            response_text += (
                f"🎓 {row['college_name']} - {row['location']} ({row['course']})\n"
            )
            response_text += f"   Fee: ₹{row['fee']}, Exam: {row.get('relevant_exam', 'N/A')}, Min Marks: {row.get('min_marks', 'N/A')}\n"
            response_text += f"   Type: {row['type']}, Accreditation: {row['accreditation']}, Scholarship: {'Yes' if row['scholarship'] else 'No'}\n\n"

        return jsonify({"response": response_text})

if __name__ == "__main__":
    app.run(debug=True)
