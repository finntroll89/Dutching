let oddCount = 4;
const MAX_ODDS = 30;
const MAX_VALOR = 100000000000;

/* ======================
   INICIALIZAÇÃO
====================== */
document.addEventListener("DOMContentLoaded", () => {
    bindOdds();
});

/* ======================
   LIGAR EVENTOS NAS ODDS
====================== */
function bindOdds() {
    document.querySelectorAll(".odd").forEach(input => {
        input.oninput = () => {
            formatOddInput(input);
            calcularDutching();
        };
    });
}

/* ======================
   ADICIONAR ODD (SEM COLUNA COPIAR)
====================== */
function adicionarOdd() {
    if (oddCount >= MAX_ODDS) {
        alert("Limite máximo de 30 odds atingido.");
        return;
    }

    oddCount++;

    const table = document.getElementById("oddsTable");
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>
            <span class="odd-number">${oddCount}°</span>
            <input type="text" class="odd">
        </td>
        <td class="investimento"></td>
        <td class="retorno"></td>
    `;

    table.appendChild(tr);
    bindOdds();
}

/* ======================
   CÁLCULO DUTCHING
====================== */
function calcularDutching() {
    const investimentoInput = document.getElementById("investimento");

    let investimentoTotal = parseFloat(
        investimentoInput.value.replace(/\./g, "").replace(",", ".")
    );

    if (isNaN(investimentoTotal) || investimentoTotal <= 0) return;

    const odds = document.querySelectorAll(".odd");
    let totalProb = 0;
    let retornoFinal = 0;

    odds.forEach(o => {
        let odd = parseFloat(o.value.replace(/\./g, "").replace(",", "."));
        if (!isNaN(odd) && odd > 0) totalProb += 1 / odd;
    });

    if (totalProb === 0) return;

    odds.forEach(o => {
        let odd = parseFloat(o.value.replace(/\./g, "").replace(",", "."));
        const tr = o.closest("tr");
        const investimentoTd = tr.querySelector(".investimento");
        const retornoTd = tr.querySelector(".retorno");

        if (isNaN(odd) || odd <= 0) {
            investimentoTd.innerHTML = "";
            retornoTd.innerHTML = "";
            return;
        }

        let investimento = (investimentoTotal / totalProb) * (1 / odd);
        let retorno = investimento * odd;
        retornoFinal = retorno;

        investimentoTd.innerHTML = `
            <div class="investimento-box">
                <span class="investimento-valor">
                    ${investimento.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </span>
                <button class="copy-btn" onclick="copiarTexto(this)" title="Copiar valor">📋</button>
            </div>
        `;

        retornoTd.innerText = retorno.toLocaleString("pt-BR", {
            minimumFractionDigits: 2
        });
    });

    const lucro = retornoFinal - investimentoTotal;

    document.getElementById("lucro").className =
        lucro >= 0 ? "result profit" : "result loss";

    document.getElementById("lucro").innerText =
        (lucro >= 0 ? "Lucro: R$ " : "Perda: R$ ") +
        Math.abs(lucro).toLocaleString("pt-BR", { minimumFractionDigits: 2 });

    document.getElementById("retorno").innerText =
        "Retorno total: R$ " +
        retornoFinal.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
}

/* ======================
   FORMATAÇÃO + LIMITES
====================== */
function formatOddInput(input) {
    let raw = input.value.replace(/[^\d]/g, "");
    let num = parseFloat(raw) / 100;
    if (num > MAX_VALOR) num = MAX_VALOR;

    input.value = isNaN(num)
        ? ""
        : num.toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
          });
}

function formatInvestimento(input) {
    let raw = input.value.replace(/[^\d]/g, "");
    let num = parseFloat(raw) / 100;
    if (num > MAX_VALOR) num = MAX_VALOR;

    input.value = num.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    calcularDutching();
}

/* ======================
   COPIAR (INVESTIMENTO)
====================== */
function copiarTexto(btn) {
    const valor = btn.previousElementSibling.innerText;
    navigator.clipboard.writeText(valor);

    btn.innerText = "✔";
    setTimeout(() => (btn.innerText = "📋"), 1000);
}

/* ======================
   COPIAR PIX / CRIPTO / PICPAY
====================== */
function copyText(texto) {
    navigator.clipboard.writeText(texto);
    alert("Copiado!");
}

/* ======================
   REINICIAR TUDO (ABSOLUTO)
====================== */
function reiniciarCalculadora() {
    window.location.reload();
}

