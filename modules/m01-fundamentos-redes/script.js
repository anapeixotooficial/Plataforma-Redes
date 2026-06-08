// ============================================
// QUIZ INTERATIVO - M01
// ============================================

let quizScore = 0; // Contador de respostas corretas
let quizAnswered = 0; // Contador de respostas respondidas

// Função para verificar resposta
function checkAnswer(quizName, feedbackText) {
    // Encontra qual opção foi selecionada
    const selectedOption = document.querySelector(`input[name="${quizName}"]:checked`);
    
    // Se nenhuma opção foi selecionada, avisa
    if (!selectedOption) {
        alert('Por favor, selecione uma opção antes de verificar.');
        return;
    }

    // Encontra o elemento de feedback
    const feedbackId = `feedback-${quizName.split('-')[1]}`;
    const feedbackElement = document.getElementById(feedbackId);
    
    // Determina se a resposta está correta
    const isCorrect = selectedOption.value === 'correct';
    
    // Mostra o feedback imediato
    if (isCorrect) {
        quizScore++; // Incrementa score
        feedbackElement.textContent = feedbackText;
        feedbackElement.className = 'feedback correto';
    } else {
        feedbackElement.textContent = feedbackText;
        feedbackElement.className = 'feedback errado';
    }

    quizAnswered++;

    // Se todas as 5 perguntas foram respondidas, mostra resultado final
    if (quizAnswered === 5) {
        showQuizResult();
    }

    // Desabilita o botão após responder (evita múltiplas respostas)
    event.target.disabled = true;
    event.target.style.opacity = '0.5';
    event.target.style.cursor = 'not-allowed';
}

// Função para mostrar resultado final
function showQuizResult() {
    // Esconde todas as perguntas
    document.querySelectorAll('.quiz-question').forEach(q => {
        q.style.display = 'none';
    });

    // Mostra o painel de resultado
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';

    // Calcula porcentagem
    const percentage = (quizScore / 5) * 100;
    let message = '';

    if (percentage === 100) {
        message = `🎉 Perfeito! Você acertou ${quizScore} de 5 questões. Parabéns, você dominou o módulo!`;
    } else if (percentage >= 80) {
        message = `✓ Excelente! Você acertou ${quizScore} de 5 questões (${Math.round(percentage)}%).`;
    } else if (percentage >= 60) {
        message = `Bom trabalho! Você acertou ${quizScore} de 5 questões (${Math.round(percentage)}%). Revise os conceitos e tente novamente.`;
    } else {
        message = `Você acertou ${quizScore} de 5 questões (${Math.round(percentage)}%). Recomendamos reler o módulo antes de tentar novamente.`;
    }

    // Exibe a mensagem
    document.getElementById('result-text').textContent = message;
}

// Função para resetar o quiz
function resetQuiz() {
    // Reseta contadores
    quizScore = 0;
    quizAnswered = 0;

    // Mostra todas as perguntas novamente
    document.querySelectorAll('.quiz-question').forEach(q => {
        q.style.display = 'block';
    });

    // Esconde resultado
    document.getElementById('quiz-result').style.display = 'none';

    // Limpa todas as respostas selecionadas
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });

    // Limpa todos os feedbacks
    document.querySelectorAll('.feedback').forEach(fb => {
        fb.textContent = '';
        fb.className = 'feedback';
    });

    // Reabilita todos os botões
    document.querySelectorAll('.btn-submit').forEach(btn => {
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
    });
}

// ============================================
// ACESSIBILIDADE: Suporte a Teclado
// ============================================

document.addEventListener('keydown', function(event) {
    // Se pressionar Enter em um botão, dispara o clique
    if (event.key === 'Enter' && event.target.classList.contains('btn-submit')) {
        event.target.click();
    }
});

// ============================================
// Ao carregar a página, prepara o quiz
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Todos os feedbacks começam vazios e invisíveis
    document.querySelectorAll('.feedback').forEach(fb => {
        fb.textContent = '';
        fb.className = 'feedback';
    });

    console.log('Quiz M01 carregado e pronto!');
});