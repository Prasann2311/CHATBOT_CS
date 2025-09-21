// Main application functionality
document.addEventListener('DOMContentLoaded', function() {
  // Tab switching functionality
  const tabs = document.querySelectorAll('.tab');
  const contents = document.querySelectorAll('.content');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.getAttribute('data-tab');
      
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show corresponding content
      contents.forEach(content => {
        content.classList.remove('active');
        if (content.id === `${tabName}-content`) {
          content.classList.add('active');
        }
      });
    });
  });
  
  // Initialize response matcher
  window.matcher = new ResponseMatcher(knowledgeBase);
  
  // Set custom fallback response
  window.matcher.setFallbackResponse("I'm not sure about that. Try asking about cybersecurity topics like firewalls, malware, encryption, or phishing.");
  
  // Update stats display
  function updateStats() {
    const stats = window.matcher.getStats();
    document.getElementById('totalQueries').textContent = stats.total;
    document.getElementById('matchedQueries').textContent = stats.matched;
    document.getElementById('fallbackQueries').textContent = stats.fallback;
  }
  
  // Test query function
  window.testQuery = function() {
    const userInput = document.getElementById('userInput').value.trim();
    if (!userInput) return;
    
    const response = window.matcher.findMatch(userInput);
    const isFallback = response === window.matcher.fallbackResponse;
    
    const responseElement = document.createElement('div');
    responseElement.className = `response ${isFallback ? 'fallback' : ''}`;
    responseElement.innerHTML = `
      <p><strong>Query:</strong> "${userInput}"</p>
      <p><strong>Response:</strong> ${response}</p>
      <p><strong>Status:</strong> ${isFallback ? 'Fallback response' : 'Matched'}</p>
    `;
    
    document.getElementById('responseArea').prepend(responseElement);
    updateStats();
    
    // Clear input
    document.getElementById('userInput').value = '';
  };
  
  // Set query from quick test
  window.setQuery = function(query) {
    document.getElementById('userInput').value = query;
    document.getElementById('userInput').focus();
  };
  
  // Clear results
  window.clearResults = function() {
    document.getElementById('responseArea').innerHTML = '';
  };
  
  // Run all test queries
  window.runAllTests = function() {
    const testQueries = [
      "What is cybersecurity?",
      "tell me about firewalls",
      "ddos attack",
      "malware types",
      "how does encryption work",
      "phishing attacks",
      "two factor auth",
      "what is blockchain?"
    ];
    
    testQueries.forEach(query => {
      document.getElementById('userInput').value = query;
      window.testQuery();
    });
  };
  
  // Show available topics
  window.showTopics = function() {
    const topics = window.matcher.getAvailableTopics();
    const topicsElement = document.createElement('div');
    topicsElement.className = 'topics';
    topicsElement.innerHTML = `
      <h3>Available Cybersecurity Topics</h3>
      <p>You can ask about these topics:</p>
      <div class="topic-list">${topics.join(', ')}</div>
    `;
    
    document.getElementById('responseArea').prepend(topicsElement);
  };
  
  // Export results
  window.exportResults = function() {
    const history = window.matcher.exportHistory();
    const blob = new Blob([history], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cybersecurity-chatbot-history.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  // Initialize stats
  updateStats();
});