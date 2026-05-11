import json
import re
import sys


TECH_KEYWORDS = {
    "laravel": ["laravel", "php", "blade", "artisan"],
    "python": ["python", "flask", "pandas", "scikit", "machine learning", "ml", "arima"],
    "database": ["mysql", "sql", "database", "sqlite", "postgres"],
    "frontend": ["html", "css", "javascript", "ui", "frontend"],
    "dashboard": ["dashboard", "admin", "report", "laporan"],
}

PROJECT_KEYWORDS = {
    "web_app": ["website", "web", "aplikasi", "sistem", "backend", "frontend"],
    "data_science": ["data", "analisis", "prediksi", "forecast", "model", "machine learning"],
    "collaboration": ["kerja sama", "kolaborasi", "freelance", "project", "hire"],
}

URGENT_WORDS = ["urgent", "cepat", "segera", "deadline", "minggu ini", "hari ini"]


def normalize(text):
    return re.sub(r"\s+", " ", text.lower()).strip()


def find_matches(text, dictionary):
    matches = []
    for label, keywords in dictionary.items():
        if any(keyword in text for keyword in keywords):
            matches.append(label)
    return matches


def analyze(payload):
    subject = normalize(str(payload.get("subject") or ""))
    message = normalize(str(payload.get("message") or ""))
    combined = f"{subject} {message}"

    technologies = find_matches(combined, TECH_KEYWORDS)
    categories = find_matches(combined, PROJECT_KEYWORDS)

    priority = 1
    if any(word in combined for word in URGENT_WORDS):
        priority += 2
    if len(message) > 280:
        priority += 1
    if "budget" in combined or "harga" in combined or "biaya" in combined:
        priority += 1

    priority = min(priority, 5)
    category = categories[0] if categories else "general"

    return {
        "category": category,
        "priority": priority,
        "technologies": technologies,
        "summary": build_summary(category, technologies, priority),
    }


def build_summary(category, technologies, priority):
    tech_text = ", ".join(technologies) if technologies else "general web/data"
    return f"{category} inquiry with {tech_text} context. Priority {priority}/5."


def main():
    raw = sys.stdin.read()
    payload = json.loads(raw or "{}")
    print(json.dumps(analyze(payload), ensure_ascii=True))


if __name__ == "__main__":
    main()
