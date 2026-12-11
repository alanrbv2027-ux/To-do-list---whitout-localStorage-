
// Array que guarda nossas tarefas na memória
    let tarefas = [];
    let filtroAtual= 'todas';
// Selecionando os elementos do HTML
    const formTarefa = document.getElementById('formTarefa');
    const inputTarefa = document.getElementById('inputTarefa');
    const listaTarefas = document.getElementById('listaTarefas');
    const contadorPendentes = document.getElementById('contadorPendentes');
// CREATE: Adcionar nova tarefa
formTarefa.addEventListener('submit', function(evento) {
    evento.preventDefault(); // evita a sobrecarga da página
    const texto = inputTarefa.value.trim();
    if (texto === '') return;
    const novaTarefa = {
        id: Date.now(), // Gera um número único baseado no tempo atual
        texto: texto,
        concluida: false
    };
    tarefas.push(novaTarefa)
    inputTarefa.value = ''; //limpa o campo
    renderizarTarefas();
});

//READ: Exibir as tarefas na tela de acordo com o filtro
function renderizarTarefas() {
    listaTarefas.innerHTML = '';

    const tarefasFiltradas = tarefas.filter(tarefa=> {
        if (filtroAtual === 'pendentes') return !tarefa.concluida;
        if (filtroAtual === 'concluidas') return tarefa.concluida;
        return true; //'todas'
    });

//Cria o HTML de cada linha (<li>)
tarefasFiltradas.forEach(tarefa => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';

        li.innerHTML = `
          <div class="form-check d-flex align-items-center gap-2">
            <input 
              class="form-check-input mt-0" 
              type="checkbox" 
              ${tarefa.concluida ? 'checked' : ''} 
              onchange="alternarConclusao(${tarefa.id})"
            >
            <span class="${tarefa.concluida ? 'tarefa-concluida' : ''}">
              ${tarefa.texto}
            </span>
          </div>

          <div class="btn-group">
            <button class="btn btn-sm btn-outline-warning" onclick="editarTarefa(${tarefa.id})">Editar</button>
            <button class="btn btn-sm btn-outline-danger" onclick="excluirTarefa(${tarefa.id})">Excluir</button>
          </div>
        `;

        listaTarefas.appendChild(li);
      });

      atualizarContador();
    }
// UPDATE (PARTE 1): Marcar ou desmarcar como concluída
        function alternarConclusao(id) {
            tarefas= tarefas.map(tarefa => {
                if (tarefa.id === id) {
                    return{...tarefa, concluida:!tarefa.concluida};
                }
                return tarefa;
            });
            renderizarTarefas();
        }
// UPDATE(PARTE 2): Editar o texto da tarefa
        function editarTarefa(id) {
            const tarefaAlvo = tarefas.find( t => t.id === id);
            const novoTexto = prompt('Edite sua tarefa', tarefaAlvo.texto );

            if (novoTexto !== null && novoTexto.trim() !== '') {
                tarefaAlvo.texto = novoTexto.trim();
                renderizarTarefas();
            }
        }

        //Delete: remover tarefa
      function excluirTarefa(id) {
      tarefas = tarefas.filter(tarefa => tarefa.id !== id);
      renderizarTarefas();
    }

    // Controle dos botões de filtro
// Seleciona todos os botões dentro do grupo de filtros
const botoesFiltro = document.querySelectorAll('#filtrosGrupo button');

botoesFiltro.forEach(botao => {
  botao.addEventListener('click', () => {
    // 1. Remove o preenchimento escuro ('active') de TODOS os botões
    botoesFiltro.forEach(b => b.classList.remove('active'));

    // 2. Deixa escuro APENAS o botão que acabou de ser clicado
    botao.classList.add('active');

    // 3. Tira o foco residual do navegador para manter o efeito hover suave
    botao.blur();

    // 4. Atualiza o filtro e redesenha a lista
    filtroAtual = botao.dataset.filtro;
    renderizarTarefas();
  });
});

    // Atualiza o contador no rodapé
    function atualizarContador() {
      const pendentes = tarefas.filter(t => !t.concluida).length;
      const textoPlural = pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes';
      contadorPendentes.textContent = `${pendentes} ${textoPlural}`;
    }


