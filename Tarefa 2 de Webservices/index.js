var selectedRow = null;
let val=0;
function onformsubmit() {
    validar();
    if(val==1){
    var formData = readFormData();
    if (selectedRow == null)
    insertNewRecord(formData);
    else
    updateRecord(formData);
    Resetar();
    }
}

function readFormData() {
    var formData = {};
    formData["NomeCad"] = document.getElementById("NomeCad").value;
    formData["IdadeCad"] = document.getElementById("IdadeCad").value;
    formData["NacionalidadeCad"] = document.getElementById("NacionalidadeCad").value;
    formData["ProfissaoCad"] = document.getElementById("ProfissaoCad").value;
    return formData;
}

function insertNewRecord(data) {
    var table = document.getElementById("listaCad").getElementsByTagName('tbody')[0];
    var newRow = table.insertRow(table.length);
    cell1 = newRow.insertCell(0);
    cell1.innerHTML = data.NomeCad;
    cell2 = newRow.insertCell(1);
    cell2.innerHTML = data.IdadeCad;
    cell3 = newRow.insertCell(2);
    cell3.innerHTML = data.NacionalidadeCad;
    cell4 = newRow.insertCell(3);
    cell4.innerHTML = data.ProfissaoCad;
    cell4 = newRow.insertCell(4);
    cell4.innerHTML = `<a onClick="onEdit(this)">Editar</a> <a onClick="onDelete(this)">Deletar</a>`;
}

function Resetar(){
    document.getElementById("NomeCad").value = "";
    document.getElementById("IdadeCad").value = "";
    document.getElementById("NacionalidadeCad").value = "";
    document.getElementById("ProfissaoCad").value = "";
    var selectedRow = null;
}

function onEdit(td) {
    selectedRow = td.parentElement.parentElement;
    document.getElementById("NomeCad").value = selectedRow.cells[0].innerHTML;
    document.getElementById("IdadeCad").value = selectedRow.cells[1].innerHTML;
    document.getElementById("NacionalidadeCad").value = selectedRow.cells[2].innerHTML;
    document.getElementById("ProfissaoCad").value = selectedRow.cells[3].innerHTML;
}

function onDelete(td) {
    if (confirm('Deseja realmente deletar este cadastro?')) {
        row = td.parentElement.parentElement;
        document.getElementById("listaCad").deleteRow(row.rowIndex);
        Resetar();
    }
}

function updateRecord(formData) {
    selectedRow.cells[0].innerHTML = formData.NomeCad;
    selectedRow.cells[1].innerHTML = formData.IdadeCad;
    selectedRow.cells[2].innerHTML = formData.NacionalidadeCad;
    selectedRow.cells[3].innerHTML = formData.ProfissaoCad;
}

function validar() {
    if (document.getElementById("NomeCad").value == "") {
        alert("Por favor, preencha todos os campos.");
    } 
    else if (document.getElementById("IdadeCad").value == "") {
        alert("Por favor, preencha todos os campos.");
    } 
    else if (document.getElementById("NacionalidadeCad").value == "") {
        alert("Por favor, preencha todos os campos.");
    } 
    else if (document.getElementById("ProfissaoCad").value == "") {
        alert("Por favor, preencha todos os campos.");
    } 
    else {
        val = 1;
    }
}