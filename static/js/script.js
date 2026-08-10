/* ==========================================
   World Recipes
   script.js
========================================== */

"use strict";

/* ==========================================
   Loader
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(()=>{

            loader.style.display="none";

        },500);

    }

});


/* ==========================================
   Back To Top
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(!topBtn) return;

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

if(topBtn){

    topBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}


/* ==========================================
   Dark Mode
========================================== */

const darkBtn=document.getElementById("darkModeBtn");

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

}

if(darkBtn){

    darkBtn.onclick=()=>{

        document.body.classList.toggle("dark");

        localStorage.setItem(

            "theme",

            document.body.classList.contains("dark")

            ?"dark":"light"

        );

    };

}


/* ==========================================
   Search
========================================== */

const searchInput=document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const filter=searchInput.value.toLowerCase();

document.querySelectorAll(".recipe-card").forEach(card=>{

const title=card.innerText.toLowerCase();

card.style.display=

title.includes(filter)

?"block"

:"none";

});

});

}


/* ==========================================
   Favorite
========================================== */

document.querySelectorAll(".favorite-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

btn.classList.toggle("active");

});

});


/* ==========================================
   Counter Animation
========================================== */

document.querySelectorAll(".counter").forEach(counter=>{

const update=()=>{

const target=+counter.dataset.target;

const current=+counter.innerText;

const inc=target/100;

if(current<target){

counter.innerText=Math.ceil(current+inc);

setTimeout(update,20);

}else{

counter.innerText=target;

}

};

update();

});


/* ==========================================
   Toast
========================================== */

function showToast(message){

const toast=document.createElement("div");

toast.className="toast-message";

toast.innerHTML=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.remove();

},3000);

}


/* ==========================================
   Copy Recipe Link
========================================== */

document.querySelectorAll(".copy-link").forEach(btn=>{

btn.onclick=()=>{

navigator.clipboard.writeText(window.location.href);

showToast("تم نسخ الرابط");

};

});


/* ==========================================
   Newsletter
========================================== */

const newsletter=document.getElementById("newsletterForm");

if(newsletter){

newsletter.addEventListener("submit",e=>{

e.preventDefault();

showToast("شكراً لاشتراكك ❤️");

newsletter.reset();

});

}
/* ==========================================
   World Recipes
   script.js
   Part 2
========================================== */

"use strict";

/* ==========================================
   Favorites (localStorage)
========================================== */

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

document.querySelectorAll(".favorite-btn").forEach(btn=>{

    const id = btn.dataset.id;

    if(favorites.includes(id)){
        btn.classList.add("active");
    }

    btn.addEventListener("click",()=>{

        if(favorites.includes(id)){

            favorites = favorites.filter(item=>item!==id);

            btn.classList.remove("active");

            showToast("تمت إزالة الوصفة من المفضلة");

        }else{

            favorites.push(id);

            btn.classList.add("active");

            showToast("تمت إضافة الوصفة إلى المفضلة");

        }

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

    });

});


/* ==========================================
   Rating Stars
========================================== */

document.querySelectorAll(".rating i").forEach(star=>{

    star.addEventListener("click",()=>{

        let value = star.dataset.value;

        let parent = star.parentElement;

        parent.querySelectorAll("i").forEach(item=>{

            if(item.dataset.value<=value){

                item.classList.remove("far");
                item.classList.add("fas");

            }else{

                item.classList.remove("fas");
                item.classList.add("far");

            }

        });

        showToast("شكراً على تقييمك ⭐");

    });

});


/* ==========================================
   Lazy Loading Images
========================================== */

const lazyImages=document.querySelectorAll("img[data-src]");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const img=entry.target;

img.src=img.dataset.src;

img.removeAttribute("data-src");

observer.unobserve(img);

}

});

});

lazyImages.forEach(img=>observer.observe(img));


/* ==========================================
   Fade on Scroll
========================================== */

const fadeItems=document.querySelectorAll(".fade-scroll");

const fadeObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade-up");

}

});

});

fadeItems.forEach(item=>fadeObserver.observe(item));


/* ==========================================
   Filter Recipes
========================================== */

const filter=document.getElementById("countryFilter");

