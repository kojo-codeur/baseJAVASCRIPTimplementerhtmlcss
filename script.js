const btnVariable = document.getElementById('btnVariables');
const resultVariable = document.getElementById('resultVariables');

btnVariable.addEventListener('click', function(){
    let prenom = "Victoire";
    const age = 25;
    let estetudiant = true;
    let notes = [15,18 , 12]

    resultVariable.innerHTML = '<p><strong>Résultats des variables :</strong></p><p>Prénom : '+prenom+'</p> <p>Age : '+age+'</p><p>Est etudiant: '+estetudiant+'</p><p>Notes: '+notes.join(',')+'';


});

const btnOperations = document.getElementById('btnOperations');
const resultOperation = document.getElementById('resultOperation');

btnOperations.addEventListener('click', function(){
    let a = 20;
    let b = 10;

    let addition  = a + b;
    let soustraction = a - b;
    let multiplication = a * b;
    let division = a / b;
    let modulo = a % b;

    resultOperation.innerHTML = '<p><strong>Résultats des Opreation sur '+a+' et '+b+':</strong></p><p>Addition : '+addition+'</p> <p>Soustraction : '+soustraction+'</p><p>multiplication: '+multiplication+'</p><p>division: '+division+' <p>Modulo: '+modulo+'</p>';

});

const btnFonctionSimple = document.getElementById('btnFonctionSimple');
const resultFonctionSimple = document.getElementById('resultFonctionSimple');

function direBonjour(){
    return "Bonjour ! Bienvenue dans l'apprentissage de JavaScript !";
}

btnFonctionSimple.addEventListener('click', function(){
    resultFonctionSimple.innerHTML = '<p>'+direBonjour()+'</p>';
});

const btnSaluer = document.getElementById('btnSaluer');
const inputNom = document.getElementById('inputNom');
const resultSaluer = document.getElementById('resultSaluer');

function saluerPersonne(nom){
    return 'Bonjour '+nom+' ! Ravie de vous rencontrer.';
}

btnSaluer.addEventListener('click', function(){
    const nom = inputNom.value.trim();

    if(nom == ""){
        resultSaluer.innerHTML = '<p style="color: red;">Veuillez entrer un nom !</p>';
        return;
    }
    
    resultSaluer.innerHTML = '<p>'+saluerPersonne(nom)+'</p>';
});

const btnVerifierAge = document.getElementById('btnVerifierAge');
const inputAge = document.getElementById('inputAge');
const resultAge = document.getElementById('resultAge');

btnVerifierAge.addEventListener('click', function(){
    let age = parseInt(inputAge.value);

    if(isNaN(age)){
        resultAge.innerHTML = "<p style='color:red'> Veuillez entre un age valide ! </p>";

        return;
    }

    let message = '';

    if(age < 0){
        message = "Age Invalide";
    }else if (age < 18){
        message = "A "+age+" ans Vous Etes mineur"
    }else if (age < 30){
        message = "A "+age+" ans Vous Etes majeur"
    }
    else if (age < 65){
        message = "A "+age+" ans Vous Etes actif"
    }else{
        message = "A "+age+" ans Vous Etes a la retraite. "
    }

    resultAge.innerHTML = "<p>"+message+"</p>";

});




const inputNote = document.getElementById('inputNote');
const btnEvaluerNote = document.getElementById('btnEvaluerNote');
const resultNote = document.getElementById('resultNote');

btnEvaluerNote.addEventListener('click', function(){
    let note = parseFloat(inputNote.value);

    if(isNaN(note) || note < 0 || note > 20){
        resultNote.innerHTML = "<p style='color: red;'> Note Invalide ! Etrez une note entre 0 et 20.</p>";
        return;
    }

    let apreciation = '';

    if(note >= 16){
        apreciation = "tres bien";
    }
    else if(note >= 14){
        apreciation = "Bien";
    }
    else if (note >= 12){
        apreciation = "Assez Bien";
    }
    else if(note >= 10){
        apreciation = "Passable";
    }else{
        apreciation = "Insuffisant";
    }

    resultNote.innerHTML="<p><strong> Note :"+ note+"/20</strong></p><p>Appréciation : "+apreciation+"</p>";
});


