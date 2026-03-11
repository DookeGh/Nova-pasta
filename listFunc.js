
const clientes = document.getElementById("listaClientes");
fetch("https://crudcrud.com/api/ede4542b48224c91a899453a9adfae69/clientes")
.then(resposta => resposta.json())
.then((listaDeClientes) => {
    listaDeClientes.forEach(cliente => {
        
        const item = document.createElement("li");
        item.innerHTML =`${cliente.descricao}` + ` ID:${cliente._id}`;  
        clientes.appendChild(item);
    });
});

document.getElementById("add").addEventListener("click", ()=>{
    const nome = document.getElementById("cliente").value;
    const email = document.getElementById("email").value;
    const descricao = nome + " - " + email;
    
    fetch("https://crudcrud.com/api/ede4542b48224c91a899453a9adfae69/clientes", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({descricao : descricao})
        })
        .then(resposta => resposta.json())
        .then((cliente) =>{
            const item = document.createElement("li");
            item.innerHTML = `${cliente.descricao}` + ` ID:${cliente._id}`;
            clientes.appendChild(item);
        })
});
document.getElementById("deletar").addEventListener("click", ()=>{
    const idd = document.getElementById("idel").value;
    fetch(`https://crudcrud.com/api/ede4542b48224c91a899453a9adfae69/clientes/${idd}`, {
         method: "DELETE",

         headers: {
            "Content-Type": "application/json"
        },
});
})
document.getElementById("deletar").addEventListener("click", ()=>{
location.reload()
})

        