if(filter){

filter.addEventListener("change",()=>{

const value=filter.value.toLowerCase();

document.querySelectorAll(".recipe-card").forEach(card=>{

const country=card.dataset.country.toLowerCase();

if(value==="all"||country===value){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}


/* ==========================================
   Category Filter
========================================== */

const category=document.getElementById("categoryFilter");

if(category){

category.addEventListener("change",()=>{

const value=category.value.toLowerCase();

document.querySelectorAll(".recipe-card").forEach(card=>{

const cat=card.dataset.category.toLowerCase();

card.style.display=(value==="all"||cat===value)
?"block":"none";

});

});

}


/* ==========================================
   Keyboard Shortcut
========================================== */

document.addEventListener("keydown",e=>{

if(e.key==="/"){

e.preventDefault();

const search=document.getElementById("searchInput");

if(search){

search.focus();

}

}

});


/* ==========================================
   Current Year
========================================== */

const year=document.getElementById("currentYear");

if(year){

year.innerText=new Date().getFullYear();

}


/* ==========================================
   Navbar Shadow
========================================== */

window.addEventListener("scroll",()=>{

const nav=document.querySelector(".navbar");

if(!nav) return;

if(window.scrollY>50){

nav.classList.add("shadow");

}else{

nav.classList.remove("shadow");

}

});
/* ==========================================
   World Recipes
   script.js
   FINAL PART (Advanced Features)
========================================== */

"use strict";


/* ==========================================
   DEBOUNCE FUNCTION
========================================== */

function debounce(func, delay = 300) {

    let timeout;

    return function (...args) {

        clearTimeout(timeout);

        timeout = setTimeout(() => func.apply(this, args), delay);

    };

}


/* ==========================================
   MULTI SEARCH (name + country + category)
========================================== */

const globalSearch = document.getElementById("searchInput");

if (globalSearch) {

    const handleSearch = debounce(() => {

        const value = globalSearch.value.toLowerCase();

        document.querySelectorAll(".recipe-card").forEach(card => {

            const title = (card.dataset.title || "").toLowerCase();

            const country = (card.dataset.country || "").toLowerCase();

            const category = (card.dataset.category || "").toLowerCase();

            const match =
                title.includes(value) ||
                country.includes(value) ||
                category.includes(value);

            card.style.display = match ? "block" : "none";

        });

    }, 250);

    globalSearch.addEventListener("input", handleSearch);

}


/* ==========================================
   PAGINATION (simple front-end)
========================================== */

let currentPage = 1;
const itemsPerPage = 6;

function paginate() {

    const cards = document.querySelectorAll(".recipe-card");

    if (!cards.length) return;

    const totalPages = Math.ceil(cards.length / itemsPerPage);

    cards.forEach((card, index) => {

        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        card.style.display = (index >= start && index < end) ? "block" : "none";

    });

    renderPagination(totalPages);

}

function renderPagination(totalPages) {

    const container = document.getElementById("pagination");

    if (!container) return;

    container.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {

        const btn = document.createElement("button");

        btn.innerText = i;

        btn.className = "btn btn-warning mx-1";

        if (i === currentPage) btn.classList.add("active");

        btn.onclick = () => {

            currentPage = i;

            paginate();

        };

        container.appendChild(btn);

    }

}

paginate();


/* ==========================================
   SHARE RECIPE (Web Share API)
========================================== */

document.querySelectorAll(".share-btn").forEach(btn => {

    btn.addEventListener("click", async () => {

        const data = {

            title: document.title,

            url: window.location.href

        };

        try {

            if (navigator.share) {

                await navigator.share(data);

                showToast("تمت المشاركة بنجاح 🎉");

            } else {

                await navigator.clipboard.writeText(data.url);

                showToast("تم نسخ الرابط 📋");

            }

        } catch (err) {

            showToast("فشل المشاركة");

        }

    });

});


/* ==========================================
   READING PROGRESS BAR
========================================== */

const progressBar = document.createElement("div");

progressBar.style.position = "fixed";

progressBar.style.top = "0";

progressBar.style.left = "0";

progressBar.style.height = "4px";

progressBar.style.background = "#ff9800";

progressBar.style.zIndex = "99999";

progressBar.style.width = "0%";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});


/* ==========================================
   CONFETTI EFFECT (simple)
========================================== */

function confettiEffect() {

    for (let i = 0; i < 30; i++) {

        const div = document.createElement("div");

        div.style.position = "fixed";

        div.style.width = "8px";

        div.style.height = "8px";

        div.style.background = ["#ff9800", "#ffc107", "#4caf50", "#2196f3"][Math.floor(Math.random() * 4)];

        div.style.left = Math.random() * 100 + "vw";

        div.style.top = "-10px";

        div.style.zIndex = 99999;

        div.style.borderRadius = "50%";

        document.body.appendChild(div);

        let fall = 0;

        const interval = setInterval(() => {

            fall += 5;

            div.style.top = fall + "px";

            if (fall > window.innerHeight) {

                div.remove();

                clearInterval(interval);

            }

        }, 20);

    }

}


/* ==========================================
   SUCCESS ACTION EXAMPLE
========================================== */

document.querySelectorAll(".btn-success-action").forEach(btn => {

    btn.addEventListener("click", () => {

        showToast("تم الحفظ بنجاح ✔️");

        confettiEffect();

    });

});


/* ==========================================
   OFFLINE / ONLINE STATUS
========================================== */

window.addEventListener("offline", () => {

    showToast("أنت غير متصل بالإنترنت ⚠️");

});

window.addEventListener("online", () => {

    showToast("تم استعادة الاتصال ✅");

});


/* ==========================================
   THROTTLE (scroll optimization)
========================================== */

function throttle(func, limit) {

    let inThrottle;

    return function () {

        const args = arguments;

        const context = this;

        if (!inThrottle) {

            func.apply(context, args);

            inThrottle = true;

            setTimeout(() => inThrottle = false, limit);

        }

    };

}


/* ==========================================
   SMOOTH NAV ACTIVE SCROLL
========================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", throttle(() => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (scrollY >= sectionTop - 100) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

}, 200));