const btnGenererListe = document.getElementById('btnGenererListe');
const inputNobre = document.getElementById('inputNobre');
const resultListe = document.getElementById('resultListe');

btnGenererListe.addEventListener('click', function(){
    let nombre = parseInt(inputNobre.value);

    if(isNaN(nombre) || nombre < 0 || nombre > 10){
        resultListe.innerHTML = "<p style='color: red;'> Nombre Invalide ! Etrez une nombre entre 1 et 10.</p>";
        return;
    }

    let listeHTML = "<ul class='liste-courses'>";

    for(let i = 1; i <= nombre; i++){
        listeHTML += '<li>Element Numero '+i+' </li>';
    }

    listeHTML += "</ul>";
    resultListe.innerHTML = listeHTML;

});


let listeCources = [];

const btnAjouterCourses = document.getElementById('btnAjouterCourses');
const btnAfficheCourses = document.getElementById('btnAfficheCourses');
const btnViderCourses = document.getElementById('btnViderCourses');
const inputCourse = document.getElementById('inputCourse');
const resultCourses = document.getElementById('resultCourses');

btnAjouterCourses.addEventListener('click', function(){
    let article = inputCourse.value.trim();

    if(article === ""){
        alert("Veuillez entre un article !");
        return;
    }

    listeCources.push(article);
    inputCourse.value = "";
    resultCourses.innerHTML = "<p style='color: green;'>"+article+" Ajouter a la liste! </p>";

});

btnAfficheCourses.addEventListener('click', function(){
    if(listeCources.length === 0){
        resultCourses.innerHTML = "<p>la liste de course est  vide !</p>";
        return;
    }
    let listeHTML = "<h4> Ma liste de course : </h4> <ul class='liste-courses'>";
    for(let articl of listeCources){
        listeHTML += "<li>"+articl+"</li>";
    }
    listeHTML += "</ul><strong> Totale :"+listeCources.length+" article(s) </stong></p>";

    resultCourses.innerHTML = listeHTML;
});

btnViderCourses.addEventListener('click', function(){
    if(listeCources.length == 0){
        resultCourses.innerHTML = "<p>la liste de course est déjà vide !</p>";
        return;
    }
    listeCources = [];
    resultCourses.innerHTML = "<p style='color: orange;'> liste de courses vidée ! </p>";
});

class Personne{
    constructor(nom, age){
        this.nom = nom;
        this.age = age;
        this.id = Date.now()
    }

    sePresenter(){
        return "je m'appelle "+this.nom+" et j'ai "+this.age+" ans";
    }

    estMajeur(){
        return this.age >= 18;
    }
}

let personnes = [];

const btnCreetPersonne = document.getElementById('btnCreetPersonne');
const inputPersonneNom = document.getElementById('inputPersonneNom');
const inputPersonnerAge = document.getElementById('inputPersonnerAge');
const btnAffichePersonnes = document.getElementById('btnAffichePersonnes');
const resultPersonnes = document.getElementById('resultPersonnes');

btnCreetPersonne.addEventListener('click', function(){
    let nom = inputPersonneNom.value.trim();
    let age = parseInt(inputPersonnerAge.value);

    if(nom === "" || isNaN(age) || age < 0){ 
        alert("Entrez un nom et un age valides!");
        return;
    }

    let nouvellePersonne = new Personne(nom,age); 
    personnes.push(nouvellePersonne);

    inputPersonneNom.value = "";
    inputPersonnerAge.value = "";

    let estMajeurText = nouvellePersonne.estMajeur() ? "Elle/il est majeur" : "Elle/il est mineur";
    
    resultPersonnes.innerHTML = "<p style='color: green;'> Personne créée avec succès! </p> <p> "
    +nouvellePersonne.sePresenter()+" </p> <p> "+estMajeurText+"</p>";

});

