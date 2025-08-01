const questions = [
    "What is your song?",
    "How often do you workout?",
    "What is your dream city?",
    "Who is your favorite author ?",
    "How many hours do you spend on the internet daily?",
    "What is your favorite series?",
    "Do you prefer tea or coffee?",
    "Which is your favorite movie genre?",
    "What is your favorite hobby?",
    "What motivates you to succeed?"
];

function getRandomQuestions() {
    const shuffled = questions.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 5);
}

function displayQuestions() {
    const surveyForm = document.getElementById('surveyForm');
    const selectedQuestions = getRandomQuestions();

    selectedQuestions.forEach((question, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.classList.add('question');
        questionDiv.innerHTML = `
            <label>${index + 1}. ${question}</label><br>
            <input type="text" name="question${index + 1}" required>
        `;
        surveyForm.appendChild(questionDiv);
    });
}

function submitSurvey() {
    const formData = new FormData(document.getElementById('surveyForm'));
    const responses = {};
    for (let [key, value] of formData.entries()) {
        responses[key] = value;
    }
    console.log(responses); // Here you can handle the responses as needed
    alert("Survey submitted! Thank you for your responses.");
}

// Display questions when the page loads
window.onload = displayQuestions;