const BYPASS_CODE = "1234jorden";
const REAL_PASSCODE = "jorden99";

// 1. SECURITY & BANS
if (localStorage.getItem("banned") === "true") {
    document.getElementById("banScreen").style.display = "flex";
    document.getElementById("lockScreen").style.display = "none";
}

function unban(e) {
    if (e.key === "Enter" && document.getElementById("backdoor").value === BYPASS_CODE) {
        localStorage.removeItem("banned");
        localStorage.removeItem("requestStatus");
        location.reload();
    }
}

function fakeRequest() {
    const email = document.getElementById("dummyEmail").value.toLowerCase();
    if (email.includes("@legacytraditionalschool.org") || email.includes(".edu")) {
        localStorage.setItem("banned", "true");
        location.reload();
    } else {
        localStorage.setItem("requestStatus", "pending");
        alert("Status: Pending. Request sent to Jorden.");
    }
}

function checkFinalCode() {
    if (document.getElementById("finalCode").value === REAL_PASSCODE) {
        document.getElementById("lockScreen").style.display = "none";
        startHub();
    } else { alert("Wrong code."); }
}

// 2. HUB LOGIC
function startHub() {
    document.getElementById("boot").style.display = "flex";
    setTimeout(() => {
        document.getElementById("boot").style.display = "none";
        document.getElementById("main").style.display = "block";
    }, 2000);
}

function openPage(id) {
    document.querySelectorAll('.page, #home').forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function cloakTab() {
    const win = window.open();
    const iframe = win.document.createElement('iframe');
    iframe.style = "width:100%;height:100%;border:none;margin:0;";
    iframe.src = window.location.href;
    win.document.body.appendChild(iframe);
    window.location.replace("https://google.com");
}

function disguise(title, icon) {
    document.title = title;
    let link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.rel = 'shortcut icon'; link.href = icon;
    document.getElementsByTagName('head')[0].appendChild(link);
}

function launchProxy() {
    const val = document.getElementById("proxyInput").value;
    document.getElementById("proxyFrame").src = "https://t97.net" + val;
}

function panic() { window.location.href = "https://google.com"; }
function showPasscodeState() { document.getElementById("requestState").style.display="none"; document.getElementById("passcodeState").style.display="block"; }
function showRequestState() { document.getElementById("requestState").style.display="block"; document.getElementById("passcodeState").style.display="none"; }

// 3. THE GAMES
let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");
let gI;

function playSnake() {
    clearInterval(gI);
    let s=[{x:160,y:160}],dx=20,dy=0,f={x:80,y:80};
    document.onkeydown=(e)=>{
        if(e.key==="ArrowUp"&&dy===0){dx=0;dy=-20}
        if(e.key==="ArrowDown"&&dy===0){dx=0;dy=20}
        if(e.key==="ArrowLeft"&&dx===0){dx=-20;dy=0}
        if(e.key==="ArrowRight"&&dx===0){dx=20;dy=0}
    };
    gI=setInterval(()=>{
        let h={x:s[0].x+dx,y:s[0].y+dy}; s.unshift(h);
        if(h.x===f.x&&h.y===f.y) f={x:Math.floor(Math.random()*19)*20,y:Math.floor(Math.random()*19)*20}; else s.pop();
        if(h.x<0||h.x>=400||h.y<0||h.y>=400) return clearInterval(gI);
        ctx.fillStyle="black"; ctx.fillRect(0,0,400,400);
        ctx.fillStyle="lime"; s.forEach(p=>ctx.fillRect(p.x,p.y,18,18));
        ctx.fillStyle="red"; ctx.fillRect(f.x,f.y,18,18);
    },100);
}

function playPong() {
    clearInterval(gI);
    let b={x:200,y:200,dx:4,dy:4},p1=160;
    canvas.onmousemove=(e)=>{p1=e.offsetY-40};
    gI=setInterval(()=>{
        b.x+=b.dx; b.y+=b.dy;
        if(b.y<0||b.y>390) b.dy*=-1;
        if(b.x<20&&b.y>p1&&b.y<p1+80||b.x>380) b.dx*=-1;
        ctx.fillStyle="black"; ctx.fillRect(0,0,400,400);
        ctx.fillStyle="white"; ctx.fillRect(10,p1,10,80);
        ctx.beginPath(); ctx.arc(b.x,b.y,8,0,7); ctx.fill();
    },16);
}

function playDodge() {
    clearInterval(gI);
    let px=200,en=[],f=0;
    canvas.onmousemove=(e)=>{px=e.offsetX-10};
    gI=setInterval(()=>{
        f++; if(f%20===0) en.push({x:Math.random()*380,y:0});
        ctx.fillStyle="black"; ctx.fillRect(0,0,400,400);
        ctx.fillStyle="cyan"; ctx.fillRect(px,370,20,20);
        ctx.fillStyle="orange";
        en.forEach((e,i)=>{ e.y+=5; ctx.fillRect(e.x,e.y,15,15); if(e.y>360&&e.x>px-15&&e.x<px+20) clearInterval(gI); });
        en=en.filter(e=>e.y<400);
    },16);
}
