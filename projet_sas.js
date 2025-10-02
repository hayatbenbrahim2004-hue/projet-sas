const prompt = require('prompt-sync')()

class Livre{
    constructor (id , titre , auteur , annee , disponible ){
        this.id = id ;
        this.titre = titre ;
        this.auteur = auteur ;
        this.annee = annee ;
        this.diponible = disponible ;
    }
}


let bibliotheque = [];



function ajouterLivre() {
    let informatin
    let id = prompt("entrer id du livre");
    let titre = prompt("entrer le titre du livre");
    let auteur = prompt("entrer auteur du livre ");
    let annee = prompt("entrer annee du livre");
    let disponible = prompt("est-ce-que le livre est disponible");
    bibliotheque.push( new Livre(id , titre , auteur , annee , disponible) );
    }
    


function ajouterPlusieursLivres(){
    let NomnreLivre = Number(prompt("combien de livres voullez-vous :"));
    for(let i = 0 ; i < NomnreLivre;i++){
        ajouterLivre();
    }
}


ajouterPlusieursLivres();
console.log(bibliotheque);

function menu(){
console.log("menu bibliotheque");

console.log("1.introduire un livre");
console.log("2.ajouter plusieurs livres");
console.log("3.afficher tous les livres");
console.log("4.trier les livres par titre");
console.log("5.trier les livres par annee de publication");
console.log("6.afficher uniquement les livres disponibles");
console.log("7.rechercher un livre par ID_livre");
console.log("8.quitter application");



let introduire = prompt("1.introduire un livre");
let ajouter = prompt("2.ajouter plusieurs livres");
let afficherTousLivre = prompt("3.afficher tous les livres");
let titre = prompt("4.trier les livres par titre");
let annee = prompt("5.trier les livres par annee de publication");
let afficherLivresDisponibles = prompt("6.afficher uniquement les livres disponibles");
let ID_livre = prompt("7.rechercher un livre par ID_livre");
let quitter = prompt("8.quitter application");

}