btnAffichePersonnes.addEventListener('click', function(){
    if(personnes.length === 0){
        resultPersonnes.innerHTML = "<p> Aucune personne créée </p>";
        return;
    }

    let html = "<h4>Liste des Personnes : </h4>";

    personnes.forEach((personne, index) =>{
        let majeurText = personne.estMajeur() ? "Majeur" : "Mineur";
        html += "<div class='tache-item'><div><strong>"+personne.nom+"</strong> "+personne.age+
        " Ans <br><small> "+majeurText+" </small> </div> <span> "+personne.sePresenter()+
        "</span></div>";
    });

    resultPersonnes.innerHTML = html;
});


class Calculateur{
    constructor(a,b){
        this.a = a;
        this.b = b;
    }

    addition(){
        return this.a +this.b;
    }

    soustraction(){
        return this.a - this.b;
    }

    multiplication(){
        return this.a * this.b;
    }

    division(){
        if(this.b === 0){
            return "erreur : Division par zero !";
        }
        return this.a / this.b;
    }
}

const btnAddition = document.getElementById("btnAddition");
const btnSoustraction = document.getElementById("btnSoustraction");
const btnMultiplication = document.getElementById("btnMultiplication");
const btnDivision = document.getElementById("btnDivision");
const resultCalcul = document.getElementById("resultCalcul");
const inputCalcA = document.getElementById("inputCalcA");
const inputCalcB = document.getElementById("inputCalcB");

function effectuerCalcul(operation){
    let a = parseFloat(inputCalcA.value);
    let b = parseFloat(inputCalcB.value);

    if(isNaN(a) || isNaN(b)){
        resultCalcul.innerHTML = "<p style='color: red'> Veuille entre le nombre valide !</p>";
        return;
    }

    let claculateur = new Calculateur(a, b);
    let resultat;
    let symbole;

    switch(operation){
        case'addition':
            resultat = claculateur.addition();
            symbole = '+';
            break;

        case'soustraction':
            resultat = claculateur.soustraction();
            symbole = '-';
            break;
        
        case'multiplication':
            resultat = claculateur.multiplication();
            symbole = '*';
            break;
        
        case'division':
            resultat = claculateur.division();
            symbole = '/';
            break;
    }

    resultCalcul.innerHTML = "<p><strong>Calcul : </strong></p><p>"+a+symbole+b+" = "+resultat+" </p>";
}

btnAddition.addEventListener('click', ()=> effectuerCalcul('addition'));
btnSoustraction.addEventListener('click', ()=> effectuerCalcul('soustraction'));
btnMultiplication.addEventListener('click', ()=> effectuerCalcul('multiplication'));
btnDivision.addEventListener('click', ()=> effectuerCalcul('division'));


class Tache {
    constructor(description, priorite = "moyenne") {
        this.id = Date.now();
        this.description = description;
        this.priorite = priorite;
        this.terminee = false;
        this.dateCreation = new Date();
        this.dateFin = null;
    }

    marquerTerminee() {
        this.terminee = true;
        this.dateFin = new Date();
    }

    marquerNonTerminee() {
        this.terminee = false;
        this.dateFin = null;
    }

    getInfo() {
        return {
            id: this.id,
            description: this.description,
            priorite: this.priorite,
            terminee: this.terminee,
            dateCreation: this.dateCreation.toLocaleDateString(),
            dateFin: this.dateFin ? this.dateFin.toLocaleDateString() : null
        };
    }
}

let taches = [];

