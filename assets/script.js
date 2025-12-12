const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

// -------------------------
// Récupération des flèches
// -------------------------

const arrowRight = document.querySelector(".arrow_right");
const arrowLeft = document.querySelector(".arrow_left");

// Tests des flèches
arrowRight.addEventListener("click", function() 
{ console.log("Flèche droite cliquée"); });

arrowLeft.addEventListener("click", function() 
{ console.log("Flèche gauche cliquée"); });

// combien de slides
console.log("Nombre total de slides :", slides.length);

// -------------------------
// Création des bullets
// -------------------------

const dotsContainer = document.querySelector(".dots");

// Créer les bullets points

// i = index slide,donc i = 0 car cest le debut tant que i < nombre de slides, on incrémente i de 1
for (let i = 0; i < slides.length; i++) {
	const dot = document.createElement("div");
	dot.classList.add("dot");

	// Premier bullet = bullet actif
	if (i === 0) {
		dot.classList.add("dot_selected");
	}

	dotsContainer.appendChild(dot);
}

console.log("Bullets créés en fonction de slides.length");

// -------------------------
// FAIRE DÉFILER LES SLIDES
// -------------------------

// Récupérer tous les bullets créés
const dots = document.querySelectorAll(".dot");

// Récupérer l’image et le texte
const bannerImg = document.querySelector(".banner-img");
const bannerText = document.querySelector("#banner p");

let currentSlide = 0; // Slide de départ
console.log("Slide actuelle au démarrage :", currentSlide);

// -------------------------
// FLÈCHE DROITE
// -------------------------
arrowRight.addEventListener("click", function () {

	console.log(" CLIC DROITE — AVANT :", currentSlide);

	// On avance d'une slide
	currentSlide++;

	// si on dépasse la dernière slide, on revient à la première
	if (currentSlide >= slides.length) {
		currentSlide = 0;
		console.log("dernière slide dépassée, retour à 0");
	}

	console.log(" CLIC DROITE — APRÈS :", currentSlide);

	// Mise à jour de l'image
	bannerImg.src = "./assets/images/slideshow/" + slides[currentSlide].image;

	// Mise à jour du texte
	bannerText.innerHTML = slides[currentSlide].tagLine;

	// Mise à jour des bullets
	dots.forEach(dot => dot.classList.remove("dot_selected"));
	dots[currentSlide].classList.add("dot_selected");
});

// -------------------------
// FLÈCHE GAUCHE
// -------------------------
arrowLeft.addEventListener("click", function () {

	console.log(" CLIC GAUCHE — AVANT :", currentSlide);

	// On recule d'une slide
	currentSlide--;

	// si on passe avant la première slide, on va à la dernière
	if (currentSlide < 0) {
		currentSlide = slides.length - 1;
		console.log("dernière slide dépassée, retour à 0");
	}

	console.log(" CLIC GAUCHE — APRÈS :", currentSlide);

	// Mise à jour de l'image
	bannerImg.src = "./assets/images/slideshow/" + slides[currentSlide].image;

	// Mise à jour du texte
	bannerText.innerHTML = slides[currentSlide].tagLine;

	// Mise à jour des bullets
	dots.forEach(dot => dot.classList.remove("dot_selected"));
	dots[currentSlide].classList.add("dot_selected");
});