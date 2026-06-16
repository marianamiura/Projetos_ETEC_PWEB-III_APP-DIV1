const apiUrl = 'http://localhost/Projetos_ETEC_PWEB-III_Div1/api/produto/';

document.getElementById('frmProdutos').addEventListener('submit', function (event) {
    event.preventDefault();
    let nome = document.getElementById('nome').value;
    fetch(`${apiUrl}iproduto.php?jsn=${JSON.stringify({ nome })}`)
        .then(response => response.text())
        .then(() => {
            alert('Produto cadastrado!');
            window.location.reload();
        });
});

function carregarprodutos() {
    fetch(`${apiUrl}sprodutos.php`)
        .then(response => response.json())
        .then(data => {
            let gridProduto= document.getElementById('gridProduto');
            gridProduto.innerHTML = '';
            data.forEach(ds => {
                gridProduto.innerHTML += `
                            <div class="row mt-2">
                                <div class="col-sm-3">${ds.nome}</div>
                                <div class="col-sm-2">${ds.vlvenda}</div>
                                <div class="col-sm-2">${ds.catid}</div>
                                <div class="col-sm-4">
                                    <button class="btn btn-warning" onclick="editarproduto(${ds.id}, '${ds.nome}', '${ds.vlvenda}', '${ds.catid}')">Editar</button>
                                    <button class="btn btn-danger" onclick="deletarproduto(${ds.id}, '${ds.nome}')">Excluir</button>
                                </div>
                            </div>`;
            });
        });
}

function editarproduto(id,nome,vlvenda,catid) {
    document.getElementById('nome').value = nome;
    const btn = document.querySelector('#frmProduto tton[type="submit"]');
    btn.textContent = 'ATUALIZAR';
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-success');
    btn.onclick = function (event) {
        event.preventDefault();
        let unome = document.getElementById('nome').value;
        fetch(`${apiUrl}uproduto.php?jsn=${JSON.stringify({ nome: unome,vlvenda,catid, id })}`)
            .then(response => response.text())
            .then(() => {
                alert('Produto alterado!');
                window.location.reload();
            });
    }
}

function deletarproduto(id, nome) {
    document.getElementById('nome').value = 'Deseja realmente excluir ' + nome;
    const btn = document.querySelector('#frmProduto button[type="submit"]');
    const txt = document.querySelector('#frmProduto input[type="text"]');
    btn.textContent = 'EXCLUIR';
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-danger');
    txt.classList.add('text-danger');
    btn.onclick = function (event) {
        event.preventDefault();
        fetch(`${apiUrl}dproduto.php?jsn=${JSON.stringify({ id })}`)
            .then(response => response.text())
            .then(() => {
                alert('Produto Excluido!');
                window.location.reload();
            });
    }
}
window.onload = carregarprodutos;