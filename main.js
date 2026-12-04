

// const year = document.querySelector('[data-year]');
// if (year) year.textContent = new Date().getFullYear();



const ingredient = document.getElementById("ingredient");
const ingredient_body = document.getElementById("ingredient-body");
const ingredient_svg = document.getElementById("ingredient-svg");
const nutrition = document.getElementById("nutrition");
const nutrition_body = document.getElementById("nutrition-body");
const nutrition_svg = document.getElementById("nutrition-svg");



ingredient.addEventListener("click", () => {
    ingredient_body.classList.toggle("hidden");
    ingredient_svg.classList.toggle("rotate");
})

nutrition.addEventListener("click", () => {
    nutrition_body.classList.toggle("hidden");
    nutrition_svg.classList.toggle("rotate");
})


const maple = document.getElementById("maple");
const cinnamon = document.getElementById("cinnamon");


let mapleTime;
let cinnamonTime;


maple.addEventListener("mouseover", () => {
    
    mapleTime = setTimeout(() => {
        maple.src = "assets/maplebag.webp";
    }, 1000);
});

maple.addEventListener("mouseleave", () => {
    clearTimeout(mapleTime);
    maple.src = "assets/maplebox.png";
});

cinnamon.addEventListener("mouseover", () => {

    cinnamonTime = setTimeout(() => {
        cinnamon.src = "assets/cinnamonbag.webp";
    }, 1000);
});

cinnamon.addEventListener("mouseleave", () => {
    clearTimeout(cinnamonTime);
    cinnamon.src = "assets/cinnamonbox.png";
});



// ---------------------------------------------------------------------------

const preview = document.getElementById("image-preview-holder");
let pictures = [
    "assets/blueberrybox.webp",
    "assets/blueberrybag.webp",
    "assets/blueberrygraphic.jpg",
    "assets/blueberrydish.webp",
    "assets/blueberrymanywaffles.webp",
]

const one = document.getElementById("1");
const two = document.getElementById("2");
const three = document.getElementById("3");
const four = document.getElementById("4");
const five = document.getElementById("5");

function remove_class(name) {
    one.classList.remove("border-thick");
    two.classList.remove("border-thick");
    three.classList.remove("border-thick");
    four.classList.remove("border-thick");
    five.classList.remove("border-thick");

}

one.addEventListener("click", () => {
    remove_class();
    one.classList.add("border-thick");
    preview.style.backgroundImage = "url('assets/blueberrybox.webp')";
})

two.addEventListener("click", () => {
    remove_class();
    two.classList.add("border-thick");
     preview.style.backgroundImage = "url('assets/blueberrybag.png')";
})

three.addEventListener("click", () => {
    remove_class();
    three.classList.add("border-thick");
    preview.style.backgroundImage = "url('assets/blueberrygraphic.jpg')";
})

four.addEventListener("click", () => {
    remove_class();
    four.classList.add("border-thick");
     preview.style.backgroundImage = "url('assets/blueberrydish.webp')";
})
five.addEventListener("click", () => {
    remove_class();
    five.classList.add("border-thick");
    preview.style.backgroundImage = "url('assets/blueberrymanywaffles.webp')";
})


// search

const search = document.getElementById("search");
const x = document.getElementById("x");
const dropdown = document.getElementById("search-dropdown");
const logo = document.getElementById("logo");

search.addEventListener("click", () => {
    dropdown.classList.toggle("hidden");
    logo.classList.toggle("hidden");
})

x.addEventListener("click", () => {
    dropdown.classList.toggle("hidden");
    logo.classList.toggle("hidden");
})