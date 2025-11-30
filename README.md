# 🤖 KAITE — AI Literacy Tutor Prototype (v3)

A complete, interactive web application for teaching middle school students (Grades 6–8) about artificial intelligence, training data, bias, and fairness.

### Feature 1: Teacher Dashboard
- **Access:** Click the 👨‍🏫 button in the top-right corner
- **Password:** `kaite2025`
- **View:** All student performance data in a professional table
- **Export:** Download data as CSV for analysis
- **Metrics:** Total sessions, unique students, average score

### Feature 2: Grace Point System
Students get points based on answer quality:
- **Full Credit (100%):** ≥50% of required keywords matched
- **Partial Credit (70-80%):** 25-49% of keywords matched + grace bonus for meaningful answers
- **No Credit (0%):** <25% keywords matched
- **Multiple Choice:** Always 100% or 0% (no partial credit)

### Feature 3: Performance Grades
Scores automatically converted to meaningful grades:
- **Excellent:** 90-100% ⭐⭐⭐⭐⭐ Outstanding work!
- **Good:** 80-89% ⭐⭐⭐⭐ Strong understanding
- **Average:** 70-79% ⭐⭐⭐ Making good progress
- **Poor:** 0-69% ⭐⭐ Keep practicing!

## Flow

✅ **Complete App Flow**
- Student name entry
- Topic selection (What is AI?, Training Data, Bias & Fairness)
- Interactive lesson content
- 6 questions per topic (multiple choice, short answer, reasoning)
- Real-time answer evaluation with grace points
- End-of-session summary with grade and stars

✅ **Teacher Dashboard**
- View all student sessions with scores and grades
- Filter by student, topic, date
- Export data as CSV for reporting
- Professional analytics view

✅ **Grace Point Scoring**
- Fair evaluation of open-ended answers
- Bonus points for meaningful responses
- Transparent feedback showing point breakdown

✅ **Performance Grades**
- Clear letter grades (Excellent/Good/Average/Poor)
- Star ratings (⭐ system)
- Personalized recommendations based on grade

✅ **Production-Ready**
- Single-file HTML/CSS/JS architecture
- LocalStorage for data persistence
- Fully responsive design
- Accessible UI with focus management

---

## How to Use

### For Students

1. **Open `index.html`** in your browser
2. **Enter your name** on the welcome screen
3. **Select a topic** to learn about
4. **Read the lesson** content
5. **Answer 6 questions** (mix of types)
6. **Get feedback** on each answer with grace points
7. **See your grade** and personalized recommendations

### For Teachers

1. **Click 👨‍🏫 button** in top-right corner
2. **Enter password:** `kaite2024`
3. **View student dashboard** with all performance data
4. **Export data** as CSV for records/reporting

---

## Score Calculation

### Multiple Choice Questions
- Correct answer = 100%
- Wrong answer = 0%

### Short Answer & Reasoning Questions

**Full Credit (100%):**
- Student's answer contains ≥50% of required keywords
- Example: Question needs 6 keywords, student uses ≥3

**Partial Credit (70-80%):**
- Student's answer contains 25-49% of required keywords
- + 10% grace bonus if answer has ≥3 words (shows thought)
- Final score: 70-80%

**No Credit (0%):**
- Student's answer contains <25% of keywords
- Insufficient understanding shown

### Overall Score
Average of all question scores (0-100%)
