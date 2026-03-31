const tasks = [];

function aggiungiTask(e) {
    e.preventDefault();
    const to_do = document.querySelector("#to_do").value.trim();
    if (to_do === ""){
        alert("Inserisci un valore!");
        return;
    }
    const task = {
                    testo: to_do,
                    fatto: false
                 };
    tasks.push(task);
    popolaLista();
}

function popolaLista(){

    const lista = document.querySelector("#to_do_list");
    
    while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }

    tasks.forEach((item, i) => {

        const li = document.createElement('li');
        li.innerHTML = `<input type="checkbox" id="c_${i}"> ${item.testo}`;

        const chk = li.querySelector("input[type='checkbox']");
        
        if (item.fatto === true) {
            chk.checked = true;
            li.classList.add('fatto');
        } else {
            chk.checked = false;
            li.classList.remove('fatto');
        }
        
        chk.addEventListener('change',() => {
            item.fatto = chk.checked;
            if (chk.checked) {
                li.classList.add('fatto');
            } else {
                li.classList.remove('fatto');
            }
        });

        lista.appendChild(li);

    });

}

const to_do_form = document.querySelector("#to_do_form");

to_do_form.addEventListener('submit',aggiungiTask);