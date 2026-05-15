const wellnessMessages = [
    "Hora de hidratar-se.",
    "Respire profundamente por alguns segundos.",
    "Foco no próximo passo.",
    "Organize uma tarefa por vez.",
    "Presença antes da pressa."
];

function updateWellnessMessage() {
    const hours = new Date().getHours();
    const index = hours % wellnessMessages.length;
    const msgElement = document.getElementById("wellness-message");
    if (msgElement && msgElement.textContent !== wellnessMessages[index]) {
        msgElement.style.opacity = 0;
        setTimeout(() => {
            msgElement.textContent = wellnessMessages[index];
            msgElement.style.opacity = 1;
        }, 500);
    }
}

// Dados fictÃ­cios para o grÃ¡fico de e-mails
        const emailData = [
            { day: 'Seg', count: 120 },
            { day: 'Ter', count: 85 },
            { day: 'Qua', count: 150 },
            { day: 'Qui', count: 65 },
            { day: 'Sex', count: 40 },
            { day: 'SÃ¡b', count: 10 },
            { day: 'Dom', count: 5 }
        ];

        function renderEmailChart() {
            const chartContainer = document.getElementById('email-chart');
            const maxCount = Math.max(...emailData.map(d => d.count));

            emailData.forEach(data => {
                // Altura percentual baseada no maior valor
                const heightPercent = (data.count / maxCount) * 100;

                // CriaÃ§Ã£o da barra
                const wrapper = document.createElement('div');
                wrapper.className = 'bar-wrapper';

                const bar = document.createElement('div');
                bar.className = 'bar';
                bar.style.height = `${heightPercent}%`;
                bar.setAttribute('data-tooltip', `${data.count} e-mails`);

                const label = document.createElement('span');
                label.className = 'day-label';
                label.textContent = data.day;

                wrapper.appendChild(bar);
                wrapper.appendChild(label);
                chartContainer.appendChild(wrapper);
            });
        }

        function updateDashboard() {
            const now = new Date();
            const hours = now.getHours();

            // Cumprimento dinÃ¢mico
            let greeting = 'Boa noite';
            if (hours >= 5 && hours < 12) greeting = 'Bom dia';
            else if (hours >= 12 && hours < 18) greeting = 'Boa tarde';

            document.getElementById('greeting-text').textContent = `${greeting}, GIULIANA`;

            // RelÃ³gio
            const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            document.getElementById('time-text').textContent = timeStr;

            // Data formatada
            const options = { weekday: 'long', day: 'numeric', month: 'long' };
            const dateStr = now.toLocaleDateString('pt-BR', options);
            const capitalizedDateStr = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
            document.getElementById('date-text').textContent = capitalizedDateStr;
        }

        function updateMoonPhase() {
            const d = new Date();
            const cycle = 29.53;
            const knownNewMoon = new Date('2024-01-11T11:57:00Z');
            const daysSince = (d - knownNewMoon) / (1000 * 60 * 60 * 24);
            const phase = (daysSince % cycle) / cycle;

            let phaseText = "Nova";
            if (phase < 0.03 || phase > 0.97) phaseText = "Nova";
            else if (phase < 0.22) phaseText = "Crescente";
            else if (phase < 0.28) phaseText = "Quarto Crescente";
            else if (phase < 0.47) phaseText = "Gibosa Crescente";
            else if (phase < 0.53) phaseText = "Cheia";
            else if (phase < 0.72) phaseText = "Gibosa Minguante";
            else if (phase < 0.78) phaseText = "Quarto Minguante";
            else phaseText = "Minguante";

            document.getElementById('moon-phase-text').textContent = phaseText;
        }

        // InicializaÃ§Ã£o
        updateDashboard();
        updateMoonPhase();
    updateWellnessMessage();
        renderEmailChart();

        // Atualiza a cada segundo para o relÃ³gio
        setInterval(updateDashboard, 1000);
    setInterval(updateWellnessMessage, 60000);

