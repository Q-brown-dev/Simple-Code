//Effect interaction

const mainOutput = document.getElementById("main");
//Header 
// Data One
const headerOption = document.getElementById("headerOption");
// const hoverText = document.querySelector(".hover-text");
// headerOption.addEventListener("mouseover", () => {
//     hoverText.style.display = "block";
// })
const headerMenu = document.getElementById("headerMenu")
headerOption.addEventListener("click", () => {
    headerMenu.classList.toggle("open")
});
const itemOne = document.querySelector(".item-one");
const dataOne = document.querySelector(".one-data");
itemOne.addEventListener("click", () => {
    mainOutput.textContent = dataOne.style.display = "flex";
})
// Color response 

const colorInput = document.getElementById("colorPicker");
const container = document.getElementById("colorBox");

colorInput.addEventListener("input", () => {
    container.style.backgroundColor = colorInput.value;
})
// const headerColor = document.getElementById("color-Input");
// headerColor.addEventListener("input", () => {
//     headerMenu.textContent = headerColor;
// })


//Hero
//Data one
hero = document.getElementById("heroOption");
const heroMenu = document.getElementById("heroMenu");
hero.addEventListener("click", () => {
    heroMenu.classList.toggle("open")
});

const itemOneForHero = document.querySelector(".item-one-hero");
const heroData = document.querySelector(".Hero-data");
itemOneForHero.addEventListener("click", () => {
    mainOutput.textContent = heroData.style.display = "block";
})

//Footer
//Data one
const footer = document.getElementById("footerOption");
const footerMenu = document.getElementById("footerMenu");
footer.addEventListener("click", () => {
    footerMenu.classList.toggle("open")
});

const itemOneForFooter = document.querySelector(".item-one-footer");
const footerData = document.querySelector(".footer-data");
itemOneForFooter.addEventListener("click", () => {
    mainOutput.textContent = footerData.style.display = "flex";
    // mainOutput.textContent = footerData.style.margin = "230px";
});


//Contact
// Contact form fake submit (frontend)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = document.getElementById('formMsg');
        msg.textContent = 'Sending...';
        setTimeout(() => {
            msg.textContent = 'Thanks — your message was sent (demo).';
            contactForm.reset();
        }, 900);
    });
}

// Effect Two
const mainOutput2 = document.getElementById("mainTwo");
// Forms
const formOption = document.getElementById("formOption");
const formMenu = document.getElementById("formsMenu");
formOption.addEventListener("click", () => {
    formMenu.classList.toggle("open")
});

const  itemOneForm = document.querySelector(".item-one-forms");
const formdataOne  = document.querySelector(".contact-data");
itemOneForm.addEventListener("click", () => {
    mainOutput2.textContent = formdataOne.style.display = "flex";
});