// ============================================
// QUIZ INTERATIVO ACESSÍVEL - M01 (WCAG 2.2 AA)
// Sem alert() nativo e sem event.target implícito
// ============================================

let quizScore = 0;
let quizAnswered = 0;

function checkAnswer(buttonEl) {
    const quizName = buttonEl.dataset.quiz;
    const feedbackText = buttonEl.dataset.feedback || '';
    const questionNum = quizName.split('-')[1];
    const feedbackElement = document.getElementById(`feedback-${questionNum}`);
    const selectedOption = document.querySelector(`input[name="${quizName}"]:checked`);

    if (!selectedOption) {
        feedbackElement.textContent = 'Selecione uma opção antes de verificar sua resposta.';
        feedbackElement.className = 'feedback aviso';
        return;
    }

    const isCorrect = selectedOption.value === 'correct';
    if (isCorrect) {
        quizScore += 1;
        feedbackElement.textContent = `Correto! ${feedbackText}`;
        feedbackElement.className = 'feedback correto';
    } else {
        feedbackElement.textContent = `Incorreto. ${feedbackText}`;
        feedbackElement.className = 'feedback errado';
    }

    quizAnswered += 1;
    buttonEl.disabled = true;
    buttonEl.setAttribute('aria-disabled', 'true');
    buttonEl.style.opacity = '0.55';
    buttonEl.style.cursor = 'not-allowed';

    const totalQuestions = document.querySelectorAll('.quiz-question').length;
    if (quizAnswered === totalQuestions) {
        showQuizResult(totalQuestions);
    }
}

function showQuizResult(totalQuestions) {
    document.querySelectorAll('.quiz-question').forEach((q) => {
        q.style.display = 'none';
    });

    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';

    const percentage = (quizScore / totalQuestions) * 100;
    let message = '';

    if (percentage === 100) {
        message = `Perfeito! Você acertou ${quizScore} de ${totalQuestions} questões (100%). Parabéns, você dominou o módulo!`;
    } else if (percentage >= 80) {
        message = `Excelente! Você acertou ${quizScore} de ${totalQuestions} questões (${Math.round(percentage)}%).`;
    } else if (percentage >= 60) {
        message = `Bom trabalho! Você acertou ${quizScore} de ${totalQuestions} questões (${Math.round(percentage)}%). Revise os conceitos e tente novamente.`;
    } else {
        message = `Você acertou ${quizScore} de ${totalQuestions} questões (${Math.round(percentage)}%). Recomendamos reler o módulo antes de tentar novamente.`;
    }

    document.getElementById('result-text').textContent = message;
    resultDiv.focus();
}

function resetQuiz() {
    quizScore = 0;
    quizAnswered = 0;

    document.querySelectorAll('.quiz-question').forEach((q) => {
        q.style.display = 'block';
    });

    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'none';

    document.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.checked = false;
    });

    document.querySelectorAll('.feedback').forEach((fb) => {
        fb.textContent = '';
        fb.className = 'feedback';
    });

    document.querySelectorAll('.btn-submit').forEach((btn) => {
        btn.disabled = false;
        btn.removeAttribute('aria-disabled');
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
    });

    const firstRadio = document.getElementById('q1-opt1');
    if (firstRadio) firstRadio.focus();
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.feedback').forEach((fb) => {
        fb.textContent = '';
        fb.className = 'feedback';
    });

    document.querySelectorAll('.btn-submit').forEach((btn) => {
        btn.addEventListener('click', (event) => {
            checkAnswer(event.currentTarget);
        });
    });

    const resetBtn = document.getElementById('btn-reset-quiz');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetQuiz);
    }
});
