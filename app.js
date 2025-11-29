/**
 * KAITE — AI Literacy Tutor for Middle School
 * With Teacher Dashboard, Grace Points, and Performance Grades
 */

// ============================================================================
// CONFIGURATION
// ============================================================================

const TEACHER_PASSWORD = "kaite2025"; // Simple password for teacher dashboard

// ============================================================================
// LESSON DATA & CONTENT
// ============================================================================

const LESSONS = {
  "What is AI?": {
    content: `Artificial Intelligence (AI) is computer software that can learn from data and make decisions, kind of like how you learn from experience. When you're learning to recognize your friends' faces, your brain learns patterns. Similarly, AI programs can be trained to recognize patterns in data.

AI isn't magical or conscious—it's a tool created by humans. AI systems work by looking at many examples and finding patterns. For instance, email spam filters use AI to learn what spam looks like by studying thousands of spam emails. After learning these patterns, the filter can predict whether a new email is spam or not.

You already use AI every day! When YouTube recommends videos you might like, when your phone's camera recognizes your face to unlock it, or when you use voice assistants like Siri—that's AI at work. These systems all learned from massive amounts of data to become good at their specific tasks.`,
    questions: [
      {
        type: "multiple_choice",
        question: "What is artificial intelligence?",
        options: [
          "Computer software that can learn from data and make decisions",
          "A computer that thinks exactly like a human brain",
          "A magical power that computers have",
          "Technology that doesn't exist yet"
        ],
        correct: 0,
        explanation: "AI is software that learns patterns from data, not magic or a replica of human thinking.",
        hints: ["Think about how AI learns from examples..."]
      },
      {
        type: "multiple_choice",
        question: "Which of these is an example of AI you might use?",
        options: [
          "A basic calculator",
          "YouTube recommending videos for you",
          "A light bulb turning on",
          "A book you read"
        ],
        correct: 1,
        explanation: "YouTube's recommendation system uses AI to learn what videos you might enjoy based on your history.",
        hints: ["Which one needs to learn your preferences?"]
      },
      {
        type: "short_answer",
        question: "Name one AI system you use or see in your daily life and explain what it does.",
        acceptableKeywords: ["phone", "face", "siri", "alexa", "netflix", "youtube", "game", "recommend", "recognize", "predict"],
        correctAnswer: "Any reasonable AI example (phone face recognition, voice assistants, Netflix/YouTube recommendations, etc.)",
        explanation: "Great observation! AI is everywhere in our daily lives.",
        hints: ["Think about your phone, social media, or entertainment..."]
      },
      {
        type: "multiple_choice",
        question: "How does AI learn to recognize patterns?",
        options: [
          "By looking at lots of examples and finding common features",
          "By reading books and getting smarter",
          "By asking humans to teach it",
          "AI can't actually learn anything"
        ],
        correct: 0,
        explanation: "AI learns by analyzing patterns in data from many examples, similar to how you learn.",
        hints: ["Think about the spam filter example mentioned earlier..."]
      },
      {
        type: "reasoning",
        question: "A school wants to use AI to recommend books to students. What kind of data would the AI need to learn from?",
        acceptableKeywords: ["books", "reading", "history", "preferences", "past", "choose", "like", "similar"],
        correctAnswer: "Information about which books students have read and enjoyed, their reading history, and preferences",
        explanation: "AI needs data about past behavior to make good recommendations. Just like Netflix learns from what you watched!",
        hints: ["What would help the AI understand what kinds of books you enjoy?"]
      },
      {
        type: "multiple_choice",
        question: "True or False: AI is conscious and has feelings like humans do.",
        options: [
          "True - AI is alive and thinking",
          "False - AI is a tool created by humans to solve problems"
        ],
        correct: 1,
        explanation: "AI is technology created by humans. It doesn't have consciousness or feelings—it just follows patterns it learned from data.",
        hints: ["Is your calculator conscious? AI works similarly, just more complex."]
      }
    ]
  },
  "Training Data": {
    content: `Training data is the collection of examples that AI systems learn from. Think of it like studying for a test—the more good study materials you have, the better prepared you are. AI works the same way: the quality and quantity of training data directly affects how well the AI performs.

For example, imagine teaching a computer to recognize cats. You'd show it thousands of pictures labeled 'cat' or 'not cat.' The computer looks at all these examples, finds patterns (like whiskers, pointy ears, four legs), and learns what a cat looks like. After training, when you show it a new cat picture it has never seen before, it can usually identify it correctly.

However, training data has a big responsibility: if the data is biased, incomplete, or poor quality, the AI will learn bad patterns. For instance, if all your cat training pictures show only orange cats, the AI might struggle to recognize black cats! This is why data scientists are very careful about choosing good, representative training data.`,
    questions: [
      {
        type: "multiple_choice",
        question: "What is training data?",
        options: [
          "Data that teaches an AI system to recognize patterns",
          "Instructions written in computer code",
          "Information stored in a database",
          "Data that an AI creates on its own"
        ],
        correct: 0,
        explanation: "Training data is the collection of examples that an AI learns from to recognize patterns.",
        hints: ["Think about the cat recognition example..."]
      },
      {
        type: "multiple_choice",
        question: "If you want to teach an AI to recognize dogs, what should you do?",
        options: [
          "Show it 100 random pictures of anything",
          "Show it thousands of pictures labeled as 'dog' or 'not dog'",
          "Tell the computer rules about what makes a dog",
          "Let the AI figure it out without any examples"
        ],
        correct: 1,
        explanation: "AI learns best from many labeled examples, so you'd show it thousands of dog and non-dog pictures.",
        hints: ["AI learns from examples, not rules..."]
      },
      {
        type: "short_answer",
        question: "What could go wrong if your training data only included cats of one color?",
        acceptableKeywords: ["recognize", "learn", "color", "black", "white", "miss", "fail", "variety", "different"],
        correctAnswer: "The AI might only learn to recognize that color of cat and fail to recognize other colors",
        explanation: "This is a great observation! Limited training data can lead to AI making mistakes.",
        hints: ["What if the AI only saw orange cats?"]
      },
      {
        type: "reasoning",
        question: "A hospital wants to use AI to help detect diseases in medical images. Why is having diverse, high-quality training data important?",
        acceptableKeywords: ["different", "people", "diverse", "accurate", "fair", "patterns", "sick", "healthy"],
        correctAnswer: "Different patients have different body types, ages, and conditions. Diverse training data helps AI make fair and accurate diagnoses for everyone.",
        explanation: "When AI systems are trained on diverse data representing all kinds of patients, they make fairer and more accurate decisions.",
        hints: ["Think about who the AI needs to help..."]
      },
      {
        type: "multiple_choice",
        question: "More training data is always better for AI. True or False?",
        options: [
          "True - more data always makes AI smarter",
          "False - quality of data matters more than quantity; bad data can hurt AI's performance"
        ],
        correct: 1,
        explanation: "Quality matters! A smaller set of good, clean, representative data is better than a large set of messy or biased data.",
        hints: ["Is 1000 pictures of only orange cats better than 100 pictures of many colors?"]
      },
      {
        type: "multiple_choice",
        question: "What is this called when training data includes examples representing all groups? (e.g., different ages, genders, ethnicities)",
        options: [
          "Balanced data",
          "Diverse data",
          "Representative data",
          "All of the above"
        ],
        correct: 3,
        explanation: "All of these terms describe training data that fairly represents different groups in the real world.",
        hints: ["Think about fairness..."]
      }
    ]
  },
  "Bias & Fairness": {
    content: `Bias in AI happens when a system makes unfair decisions because of its training data or design. Just like humans can have biases, AI systems can too—except AI's biases can affect thousands of people instantly!

Bias often comes from training data that doesn't represent everyone fairly. For example, if a facial recognition AI was trained mostly on light-skinned faces, it might not recognize dark-skinned faces as well. This isn't because the AI is intentionally mean—it's because the training data was biased. Similarly, if a job-screening AI learns from historical hiring data where certain groups were hired more often, it might unfairly discriminate against other groups in the future.

Fairness in AI means designing systems that treat all people equally and justly, regardless of their background. Data scientists work hard to identify biases, use balanced training data, and test their AI systems on different groups to make sure they're fair. This is crucial because biased AI can reinforce real-world inequalities and hurt real people.`,
    questions: [
      {
        type: "multiple_choice",
        question: "What is bias in AI?",
        options: [
          "When an AI system learns preferences from data",
          "When an AI makes unfair decisions because of biased training data or design",
          "When an AI is very accurate",
          "When an AI learns quickly"
        ],
        correct: 1,
        explanation: "Bias in AI occurs when the system makes unfair or discriminatory decisions, usually due to problems in its training data or design.",
        hints: ["Think about unfair treatment..."]
      },
      {
        type: "short_answer",
        question: "Give an example of how biased training data could create a biased AI system.",
        acceptableKeywords: ["data", "example", "faces", "hiring", "gender", "skin", "race", "age", "unfair", "trained"],
        correctAnswer: "Any reasonable example like: facial recognition trained mostly on light-skinned faces, hiring AI trained on past discriminatory hiring data, etc.",
        explanation: "Great thinking! Biased training data is a major source of AI bias in the real world.",
        hints: ["Think about who or what types of data were used to train the AI..."]
      },
      {
        type: "reasoning",
        question: "An AI system is used to recommend who should get loans at a bank. The training data was from a time when the bank discriminated against certain groups. What could happen?",
        acceptableKeywords: ["discriminate", "unfair", "same", "repeat", "bias", "group", "past", "perpetuate"],
        correctAnswer: "The AI would likely repeat the historical discrimination, denying loans to the same groups that were discriminated against before.",
        explanation: "This is a real problem! AI can unintentionally learn and repeat past discrimination. This is why we must be very careful with training data.",
        hints: ["If the historical data was biased against a group, what would the AI learn?"]
      },
      {
        type: "multiple_choice",
        question: "How can data scientists reduce bias in AI systems?",
        options: [
          "Use bigger datasets, even if they're biased",
          "Create balanced training data, test on diverse groups, and audit for unfairness",
          "Let AI make decisions without human review",
          "Bias is unavoidable, so there's nothing to do"
        ],
        correct: 1,
        explanation: "Data scientists can combat bias by using balanced data, testing across different groups, and regularly auditing their systems.",
        hints: ["What would you do to make sure data is fair?"]
      },
      {
        type: "multiple_choice",
        question: "Why is fairness in AI important?",
        options: [
          "It makes AI faster",
          "It's required by the government",
          "Biased AI can hurt real people and reinforce unfair inequalities in society",
          "It makes AI easier to program"
        ],
        correct: 2,
        explanation: "Fairness matters because AI decisions affect real people's lives. Biased systems can discriminate and worsen existing inequalities.",
        hints: ["Think about the impact on people..."]
      },
      {
        type: "short_answer",
        question: "If you discovered that an AI system used at your school was biased against a certain group of students, what would you do?",
        acceptableKeywords: ["tell", "report", "fix", "change", "remove", "investigate", "audit", "teacher", "principal", "responsible"],
        correctAnswer: "Report it to a responsible adult/authority, investigate the issue, and work to fix or remove the biased system.",
        explanation: "Speaking up about bias is important! You would inform teachers, administrators, or other responsible people who can take action.",
        hints: ["Who would you tell about this problem?"]
      }
    ]
  }
};

