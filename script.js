const inputBox = document.getElementById("input-box");
const listConteiner = document.getElementById("list-conteiner")
function addTask(){
    if(inputBox.value === ''){ /* el value es lo que se recepciona del usuario*/
        alert("tendrías que escribir una tarea a completar")
    } else{
        let li = document.createElement("li") /* si no hay un valor vacío creará un li con la tarea que escriba el usuario*/
        li.innerHTML = inputBox.value
        listConteiner.appendChild(li) /* la tarea se agregara a lo ultimo del listado */
        let span = document.createElement("span")
        span.innerHTML = "\u00d7"  /* es un X que se va hacer cuando completemos la tarea */
        li.appendChild(span)
    }
    inputBox.value =""; /* borra el texto escrito anteriormente una vez agregada la tarea */
    saveData()
}

listConteiner.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){ /* si se hace click en li si se hace la accion, y lo lee gracias a tagName */
        e.target.classList.toggle("checked"); 
        saveData()
        /* classList accede a la lista de class, li en este caso y .toggle("checked") agrega la clase checked si no la tiene, y la quita si ya la tiene*/ 
    } else if (e.target.tagName ==="SPAN"){/* si hacemos click en la cruz, se eliminara la tarea */
        e.target.parentElement.remove();
        saveData()
    }
},false);

function saveData(){ /* no se pierden los datos porque los guarda en "data" */
    localStorage.setItem("data", listConteiner.innerHTML)
}

function showTask (){
    listConteiner.innerHTML = localStorage.getItem("data")  /* de esta manera, recuperaremos y se reposicionaran las lista de items guardadas en data */ 
}

showTask()

/* cuando haces click sobre un LI, se cumple la tarea, y haciendo accion la clase checked tachando el texto y pone el circulo con X como lo dice el CSS */

