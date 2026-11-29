const profiles = {
    linkedin: {
        sideTitle: "LinkedIn",
        tag: "PROFESSIONAL",
        handle: "@anmhedayetullah",
        btnText: "Open LinkedIn",
        url: "https://bd.linkedin.com/in/anmhedayetullah",
        type: "link"
    },
    github: {
        sideTitle: "GitHub",
        tag: "CODE & PROJECTS",
        handle: "anmhedayetullah",
        btnText: "Open GitHub",
        url: "https://github.com/anmhedayetullah",
        type: "link"
    },
    codeforces: {
        sideTitle: "Codeforces",
        tag: "COMPETITIVE CODING",
        handle: "a.n.m.hedayetullah",
        btnText: "Open Codeforces",
        url: "https://codeforces.com/profile/a.n.m.hedayetullah",
        type: "link"
    },
    whatsapp: {
        sideTitle: "WhatsApp",
        tag: "DIRECT CHAT",
        handle: "Message on WhatsApp",
        btnText: "Start Chat",
        type: "whatsapp"
    },
    email: {
        sideTitle: "Email",
        tag: "DIRECT CONTACT",
        handle: "Hidden for Privacy",
        btnText: "Copy Email",
        type: "email"
    },
    instagram: {
        sideTitle: "Instagram",
        tag: "SOCIAL",
        handle: "@anmhedayetullah",
        btnText: "Open Instagram",
        url: "https://www.instagram.com/anmhedayetullah/",
        type: "link"
    },
    x: {
        sideTitle: "X / Twitter",
        tag: "UPDATES",
        handle: "@anmhedayetullah",
        btnText: "Open X",
        url: "https://x.com/anmhedayetullah",
        type: "link"
    },
    coffee: {
        sideTitle: "Buy Coffee",
        tag: "SUPPORT",
        handle: "buymeacoffee.com",
        btnText: "Buy a Coffee",
        url: "https://buymeacoffee.com/anmhedayetullah",
        type: "link"
    }
};

let printTimer = null;
let currentKey = null;

function triggerPrint(key, btnEl) {
    const item = profiles[key];
    if (!item) return;

    const viewport = document.getElementById("paperViewport");
    const led = document.getElementById("printerLed");
    const sideTitle = document.getElementById("sheetSideTitle");
    const tag = document.getElementById("sheetTag");
    const handle = document.getElementById("sheetHandle");
    const linkBtn = document.getElementById("sheetLinkBtn");
    const linkText = document.getElementById("sheetLinkText");

    if (printTimer) clearTimeout(printTimer);

    const alreadyOut = viewport.classList.contains("is-printing");

    
    if (alreadyOut && currentKey === key) {
        viewport.classList.remove("is-printing");
        document.querySelectorAll(".logo-btn").forEach(b => b.classList.remove("selected"));
        led.classList.remove("is-active");
        currentKey = null;
        if (navigator.vibrate) navigator.vibrate(12);
        return;
    }

    document.querySelectorAll(".logo-btn").forEach(b => b.classList.remove("selected"));
    if (btnEl) btnEl.classList.add("selected");

    if (navigator.vibrate) navigator.vibrate(18);
    led.classList.add("is-active");

    if (alreadyOut) {
        viewport.classList.remove("is-printing");
    }

    const waitTime = alreadyOut ? 420 : 40;

    printTimer = setTimeout(() => {
        currentKey = key;
        sideTitle.textContent = item.sideTitle;
        tag.textContent = item.tag;
        handle.textContent = item.handle;
        linkText.textContent = item.btnText;
        linkBtn.classList.remove("copied");

        if (item.type === "link") {
            linkBtn.href = item.url;
            linkBtn.target = "_blank";
            linkBtn.onclick = null;
        } else if (item.type === "whatsapp") {
            const phone = "8801724608643";
            const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
            linkBtn.href = isMobile
                ? `whatsapp://send?phone=${phone}`
                : `https://web.whatsapp.com/send?phone=${phone}`;
            linkBtn.target = "_blank";
            linkBtn.onclick = null;
        } else if (item.type === "email") {
            linkBtn.href = "#copy-email";
            linkBtn.removeAttribute("target");
            linkBtn.onclick = function (e) {
                e.preventDefault();
                copyEmailAddress(linkBtn, linkText);
            };
        }

        // স্মুথলি প্রিন্টার থেকে কাগজ বের হওয়া
        viewport.classList.add("is-printing");

        setTimeout(() => {
            led.classList.remove("is-active");
        }, 850);
    }, waitTime);
}

function copyEmailAddress(btn, textEl) {
    const email = "anmuhammadhedayetullah@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
        btn.classList.add("copied");
        textEl.textContent = "Copied!";
        setTimeout(() => {
            btn.classList.remove("copied");
            textEl.textContent = "Copy Email";
        }, 2000);
    }).catch(() => {
        const temp = document.createElement("input");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);

        btn.classList.add("copied");
        textEl.textContent = "Copied!";
        setTimeout(() => {
            btn.classList.remove("copied");
            textEl.textContent = "Copy Email";
        }, 2000);
    });
}
window.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("pagePreloader");
    if (!preloader) return;

    setTimeout(() => {
        preloader.classList.add("is-hidden");
        setTimeout(() => {
            preloader.remove();
        }, 400);
    }, 1000);
});