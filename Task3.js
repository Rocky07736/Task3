
    const quizData = [
      {
        question: "What does HTML stand for?",
        a: "Hyperlinks and Text Markup Language",
        b: "Hyper Text Markup Language",
        c: "Home Tool Markup Language",
        d: "Hyperlink Text Management Language",
        correct: "b"
      },
      {
        question: "Which tag is used for a line break?",
        a: "<lb>",
        b: "<br>",
        c: "<line>",
        d: "<break>",
        correct: "b"
      },
      {
        question: "What does CSS stand for?",
        a: "Creative Style Sheets",
        b: "Cascading Style Sheets",
        c: "Computer Style Sheets",
        d: "Colorful Style Sheets",
        correct: "b"
      },
      {
        question: "Which property is used to change text color in CSS?",
        a: "font-color",
        b: "text-style",
        c: "color",
        d: "text-color",
        correct: "c"
      },
      {
        question: "What does JS stand for?",
        a: "JavaSystem",
        b: "JustScript",
        c: "JavaStructure",
        d: "JavaScript",
        correct: "d"
      }
    ];

    let current = 0;
    let score = 0;

    // Get DOM elements
    const questionEl = document.getElementById("question");
    const a_text = document.getElementById("a_text");
    const b_text = document.getElementById("b_text");
    const c_text = document.getElementById("c_text");
    const d_text = document.getElementById("d_text");
    const scoreBox = document.getElementById("scoreBox");

    // Load current quiz question
    function loadQuiz() {
      const currentQuiz = quizData[current];
      questionEl.textContent = currentQuiz.question;
      a_text.textContent = currentQuiz.a;
      b_text.textContent = currentQuiz.b;
      c_text.textContent = currentQuiz.c;
      d_text.textContent = currentQuiz.d;

      // Reset radio buttons
      document.querySelectorAll('input[name="answer"]').forEach(r => r.checked = false);
    }

    // Handle quiz answer submission
    function submitAnswer() {
      const selected = document.querySelector('input[name="answer"]:checked');

      if (!selected) {
        alert("Please select an answer!");
        return;
      }

      // Check answer
      if (selected.value === quizData[current].correct) {
        score++;
      }

      current++;

      // If more questions, load next; else show score
      if (current < quizData.length) {
        loadQuiz();
      } else {
        scoreBox.textContent = `You scored ${score} out of ${quizData.length}`;
        document.querySelector("button").disabled = true;
      }
    }

    loadQuiz();

    // ================================
    // Joke Generator
    // ================================

    async function getJoke() {
      const jokeBox = document.getElementById("joke");
      jokeBox.textContent = "Loading joke...";

      try {
        const response = await fetch("https://api.chucknorris.io/jokes/random");
        const data = await response.json();
        jokeBox.textContent = data.value;
      } catch (error) {
        jokeBox.textContent = "Could not fetch joke. Try again!";
      }
    }