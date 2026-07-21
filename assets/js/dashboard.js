// ============================================
// DASHBOARD JAVASCRIPT
// ============================================

// Wait until page loads
document.addEventListener("DOMContentLoaded", () => {

    initializeChart();
    animateCounters();
    animateProgressBars();
    initializeSearch();
    initializeButtons();

});

// ============================================
// CHART.JS
// ============================================

function initializeChart(){

    const canvas = document.getElementById("salesChart");

    if(!canvas) return;

    const ctx = canvas.getContext("2d");

    new Chart(ctx,{

        type:"line",

        data:{

            labels:[
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"
            ],

            datasets:[{

                label:"Users",

                data:[
                    120,
                    190,
                    170,
                    240,
                    280,
                    260,
                    320
                ],

                fill:true,

                borderWidth:4,

                tension:.4,

                borderColor:"#2563eb",

                backgroundColor:"rgba(37,99,235,.12)",

                pointRadius:5,

                pointHoverRadius:8

            }]
        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{
                    display:false
                }
            },

            scales:{

                y:{
                    beginAtZero:true,
                    grid:{
                        color:"#eef2ff"
                    }
                },

                x:{
                    grid:{
                        display:false
                    }
                }

            }

        }

    });

}

// ============================================
// COUNTER ANIMATION
// ============================================

function animateCounters(){

    const counters=document.querySelectorAll(".card h2");

    counters.forEach(counter=>{

        const original=counter.innerText;

        const number=parseFloat(original.replace(/[^\d.]/g,""));

        if(isNaN(number)) return;

        let current=0;

        const increment=number/80;

        const timer=setInterval(()=>{

            current+=increment;

            if(current>=number){

                counter.innerText=original;

                clearInterval(timer);

            }else{

                if(original.includes("%")){

                    counter.innerText=current.toFixed(1)+"%";

                }

                else if(original.includes("$")){

                    counter.innerText="$"+Math.floor(current)+"K";

                }

                else{

                    counter.innerText=Math.floor(current);

                }

            }

        },20);

    });

}

// ============================================
// PROGRESS BAR ANIMATION
// ============================================

function animateProgressBars(){

    const fills=document.querySelectorAll(".fill");

    fills.forEach(fill=>{

        const width=getComputedStyle(fill).width;

        fill.style.width="0";

        setTimeout(()=>{

            fill.style.transition="1.5s";

            fill.style.width=width;

        },300);

    });

}

// ============================================
// SEARCH
// ============================================

function initializeSearch(){

    const input=document.querySelector(".search input");

    if(!input) return;

    input.addEventListener("keyup",()=>{

        const value=input.value.toLowerCase();

        document.querySelectorAll(".member").forEach(member=>{

            const text=member.innerText.toLowerCase();

            member.style.display=text.includes(value)
            ?"flex":"none";

        });

    });

}

// ============================================
// BUTTON EVENTS
// ============================================

function initializeButtons(){

    document.querySelectorAll("button").forEach(button=>{

        button.addEventListener("mouseenter",()=>{

            button.style.transform="translateY(-6px)";

        });

        button.addEventListener("mouseleave",()=>{

            button.style.transform="translateY(0)";

        });

    });

}
// =============================================
// DARK MODE
// =============================================

const profile = document.querySelector(".profile");

if(profile){

    const darkBtn=document.createElement("i");

    darkBtn.className="fa-solid fa-moon";

    darkBtn.style.cursor="pointer";

    darkBtn.style.marginLeft="15px";

    document.querySelector(".header-right").prepend(darkBtn);

    if(localStorage.getItem("theme")==="dark"){

        document.body.classList.add("dark");

        darkBtn.className="fa-solid fa-sun";

    }

    darkBtn.addEventListener("click",()=>{

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){

            darkBtn.className="fa-solid fa-sun";

            localStorage.setItem("theme","dark");

        }

        else{

            darkBtn.className="fa-solid fa-moon";

            localStorage.setItem("theme","light");

        }

    });

}

// =============================================
// LIVE DATE
// =============================================

const header=document.querySelector("header");

if(header){

    const date=document.createElement("div");

    date.className="live-date";

    header.appendChild(date);

    function updateDate(){

        const now=new Date();

        date.innerHTML=now.toLocaleDateString("en-IN",{

            weekday:"long",

            day:"numeric",

            month:"long",

            year:"numeric"

        });

    }

    updateDate();

}

// =============================================
// PROFILE MENU
// =============================================

if(profile){

    profile.style.position="relative";

    const menu=document.createElement("div");

    menu.className="profile-menu";

    menu.innerHTML=`

        <a href="profile.html">👤 My Profile</a>

        <a href="#">📊 Dashboard</a>

        <a href="settings.html">⚙ Settings</a>

        <a href="login.html">🚪 Logout</a>

    `;

    profile.appendChild(menu);

    profile.addEventListener("click",()=>{

        menu.classList.toggle("show");

    });

}

// =============================================
// NOTIFICATION BADGE
// =============================================

const bell=document.querySelector(".fa-bell");

if(bell){

    bell.style.position="relative";

    const badge=document.createElement("span");

    badge.innerHTML="4";

    badge.style.position="absolute";

    badge.style.top="-8px";

    badge.style.right="-8px";

    badge.style.width="18px";

    badge.style.height="18px";

    badge.style.background="#ef4444";

    badge.style.color="white";

    badge.style.fontSize="11px";

    badge.style.display="flex";

    badge.style.justifyContent="center";

    badge.style.alignItems="center";

    badge.style.borderRadius="50%";

    bell.appendChild(badge);

}

// =============================================
// CARD HOVER
// =============================================

document.querySelectorAll(".card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const x=e.offsetX;

        const y=e.offsetY;

        card.style.backgroundPosition=`${x}px ${y}px`;

    });

});

// =============================================
// QUICK ACTIONS
// =============================================

document.querySelectorAll(".action-grid button").forEach(btn=>{

    btn.addEventListener("click",()=>{

        btn.style.transform="scale(.95)";

        setTimeout(()=>{

            btn.style.transform="scale(1)";

        },150);

    });

});

// =============================================
// ACTIVE SIDEBAR
// =============================================

document.querySelectorAll(".sidebar li").forEach(item=>{

    item.addEventListener("click",()=>{

        document.querySelectorAll(".sidebar li").forEach(i=>{

            i.classList.remove("active");

        });

        item.classList.add("active");

    });

});

// =============================================
// FADE IN
// =============================================

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.2
});

document.querySelectorAll(

".cards,.dashboard-grid,.projects-section,.activity,.quick-actions"

).forEach(section=>{

    section.style.opacity="0";

    section.style.transform="translateY(50px)";

    section.style.transition=".8s";

    observer.observe(section);

});

// =============================================
// GREETING
// =============================================

const hero=document.querySelector(".hero-banner h1");

if(hero){

    const hour=new Date().getHours();

    let greet="Good Evening";

    if(hour<12){

        greet="Good Morning";

    }

    else if(hour<17){

        greet="Good Afternoon";

    }

    hero.innerHTML=`${greet},<br>Nikitha 👋`;

}

// =============================================
// LOADING EFFECT
// =============================================

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});

document.body.style.opacity="0";

document.body.style.transition=".5s";