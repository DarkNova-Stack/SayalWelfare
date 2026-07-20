const progress = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {

    const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percent =
        (window.pageYOffset / total) * 100;

    progress.style.width = percent + "%";

});

const navbar = document.querySelector(".main-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

const topBtn = document.querySelector(".back-top");

window.addEventListener("scroll", () => {

    window.scrollY > 500 ?

        topBtn.classList.add("show") :

        topBtn.classList.remove("show");

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

const reveals = document.querySelectorAll(".reveal");

function reveal() {

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < window.innerHeight - 120) {

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

const currentPage =
window.location.pathname.split("/").pop();


document
.querySelectorAll(".nav-link")
.forEach(link=>{


    if(link.getAttribute("href") === currentPage){


        link.classList.add("active");


    }


});
