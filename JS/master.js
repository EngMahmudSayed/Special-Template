// Rnadom Background images
let landingPage = document.querySelector(".landing-page"),
    imagesArr = [
        "../imgs/01.jpg",
        "../imgs/02.jpg",
        "../imgs/03.jpg",
        "../imgs/04.jpg",
        "../imgs/05.jpg"
    ],
    landingInterval,
    iconGear = document.querySelector(".settings-box .icon"),
    settingsBox = document.querySelector(".settings-box"),
    colorList = document.querySelectorAll(".color-list li"),
    randomBackgrounds = document.querySelectorAll(".random-backgrounds span"),
    randomBackgroundPotion = true,
    ourSkills = document.querySelector(".our-skills"),
    skillSpan = document.querySelectorAll(".our-skills .skill-box .progress span"),
    started = false,
    ourGalleryImages = document.querySelectorAll(".gallery .image-box img"),
    toggleMenu = document.querySelector(".toggle-menu"),
    meunLinks = document.querySelector(".landing-page .links");



// Random Background
randomBackground();
// Open Settings Box
iconGear.addEventListener("click", (e) => {
    e.stopPropagation();
    iconGear.childNodes[0].classList.toggle("fa-spin");
    settingsBox.classList.toggle("open");
});
// if click outside settings box
document.addEventListener("click", (e) => {
    if (e.target !== iconGear && e.target !== settingsBox) {
        iconGear.childNodes[0].classList.remove("fa-spin");
        settingsBox.classList.remove("open");
    }
})
// End Open Settings Box
let mainColor = localStorage.getItem("color-option");
if (mainColor !== null) {
    document.documentElement.style.setProperty("--main-color", mainColor);

    colorList.forEach((li) => {
        if (li.dataset.color === mainColor) {
            li.classList.add("active");
        } else {
            li.classList.remove("active");
        }
    })
}
// Change Theme Color
colorList.forEach((li) => {
    li.addEventListener("click", (e) => {
        removerActive(e);
        document.documentElement.style.setProperty("--main-color", li.dataset.color);
        localStorage.setItem("color-option", li.dataset.color);
    })
})
// End Change Theme Color
// Stop Random Background
let randomBGotion = localStorage.getItem("random-background");
if (randomBGotion !== null) {
    if (randomBGotion === "true") {
        randomBackgrounds[0].classList.add("active");
        randomBackgroundPotion = true;
        randomBackground();
    } else {
        randomBackgrounds[1].classList.add("active");
        randomBackgroundPotion = false;
        clearInterval(landingInterval);
    }
}
randomBackgrounds.forEach((span) => {
    span.addEventListener("click", (e) => {
        removerActive(e);
        if (span.classList.contains("yes")) {
            randomBackgroundPotion = true;
            randomBackground();
            localStorage.setItem("random-background", "true");
        } else {
            randomBackgroundPotion = false;
            localStorage.setItem("random-background", "false");
            clearInterval(landingInterval);
        }
    })
});
// Animation Our Skills Section
window.addEventListener('scroll', () => {
    const sectionTop = ourSkills.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (sectionTop < windowHeight && !started) {
        skillSpan.forEach((span) => {
            span.style.width = span.dataset.progress;
        });
        started = true;
    }
    if (sectionTop < windowHeight && sectionTop > 0) {
        skillSpan.forEach((span) => {
            span.style.width = span.dataset.progress;
        });
    } else {
        skillSpan.forEach((span) => {
            span.style.width = 0
        });
    }


});
// End Animation Our Skills Section
// Create Popup
ourGalleryImages.forEach((img) => {
    img.addEventListener("click", () => {
        let overlay = document.createElement("div");
        overlay.className = "popup-overlay";
        document.body.appendChild(overlay);
        let popupBox = document.createElement("div");
        popupBox.className = "popup-box";
        if (img.alt) {
            let imageHeading = document.createElement("h3");
            imageHeading.textContent = img.alt;
            popupBox.appendChild(imageHeading);
        }
        let popupImage = document.createElement("img");
        popupImage.src = img.src;
        popupBox.appendChild(popupImage);
        document.body.appendChild(popupBox);

        let CloseButton = document.createElement("span");
        CloseButton.textContent = "X";
        CloseButton.className = "close-button";
        popupBox.appendChild(CloseButton);

        CloseButton.addEventListener("click", () => {
            document.body.removeChild(overlay);
            document.body.removeChild(popupBox);
        })


    })
})
// End Create Popup
// Bullets Functions
let bullets = document.querySelectorAll(".nav-bullets .bullet");
let links = document.querySelectorAll(".links a");
scrollToSection(links);
scrollToSection(bullets);
// Remove Active Class
function removerActive(e) {
    e.target.parentElement.querySelectorAll(".active").forEach((element) => {
        element.classList.remove("active");
    })
    e.target.classList.add("active");
}
// Random Background
let bulletsSpan = document.querySelectorAll(".show-bullets span");
let bulletsContainer = document.querySelector(".nav-bullets");
let bulletsPotion = localStorage.getItem("bullets-option");
if (bulletsPotion !== null) {
    if (bulletsPotion === "true") {
        bulletsSpan[0].classList.add("active");
        bulletsContainer.style.display = "block";
    } else {
        bulletsSpan[1].classList.add("active");
        bulletsContainer.style.display = "none";
    }
}
bulletsSpan.forEach((span) => {
    span.addEventListener("click", (e) => {
        removerActive(e);
        if (span.classList.contains("yes")) {
            bulletsContainer.style.display = "block";
            localStorage.setItem("bullets-option", "true");
        } else {
            bulletsContainer.style.display = "none";
            localStorage.setItem("bullets-option", "false");
        }
    })
});
// Random Background
function randomBackground() {
    // Show Bullets 
    if (randomBackgroundPotion) {
        landingInterval = setInterval(() => {
            let randomNumber = Math.floor(Math.random() * imagesArr.length);
            landingPage.style.backgroundImage = `url(${imagesArr[randomNumber]})`;
        }, 10000);
    }

}
function scrollToSection(elements) {
    elements.forEach((element) => {
        element.addEventListener("click", (e) => {
            e.preventDefault();
            document.querySelector(e.target.dataset.section).scrollIntoView({
                behavior: "smooth"
            });
        })
    })
}

// Rest 
let rest = document.querySelector(".rest");
rest.addEventListener("click", () => {
    localStorage.clear();
    location.reload();
})
// Toogle Menu
toggleMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    meunLinks.classList.toggle("open");
})
document.addEventListener("click", (e) => {
    if (e.target !== toggleMenu && e.target !== meunLinks) {
        meunLinks.classList.remove("open");
    }
})