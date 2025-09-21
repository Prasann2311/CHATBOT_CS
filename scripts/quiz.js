// Quiz functionality
document.addEventListener('DOMContentLoaded', function() {
  const quizContainer = document.getElementById('quiz-questions');
  const submitBtn = document.getElementById('submit-btn');
  const resetBtn = document.getElementById('reset-btn');
  const scoreContainer = document.getElementById('score');
  
  let userAnswers = new Array(questions.length).fill(null);
  
  // Initialize the quiz
  function initializeQuiz() {
    quizContainer.innerHTML = '';
    scoreContainer.innerHTML = '';
    userAnswers.fill(null);
    
    questions.forEach((question, index) => {
      const questionElement = document.createElement('div');
      questionElement.className = 'question';
      questionElement.innerHTML = `
        <h3>${question.question}</h3>
        <div class="options">
          ${question.options.map((option, optionIndex) => `
            <label>
              <input type="radio" name="question${index}" value="${optionIndex}">
              ${option}
            </label>
          `).join('')}
        </div>
      `;
      
      // Add event listeners to radio buttons
      const radioButtons = questionElement.querySelectorAll('input[type="radio"]');
      radioButtons.forEach(radio => {
        radio.addEventListener('change', () => {
          userAnswers[index] = parseInt(radio.value);
        });
      });
      
      quizContainer.appendChild(questionElement);
    });
    
    // Reset button state
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Answers';
  }
  
  // Calculate and display score
  function calculateScore() {
    let score = 0;
    const results = [];
    
    questions.forEach((question, index) => {
      const questionElement = quizContainer.children[index];
      const options = questionElement.querySelectorAll('.options label');
      
      // Reset all styles first
      options.forEach(option => {
        option.classList.remove('correct', 'wrong');
      });
      
      // Check if answer is correct
      if (userAnswers[index] === question.answer) {
        score++;
        options[userAnswers[index]].classList.add('correct');
        results.push(`Question ${index + 1}: Correct! ${question.explanation}`);
      } else if (userAnswers[index] !== null) {
        options[userAnswers[index]].classList.add('wrong');
        options[question.answer].classList.add('correct');
        results.push(`Question ${index + 1}: Incorrect. The correct answer is: ${question.options[question.answer]}. ${question.explanation}`);
      } else {
        options[question.answer].classList.add('correct');
        results.push(`Question ${index + 1}: Not answered. The correct answer is: ${question.options[question.answer]}. ${question.explanation}`);
      }
    });
    
    // Display score
    const percentage = Math.round((score / questions.length) * 100);
    scoreContainer.innerHTML = `
      <h3>Your Score: ${score}/${questions.length} (${percentage}%)</h3>
      <div class="results">
        ${results.map(result => `<p>${result}</p>`).join('')}
      </div>
    `;
    
    // Create confetti for good scores
    if (percentage >= 70) {
      createConfetti();
      scoreContainer.classList.add('high-score');
    }
    
    // Disable submit button after submission
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitted';
  }
  
  // Create confetti animation
  function createConfetti() {
    const colors = ['#007bff', '#00c896', '#f39c12', '#e74c3c', '#9b59b6'];
    
    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.width = (Math.random() * 10 + 5) + 'px';
      confetti.style.height = (Math.random() * 10 + 5) + 'px';
      confetti.style.animationDelay = (Math.random() * 2) + 's';
      document.body.appendChild(confetti);
      
      // Remove confetti after animation completes
      setTimeout(() => {
        confetti.remove();
      }, 3000);
    }
  }
  
  // Event listeners
  submitBtn.addEventListener('click', calculateScore);
  
  resetBtn.addEventListener('click', function() {
    initializeQuiz();
  });
  
  // Initialize the quiz when the page loads
  initializeQuiz();
});