const btnAjouterTache = document.getElementById('btnAjouterTache');
const btnAfficherTache = document.getElementById('btnAfficherTache');
const btnTacheNomTerminees = document.getElementById('btnTacheNomTerminees');
const btnTacheTerminees = document.getElementById('btnTacheTerminees');
const resultTache = document.getElementById('resultTache');
const btnStatistiques = document.getElementById('btnStatistiques');
const resultStats = document.getElementById('resultStats');
const inputTache = document.getElementById('inputTache');
const selectPriorite = document.getElementById('selectPriorite');

btnAjouterTache.addEventListener('click', function() {
    let description = inputTache.value.trim();
    let priorite = selectPriorite.value;

    if(description === "") {
        alert("Veuillez entrer votre description !");
        return;
    }

    let nouvelleTache = new Tache(description, priorite);
    taches.push(nouvelleTache);
    inputTache.value = "";
    resultTache.innerHTML = "<p style='color: green;'> Tâche : " + description + " ajoutée !</p>";
});

btnAfficherTache.addEventListener('click', function() {
    afficherTaches(taches);
});

btnTacheNomTerminees.addEventListener('click', function() {
    let tachesNonTerminees = taches.filter(tache => !tache.terminee);
    afficherTaches(tachesNonTerminees, "Tâches à faire");
});

btnTacheTerminees.addEventListener('click', function() {
    let tachesTerminees = taches.filter(tache => tache.terminee);
    afficherTaches(tachesTerminees, "Tâches terminées");
});

function afficherTaches(listeTaches, titre = "Toutes les tâches") {
    if(listeTaches.length === 0) {
        resultTache.innerHTML = "<p>Aucune tâche " + titre.toLowerCase() + "</p>";
        return;
    }

    let html = "<h4>" + titre + " (" + listeTaches.length + ")</h4>";

    listeTaches.forEach(tache => {
        let classeTerminee = tache.terminee ? "tache-terminee" : "";
        let texteBouton = tache.terminee ? "Marquer Non terminée" : "Marquer terminée";
        
        html += "<div class='tache-item '+classeTerminee+'><div><strong>"+tache.description+
        "</strong><br><small>Priorité : "+tache.priorite+" | Créée "+tache.dateCreation.toLocaleDateString()+
        "</small></div><div><button onclick='changerStatutTache("+tache.id+")' class='btn'>"+texteBouton+
        "</button><button onclick='supprimerTache("+tache.id+
        ")' class='btn btn-danger'>Supprimer</button></div></div>";
    });

    resultTache.innerHTML = html;
}

function changerStatutTache(id) {
    let tache = taches.find(t => t.id === id);

    if(tache) {
        if(tache.terminee) {
            tache.marquerNonTerminee();
        } else {
            tache.marquerTerminee();
        }
        afficherTaches(taches);
    }
}

function supprimerTache(id) {
    taches = taches.filter(t => t.id !== id);
    afficherTaches(taches);
}

btnStatistiques.addEventListener('click', function() {
    let total = taches.length;
    let terminees = taches.filter(t => t.terminee).length;
    let nonTerminees = total - terminees;
    let pourcentageTerminees = total > 0 ? Math.round((terminees / total) * 100) : 0;

    let parPriorite = {
        faible: taches.filter(t => t.priorite === "faible").length,
        moyenne: taches.filter(t => t.priorite === "moyenne").length,
        haute: taches.filter(t => t.priorite === "haute").length
    };

    resultStats.innerHTML = "<h4>Statistiques des tâches</h4><div class='stat-card'><p><strong>Total des tâches : </strong>"+total+
    "</p><p><strong>Tâches terminées : </strong>"+terminees+pourcentageTerminees+
    " %</p><p><strong>Tâches à faire : </strong>"+nonTerminees+"</p></div><div class='stat-card'><p><strong>Répartition par priorité : </strong></p><p>Faible : "+parPriorite.faible+
    "</p><p>Moyenne : "+parPriorite.moyenne+
    "</p><p>Haute : "+parPriorite.haute+"</p></div>";
});