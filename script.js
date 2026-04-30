// Gerenciamento de Dados (Componentes dinâmicos)
const features = [
    {
        title: "LLMs no Workflow",
        desc: "Integre GPT-4 e Claude diretamente em suas aplicações via API para processamento de linguagem natural."
    },
    {
        title: "Automação de Código",
        desc: "Crie agentes de IA que escrevem, testam e documentam funções complexas em Python, JS e Rust."
    },
    {
        title: "Arquitetura de Dados",
        desc: "Aprenda a estruturar bancos de dados vetoriais para sistemas de busca semântica (RAG)."
    }
];

const faqs = [
    {
        q: "Preciso ser um programador sênior?",
        a: "Não, mas é necessário conhecimento básico de lógica de programação. O foco é elevar seu nível atual com IA."
    },
    {
        q: "O curso foca em quais linguagens?",
        a: "Principalmente Python e JavaScript, as linguagens líderes no ecossistema de Inteligência Artificial."
    }
];

// Inicialização de Componentes
document.addEventListener('DOMContentLoaded', () => {
    renderFeatures();
    renderAccordion();
    setupAccessibility();
});

function renderFeatures() {
    const container = document.querySelector('.grid-features');
    container.innerHTML = features.map(item => `
        <div class="card">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </div>
    `).join('');
}

function renderAccordion() {
    const container = document.getElementById('accordion-container');
    container.innerHTML = faqs.map((item, index) => `
        <div class="accordion-item">
            <div class="accordion-header" onclick="toggleAccordion(${index})">
                ${item.q} <span>+</span>
            </div>
            <div class="accordion-content" id="faq-${index}">
                <p style="padding: 20px 0">${item.a}</p>
            </div>
        </div>
    `).join('');
}

function toggleAccordion(index) {
    const content = document.getElementById(`faq-${index}`);
    const isOpen = content.style.maxHeight !== '0px' && content.style.maxHeight !== '';
    
    document.querySelectorAll('.accordion-content').forEach(el => el.style.maxHeight = '0');
    if (!isOpen) {
        content.style.maxHeight = '200px';
    }
}

// Lógica de Acessibilidade
function setupAccessibility() {
    let currentFontSize = 16;
    const body = document.body;

    document.getElementById('font-up').addEventListener('click', () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            body.style.fontSize = currentFontSize + 'px';
        }
    });

    document.getElementById('font-down').addEventListener('click', () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            body.style.fontSize = currentFontSize + 'px';
        }
    });

    document.getElementById('toggle-contrast').addEventListener('click', () => {
        body.classList.toggle('high-contrast');
    });
}