let form = document.querySelector('form')
let tbody = document.querySelector('#tabledata') 
let users = JSON.parse(localStorage.getItem('users')) || []


form.addEventListener('submit',(e)=> {
    e.preventDefault()
    let nom = document.querySelector('#nom').value
    let prenom = document.querySelector('#prenom').value
    let adresse = document.querySelector('#adresse').value
    let email = document.querySelector('#email').value
    let NewUser = {
        nom : nom,
        prenom: prenom,
        adresse: adresse,
        email: email
    }

    users.push(NewUser)
    form.reset()
    // declarer variable users 

    localStorage.setItem("users",JSON.stringify(users))

    tbody.innerHTML =""

    users.forEach((user,index) => {
        tbody.innerHTML += `
        <tr>
         <td>${user.nom}</td>
         <td>${user.prenom}</td>
         <td>${user.adresse}</td>
         <td>${user.email}</td>
         <td>
   <button class="normal" onclick="modifier(${index})">Modifier</button>
</td>
<td>
   <button class="delete" onclick="supprimer(${index})">Supprimer</button>
</td>
        </tr>
        `
    });
    
})

  users.forEach((user,index) => {
        tbody.innerHTML += `
        <tr>
         <td>${user.nom}</td>
         <td>${user.prenom}</td>
         <td>${user.adresse}</td>
         <td>${user.email}</td>
        <td>
   <button class="normal" onclick="modifier(${index})">Modifier</button>
</td>
<td>
   <button class="delete" onclick="supprimer(${index})">Supprimer</button>
</td>
        `
    });

let indexencour = null

function modifier(index){
    formUpdate.style.display = 'block'
    let data = JSON.parse(localStorage.getItem('users'))
    // var objet = data.find(obj === Object.index === Number(index))
    var objet = data[index]
    indexencour = index
    document.querySelector('#Up_nom').value = objet.nom
    document.querySelector('#Up_prenom').value = objet.prenom
    document.querySelector('#Up_adresse').value = objet.adresse
    document.querySelector('#Up_email').value = objet.email
}
function update(){
    let data = JSON.parse(localStorage.getItem('users'))
    let nom = document.querySelector('#Up_nom').value
    let prenom = document.querySelector('#Up_prenom').value
    let adresse = document.querySelector('#Up_adresse').value
    let email = document.querySelector('#Up_email').value

    data[indexencour] = {
        nom: nom,
        prenom: prenom,
        adresse: adresse,
        email: email
    }

    localStorage.setItem("users", JSON.stringify(data))

    formUpdate.style.display = "none"

    location.reload()
}

let formUpdate = document.querySelector("#update")
formUpdate.style.display = 'none'


function supprimer(index){

    let data = JSON.parse(localStorage.getItem('users'))

    data.splice(index,1)

    localStorage.setItem("users", JSON.stringify(data))

    location.reload()

}
// let dismodif = document.querySelector('.modif')

// dismodif.addEventListener('click',() => {
//     formUpdate.style.display = 'block'

// })