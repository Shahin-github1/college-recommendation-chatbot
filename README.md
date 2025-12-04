# College Recommendation Chatbot 🎓🤖

An AI-powered college recommendation system that interacts with students through a chatbot interface and recommends the **top 5 most relevant colleges** based on their preferences, exam details, and constraints.

The system uses **Flask**, **spaCy NLP**, and **pandas** on the backend, and a modern web UI with a **chatbot + team page** on the frontend.

---

## 🔍 Overview

Choosing the right college after class 12 can be confusing with so many options.  
This project acts as a **smart assistant** that:

- Asks the user a series of questions in a **chat-style interface**
- Extracts important details using **NLP (spaCy)**
- Computes a **relevancy score** for each college in the dataset
- Shows the **top 5 recommended colleges**, along with key details such as course, fees, exam, accreditation, and scholarship availability

The dataset is stored in `FinalDB.xlsx` and contains real college information (name, location, course, exam, fees, etc.).

---

## ✨ Features

- 💬 **Interactive chatbot** that collects:
  - Location preference
  - Course (B.Tech / M.Tech)
  - Specialization
  - Budget (max fee)
  - Entrance exam (JEE / GATE / others)
  - Marks / Rank
  - College type (Government / Private)
  - Accreditation preference
  - Need for scholarship
  - Required facilities (hostel, library, sports, etc.)

- 🧠 **NLP-based intent extraction** using **spaCy** to understand:
  - Numeric values (fee, marks)
  - Facilities list
  - Text responses

- 📊 **Relevancy scoring engine** (`recommender.py`):
  - Matches user preferences with each row in `FinalDB.xlsx`
  - Scores colleges by location, domain, specialization, course, fees, type, accreditation, scholarship, facilities, and exam cutoff
  - Returns the **top 5 colleges** sorted by relevancy

- 🌐 **Web-based UI** built with:
  - `Flask` + `Jinja2` templates
  - `HTML`, `CSS`, and `JavaScript`
  - Chatbox with emojis, dark/light modes (if enabled in UI), and a **team page**

---

## 🧰 Tech Stack

**Backend:**
- Python
- Flask
- pandas
- spaCy (`en_core_web_sm` model)

**Frontend:**
- HTML, CSS, JavaScript
- Jinja2 templates (`index.html`, `results.html`)

**Data:**
- `FinalDB.xlsx` / `FinalDB.csv` – structured college dataset:
  - `college_name`
  - `location`
  - `domain`
  - `specialization`
  - `course`
  - `fee`
  - `relevant_exam`
  - `min_marks`
  - `type`
  - `accreditation`
  - `scholarship`
  - `facilities`
  - `link`

---

## 📂 Project Structure

```bash
.
├── app.py                # Flask app: routes, session handling, chat API
├── recommender.py        # NLP + scoring logic, questions, recommendation engine
├── FinalDB.xlsx          # Main dataset used by recommender
├── FinalDB.csv           # Optional CSV version of dataset
├── test.py               # Simple script to test recommend_colleges()
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   ├── index.html        # Main chatbot + team page UI
│   └── results.html      # Fallback HTML results page
└── static/
    ├── style.css         # Styling for chatbot, team section, etc.
    ├── script.js         # Frontend logic: chat behaviour, team cards, toggles
    └── assets/           # Images (background + team photos)
        ├── chat-bg.jpg
        ├── team-bg.jpg
        ├── shahin.JPG
        ├── ritwicka.jpeg
        ├── mohenish.jpg
        ├── payel.jpeg
        └── pramithi.jpg