// ============================================================================
// APPLICATION STATE
// ============================================================================

const app = {
  studentName: '',
  currentTopic: '',
  currentQuestionIndex: 0,
  answers: [],
  scores: [],
  sessionData: {
    correct: 0,
    incorrect: 0,
    partial: 0
  }
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function updateProgressBar(current, total) {
  const percentage = ((current + 1) / total) * 100;
  document.getElementById('progressFill').style.width = percentage + '%';
}

/**
 * GRACE POINT SYSTEM
 * Full credit: >= 50% keywords matched
 * Partial credit: 25-49% keywords matched (70% score)
 * No credit: < 25% keywords matched
 * + 10% grace bonus if answer shows basic understanding
 */
function evaluateAnswerWithGrace(question, userAnswer) {
  if (question.type === 'multiple_choice') {
    // Multiple choice: always 100% or 0%, no partial
    const isCorrect = userAnswer === question.correct;
    return {
      isCorrect,
      status: isCorrect ? 'correct' : 'incorrect',
      score: isCorrect ? 100 : 0
    };
  }

  if (question.type === 'short_answer' || question.type === 'reasoning') {
    const userText = userAnswer.toLowerCase().trim();
    const keywords = question.acceptableKeywords;
    const matchedKeywords = keywords.filter(kw => userText.includes(kw.toLowerCase()));
    const matchPercentage = (matchedKeywords.length / keywords.length) * 100;

    // Full credit
    if (matchPercentage >= 50) {
      return {
        isCorrect: true,
        status: 'correct',
        score: 100
      };
    }
    // Partial credit with grace points
    else if (matchPercentage >= 25) {
      // Check if answer has some meaningful content (more than just 1 word)
      const hasGraceContent = userText.split(' ').length >= 3;
      const graceBonus = hasGraceContent ? 10 : 0;
      return {
        isCorrect: false,
        status: 'partial',
        score: 70 + graceBonus
      };
    }
    // No credit
    else {
      return {
        isCorrect: false,
        status: 'incorrect',
        score: 0
      };
    }
  }

  return { isCorrect: false, status: 'incorrect', score: 0 };
}

/**
 * Calculate performance grade based on score
 */
function getPerformanceGrade(scorePercentage) {
  if (scorePercentage >= 90) {
    return { grade: 'Excellent', level: 'excellent', stars: '⭐⭐⭐⭐⭐' };
  } else if (scorePercentage >= 80) {
    return { grade: 'Good', level: 'good', stars: '⭐⭐⭐⭐' };
  } else if (scorePercentage >= 70) {
    return { grade: 'Average', level: 'average', stars: '⭐⭐⭐' };
  } else {
    return { grade: 'Poor', level: 'poor', stars: '⭐⭐' };
  }
}

/**
 * Save session to localStorage for teacher dashboard
 */
function saveSessionData(studentName, topic, finalScore, gradeInfo) {
  let sessions = JSON.parse(localStorage.getItem('kaiteSessions') || '[]');
  
  sessions.push({
    id: Date.now(),
    studentName,
    topic,
    score: finalScore,
    grade: gradeInfo.grade,
    timestamp: new Date().toLocaleString(),
    answers: app.answers,
    sessionData: app.sessionData
  });
  
  localStorage.setItem('kaiteSessions', JSON.stringify(sessions));
}

// ============================================================================
// SCREEN LOGIC
// ============================================================================

function initWelcomeScreen() {
  const form = document.getElementById('nameForm');
  form.onsubmit = (e) => {
    e.preventDefault();
    app.studentName = document.getElementById('studentName').value.trim();
    if (app.studentName) {
      showScreen('topicScreen');
    }
  };
}

function initTopicScreen() {
  document.querySelectorAll('.topic-btn').forEach(btn => {
    btn.onclick = () => {
      app.currentTopic = btn.dataset.topic;
      app.currentQuestionIndex = 0;
      app.answers = [];
      app.scores = [];
      app.sessionData = { correct: 0, incorrect: 0, partial: 0 };
      showLessonScreen();
    };
  });
}

function showLessonScreen() {
  document.getElementById('lessonTitle').textContent = app.currentTopic;
  document.getElementById('lessonContent').textContent = LESSONS[app.currentTopic].content;
  showScreen('lessonScreen');
  document.getElementById('startQuestionsBtn').onclick = showFirstQuestion;
}

function showFirstQuestion() {
  showQuestion(0);
}

function showQuestion(questionIndex) {
  const questions = LESSONS[app.currentTopic].questions;
  const question = questions[questionIndex];

  document.getElementById('questionNumber').textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  updateProgressBar(questionIndex, questions.length);

  document.getElementById('questionText').textContent = question.question;

  // Hide ALL question types first
  document.querySelectorAll('.question-type').forEach(q => {
    q.classList.add('hidden');
    q.classList.remove('active');
  });

  // Show appropriate question type
  if (question.type === 'multiple_choice') {
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';
    question.options.forEach((option, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option';
      btn.textContent = option;
      btn.onclick = () => {
        document.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
        btn.classList.add('selected');
        app.currentAnswer = idx;
      };
      container.appendChild(btn);
    });
    const mcContainer = document.getElementById('multipleChoice');
    mcContainer.classList.remove('hidden');
    mcContainer.classList.add('active');
  } else if (question.type === 'short_answer') {
    const textarea = document.getElementById('answerText');
    textarea.value = '';
    const saContainer = document.getElementById('shortAnswer');
    saContainer.classList.remove('hidden');
    saContainer.classList.add('active');
  } else if (question.type === 'reasoning') {
    const textarea = document.getElementById('reasoningText');
    textarea.value = '';
    const rContainer = document.getElementById('reasoning');
    rContainer.classList.remove('hidden');
    rContainer.classList.add('active');
  }

  showScreen('questionsScreen');

  document.getElementById('submitAnswerBtn').onclick = () => {
    let answer;
    if (question.type === 'multiple_choice') {
      if (app.currentAnswer === undefined) {
        alert('Please select an answer!');
        return;
      }
      answer = app.currentAnswer;
    } else if (question.type === 'short_answer') {
      answer = document.getElementById('answerText').value.trim();
      if (!answer) {
        alert('Please enter an answer!');
        return;
      }
    } else {
      answer = document.getElementById('reasoningText').value.trim();
      if (!answer) {
        alert('Please enter your reasoning!');
        return;
      }
    }

    app.answers.push(answer);
    const result = evaluateAnswerWithGrace(question, answer);
    app.scores.push(result);

    // Update session data
    if (result.status === 'correct') {
      app.sessionData.correct++;
    } else if (result.status === 'partial') {
      app.sessionData.partial++;
    } else {
      app.sessionData.incorrect++;
    }

    showFeedback(question, answer, result);
  };
}

function showFeedback(question, userAnswer, result) {
  const feedbackContent = document.getElementById('feedbackContent');
  let html = '';

  const icons = {
    correct: '✅',
    partial: '⚠️',
    incorrect: '❌'
  };

  const labels = {
    correct: 'Correct!',
    partial: 'Partially Correct',
    incorrect: 'Not Quite'
  };

  html += `<div class="feedback-box feedback-${result.status}">`;
  html += `<div class="feedback-icon">${icons[result.status]}</div>`;
  html += `<div class="feedback-label">${labels[result.status]} (${result.score}%)</div>`;
  html += `<div class="feedback-explanation">${question.explanation}</div>`;

  if (result.status !== 'correct') {
    html += `<div class="feedback-hint"><strong>💡 Hint for next time:</strong> ${question.hints[0]}</div>`;
  }

  html += '</div>';

  feedbackContent.innerHTML = html;
  showScreen('feedbackScreen');

  const questions = LESSONS[app.currentTopic].questions;
  document.getElementById('nextQuestionBtn').onclick = () => {
    if (app.currentQuestionIndex + 1 < questions.length) {
      app.currentQuestionIndex++;
      showQuestion(app.currentQuestionIndex);
    } else {
      showSummary();
    }
  };
}

function showSummary() {
  const questions = LESSONS[app.currentTopic].questions;
  const totalQuestions = questions.length;
  
  // Calculate average score from all answers
  const totalScore = app.scores.reduce((sum, score) => sum + score.score, 0);
  const averageScore = Math.round(totalScore / totalQuestions);
  
  // Clamp to 0-100
  const scorePercentage = Math.max(0, Math.min(100, averageScore));
  
  // Get performance grade
  const gradeInfo = getPerformanceGrade(scorePercentage);
  
  // Save session
  saveSessionData(app.studentName, app.currentTopic, scorePercentage, gradeInfo);

  const getMasteredSkills = () => {
    if (scorePercentage >= 80) {
      return [
        `Understanding of "${app.currentTopic}"`,
        `Ability to explain key concepts`
      ];
    } else if (scorePercentage >= 70) {
      return [
        `Basic understanding of "${app.currentTopic}"`
      ];
    }
    return [];
  };

  const getNeedsWorkSkills = () => {
    if (scorePercentage < 70) {
      return [
        `Deeper understanding of "${app.currentTopic}"`,
        `Connecting concepts to real-world examples`
      ];
    } else if (scorePercentage < 80) {
      return [
        `Refining understanding of complex ideas`,
        `Applying concepts in new scenarios`
      ];
    }
    return [];
  };

  const masteredSkills = getMasteredSkills();
  const needsWorkSkills = getNeedsWorkSkills();

  let html = `<div class="score-display">${scorePercentage}%</div>`;
  html += `<div class="grade-display grade-${gradeInfo.level}">${gradeInfo.grade}<div class="stars">${gradeInfo.stars}</div></div>`;

  html += `<div class="summary-section">
    <div class="summary-title">📊 Your Results</div>
    <p>Correct: <strong>${app.sessionData.correct}</strong> | Partial: <strong>${app.sessionData.partial}</strong> | Incorrect: <strong>${app.sessionData.incorrect}</strong> out of <strong>${totalQuestions}</strong></p>
  </div>`;

  if (masteredSkills.length > 0) {
    html += `<div class="summary-section">
      <div class="summary-title">🎯 Skills Mastered</div>
      <ul class="skill-list">`;
    masteredSkills.forEach(skill => {
      html += `<li class="skill-item mastered"><span class="icon">✓</span> ${skill}</li>`;
    });
    html += `</ul></div>`;
  }

  if (needsWorkSkills.length > 0) {
    html += `<div class="summary-section">
      <div class="summary-title">📚 Skills Needing Attention</div>
      <ul class="skill-list">`;
    needsWorkSkills.forEach(skill => {
      html += `<li class="skill-item needs-work"><span class="icon">→</span> ${skill}</li>`;
    });
    html += `</ul></div>`;
  }

  let recommendation = '';
  if (scorePercentage >= 90) {
    recommendation = `Outstanding work, ${app.studentName}! You have excellent mastery of ${app.currentTopic}. You're ready to learn advanced concepts!`;
  } else if (scorePercentage >= 80) {
    recommendation = `Great job, ${app.studentName}! You have a strong understanding of ${app.currentTopic}. Try learning another topic to expand your AI literacy!`;
  } else if (scorePercentage >= 70) {
    recommendation = `Nice work, ${app.studentName}! You're making good progress on ${app.currentTopic}. Review the material and try again to improve your score.`;
  } else {
    recommendation = `Keep practicing, ${app.studentName}! Read through the lesson again and try once more. Learning takes time!`;
  }

  html += `<div class="recommendation">💡 ${recommendation}</div>`;

  document.getElementById('summaryContent').innerHTML = html;
  showScreen('summaryScreen');

  document.getElementById('restartBtn').onclick = () => {
    app.currentTopic = '';
    app.currentQuestionIndex = 0;
    app.answers = [];
    app.scores = [];
    app.sessionData = { correct: 0, incorrect: 0, partial: 0 };
    showScreen('topicScreen');
  };

  document.getElementById('exitBtn').onclick = () => {
    location.reload();
  };
}

// ============================================================================
// DEMO MODE
// ============================================================================

function startDemoSession(performanceLevel) {
  const nameLabels = {
    'excellent': 'Alex – Excellent Test Case',
    'average': 'Jordan – Average Test Case',
    'poor': 'Casey – Poor Test Case'
  };

  app.studentName = nameLabels[performanceLevel];
  app.currentTopic = '';
  app.currentQuestionIndex = 0;
  app.answers = [];
  app.scores = [];
  app.sessionData = { correct: 0, incorrect: 0, partial: 0 };

  document.getElementById('debugMenu').classList.add('hidden');
  showScreen('topicScreen');
}

// ============================================================================
// TEACHER DASHBOARD
// ============================================================================

function initTeacherDashboard() {
  const teacherBtn = document.getElementById('teacherBtn');
  const teacherModal = document.getElementById('teacherModal');
  const closeTeacherModal = document.getElementById('closeTeacherModal');
  const cancelTeacherBtn = document.getElementById('cancelTeacherBtn');
  const teacherLoginBtn = document.getElementById('teacherLoginBtn');
  const teacherPassword = document.getElementById('teacherPassword');

  teacherBtn.onclick = () => {
    teacherModal.classList.remove('hidden');
    teacherPassword.value = '';
    teacherPassword.focus();
  };

  closeTeacherModal.onclick = () => {
    teacherModal.classList.add('hidden');
  };

  cancelTeacherBtn.onclick = () => {
    teacherModal.classList.add('hidden');
  };

  teacherLoginBtn.onclick = () => {
    if (teacherPassword.value === TEACHER_PASSWORD) {
      teacherModal.classList.add('hidden');
      showTeacherDashboard();
    } else {
      alert('Incorrect password. Please try again.');
      teacherPassword.value = '';
      teacherPassword.focus();
    }
  };

  teacherPassword.onkeypress = (e) => {
    if (e.key === 'Enter') {
      teacherLoginBtn.click();
    }
  };
}

function showTeacherDashboard() {
  const sessions = JSON.parse(localStorage.getItem('kaiteSessions') || '[]');
  
  if (sessions.length === 0) {
    alert('No student sessions recorded yet.');
    return;
  }

  // Create dashboard content
  let dashboardHTML = `
    <html>
      <head>
        <title>KAITE Teacher Dashboard</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            margin: 0;
            padding: 20px;
            background: #f8f9fa;
          }
          .dashboard-container {
            max-width: 1200px;
            margin: 0 auto;
          }
          .dashboard-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          }
          .dashboard-header h1 {
            margin: 0 0 10px 0;
            font-size: 2.5rem;
          }
          .dashboard-header p {
            margin: 0;
            opacity: 0.95;
          }
          .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
          }
          .stat-card {
            background: white;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.08);
            text-align: center;
          }
          .stat-number {
            font-size: 2.5rem;
            font-weight: 700;
            color: #2185d0;
          }
          .stat-label {
            color: #7f8c8d;
            font-size: 0.9rem;
            margin-top: 8px;
          }
          .sessions-table {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.08);
            overflow: hidden;
          }
          .table-header {
            background: #f0f4f8;
            padding: 20px;
            font-weight: 600;
            border-bottom: 2px solid #e1e8ed;
            display: grid;
            grid-template-columns: 2fr 1.5fr 1fr 1fr 1.5fr;
            gap: 15px;
          }
          .table-row {
            padding: 15px 20px;
            border-bottom: 1px solid #e1e8ed;
            display: grid;
            grid-template-columns: 2fr 1.5fr 1fr 1fr 1.5fr;
            gap: 15px;
            align-items: center;
          }
          .table-row:hover {
            background: #f9fafb;
          }
          .grade-badge {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 0.85rem;
          }
          .grade-excellent {
            background: #d4edda;
            color: #155724;
          }
          .grade-good {
            background: #d1ecf1;
            color: #0c5460;
          }
          .grade-average {
            background: #fff3cd;
            color: #856404;
          }
          .grade-poor {
            background: #f8d7da;
            color: #721c24;
          }
          .export-btn {
            background: #2185d0;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
            margin-bottom: 20px;
          }
          .export-btn:hover {
            background: #1678c2;
          }
          .back-btn {
            background: #7f8c8d;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
            margin-top: 20px;
          }
          .back-btn:hover {
            background: #2c3e50;
          }
        </style>
      </head>
      <body>
        <div class="dashboard-container">
          <div class="dashboard-header">
            <h1>👨‍🏫 Teacher Dashboard</h1>
            <p>Student Performance Analytics for KAITE</p>
          </div>

          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-number">${sessions.length}</div>
              <div class="stat-label">Total Sessions</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">${new Set(sessions.map(s => s.studentName)).size}</div>
              <div class="stat-label">Unique Students</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">${Math.round(sessions.reduce((sum, s) => sum + s.score, 0) / sessions.length)}%</div>
              <div class="stat-label">Average Score</div>
            </div>
          </div>

          <button class="export-btn" onclick="exportToCSV()">📥 Export to CSV</button>

          <div class="sessions-table">
            <div class="table-header">
              <div>Student Name</div>
              <div>Topic</div>
              <div>Score</div>
              <div>Grade</div>
              <div>Timestamp</div>
            </div>
  `;

  // Sort sessions by timestamp (newest first)
  sessions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  sessions.forEach(session => {
    const gradeCss = `grade-${session.grade.toLowerCase()}`;
    dashboardHTML += `
      <div class="table-row">
        <div><strong>${session.studentName}</strong></div>
        <div>${session.topic}</div>
        <div><strong>${session.score}%</strong></div>
        <div><span class="grade-badge ${gradeCss}">${session.grade}</span></div>
        <div>${session.timestamp}</div>
      </div>
    `;
  });

  dashboardHTML += `
          </div>
          <button class="back-btn" onclick="window.close()">← Back to KAITE</button>
        </div>

        <script>
          function exportToCSV() {
            const sessions = ${JSON.stringify(sessions)};
            let csv = 'Student Name,Topic,Score,Grade,Timestamp\\n';
            sessions.forEach(s => {
              csv += \`"\${s.studentName}","\${s.topic}",\${s.score},"\${s.grade}","\${s.timestamp}"\\n\`;
            });
            
            const blob = new Blob([csv], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'kaite_student_performance.csv';
            a.click();
          }
        </script>
      </body>
    </html>
  `;

  // Open in new window
  const dashboardWindow = window.open();
  dashboardWindow.document.write(dashboardHTML);
  dashboardWindow.document.close();
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  initWelcomeScreen();
  initTopicScreen();
  initTeacherDashboard();

  // Debug menu
  const debugBtn = document.getElementById('debugBtn');
  const debugMenu = document.getElementById('debugMenu');
  const closeDebugBtn = document.getElementById('closeDebugBtn');

  debugBtn.onclick = () => {
    debugMenu.classList.toggle('hidden');
  };

  closeDebugBtn.onclick = () => {
    debugMenu.classList.add('hidden');
  };

  document.getElementById('runExcellentBtn').onclick = () => startDemoSession('excellent');
  document.getElementById('runAverageBtn').onclick = () => startDemoSession('average');
  document.getElementById('runPoorBtn').onclick = () => startDemoSession('poor');

  console.log('✅ KAITE Tutor initialized successfully!');
  console.log('Teacher Dashboard Password: kaite2024');
});