const $ = (id) => document.getElementById(id);
const screens = ["homeScreen","setupScreen","drawScreen","revealScreen","finishedScreen"];
let players = 5, goats = 1, assignments = [], current = 0, soundOn = true;
let deferredInstallPrompt = null;
const themes = [
"DAVI","MOISÉS","NOÉ","ABRAÃO","JOSÉ DO EGITO","ESTER","RUTE","DANIEL","JONAS","PEDRO",
"PAULO","MARIA","JESUS","JOÃO BATISTA","SALOMÃO","SAMUEL","GIDEÃO","JOSUÉ","ISAÍAS","ELIAS",
"AMOR","FÉ","PAZ","GRAÇA","PERDÃO","ESPERANÇA","ALEGRIA","ORAÇÃO","MILAGRE","SALVAÇÃO",
"LOUVOR","ADORAÇÃO","BÍBLIA","IGREJA","CRUZ","RESSURREIÇÃO","EVANGELHO","BATISMO","JEJUM","PROMESSA",
"REI","PAI","PASTOR","CORDEIRO","DISCÍPULO","PROFETA","APÓSTOLO","ANJO","TEMPLO","REINO",
"BELÉM","JERUSALÉM","JORDÃO","GALILEIA","ARCA","MANÁ","CANAÃ","ÉDEN","GÓLGOTA","PENTECOSTES",
"VINHO","PÃO","PEIXE","SEMENTE","VINHA","OLIVEIRA","TRIGO","MOSTARDA","ÁGUA VIVA","LUZ",
"CAMINHO","VERDADE","VIDA","UNÇÃO","ALIANÇA","SANTIDADE","MISERICÓRDIA","SABEDORIA","OBEDIÊNCIA","SALMOS",
"JUDAS ISCARIOTES","NAZARÉ","JERICÓ","SINAI","EGITO","BABILÔNIA","MAR VERMELHO","DESERTO","JARDIM","CÉU",
"LEÃO","OVELHA","CABRA","PESCADOR","CARPINTEIRO","PUBLICANO","SAMARITANO","FARISEU","SACERDOTE","CENTURIÃO"
];
function beep(freq=520,duration=.055){if(!soundOn)return;try{const C=window.AudioContext||window.webkitAudioContext;const c=new C();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=freq;o.type="sine";g.gain.setValueAtTime(.045,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration);o.start();o.stop(c.currentTime+duration);o.onended=()=>c.close()}catch(e){}}
function show(id){screens.forEach(s=>$(s).classList.toggle("active",s===id));window.scrollTo({top:0,behavior:"smooth"});}
function updateCounts(){$("playersValue").textContent=players;$("goatsValue").textContent=goats;}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function start(){assignments=shuffle([...Array(players).keys()].map((_,i)=>({goat:i<goats})));const theme=themes[Math.floor(Math.random()*themes.length)];assignments.forEach(a=>a.theme=theme);current=0;$("progress").textContent=`PESSOA 1 DE ${players}`;show("drawScreen");}
function reveal(){const a=assignments[current];$("revealProgress").textContent=`PESSOA ${current+1}`;if(a.goat){$("roleSymbol").textContent="🐐";$("roleKicker").textContent="ATENÇÃO, VOCÊ É";$("roleTitle").textContent="CABRA!";$("roleDescription").textContent="";$("secretWord").classList.add("hidden");$("goatWarning").classList.remove("hidden");$("revealTip").textContent="Não revele seu papel. Tente descobrir o tema sem ser descoberto.";}else{$("roleSymbol").textContent="🐑";$("roleKicker").textContent="VOCÊ É UMA";$("roleTitle").textContent="OVELHA!";$("roleDescription").textContent="O tema secreto da rodada é:";$("secretWord").textContent=a.theme;$("secretWord").classList.remove("hidden");$("goatWarning").classList.add("hidden");$("revealTip").textContent="Guarde essa palavra. Não a diga diretamente para não entregar o tema!";}show("revealScreen");}
function next(){current++;if(current>=players){$("sheepTotal").textContent=players-goats;$("goatTotal").textContent=goats;show("finishedScreen");}else{$("progress").textContent=`PESSOA ${current+1} DE ${players}`;show("drawScreen");}}
$("openWho").addEventListener("click",()=>{beep();show("setupScreen")});
$("homeBrand").addEventListener("click",()=>{beep();show("homeScreen")});
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{beep();show(b.dataset.go)}));
document.querySelectorAll("[data-step]").forEach(b=>b.addEventListener("click",()=>{beep(600);const key=b.dataset.step,delta=Number(b.dataset.delta);if(key==="players"){players=Math.max(3,Math.min(20,players+delta));goats=Math.min(goats,players-1);}else goats=Math.max(1,Math.min(players-1,goats+delta));updateCounts();}));
$("startGame").addEventListener("click",()=>{beep(680,.09);start()});
$("drawButton").addEventListener("click",()=>{beep(760,.12);reveal()});
$("confirmReveal").addEventListener("click",()=>{beep(560);next()});
$("newRound").addEventListener("click",()=>{beep();start()});
$("goHome").addEventListener("click",()=>{beep();show("homeScreen")});
$("soundToggle").addEventListener("click",()=>{soundOn=!soundOn;$("soundToggle").textContent=soundOn?"🔊":"🔇";if(soundOn)beep()});
// Instalação PWA. Android/Chromium pode abrir o prompt nativo direto no toque;
// no iOS, a confirmação precisa ser feita pelo menu Compartilhar do Safari.
const installButton = $("installButton");
const installModal = $("installModal");
const installInstructions = $("installInstructions");
const installAction = $("installAction");
const installState = $("installState");
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

function closeInstallSheet(){installModal.classList.remove("open");}
function openInstallSheet(){
  beep();
  if (isStandalone) {
    installInstructions.innerHTML = "<p>O Sheep Game já está instalado neste aparelho. Abra-o pelo ícone da ovelhinha na tela inicial.</p>";
    installAction.textContent = "ENTENDI";
    installAction.onclick = closeInstallSheet;
    installState.textContent = "Aplicativo instalado.";
  } else if (isIOS) {
    const inSafari = /safari/i.test(navigator.userAgent) && !/crios|fxios|edgios|opios/i.test(navigator.userAgent);
    installInstructions.innerHTML = inSafari
      ? "<p><b>No iPhone ou iPad:</b></p><ol><li>Toque em <b>Compartilhar</b> (quadrado com seta para cima) no Safari.</li><li>Role o menu e escolha <b>Adicionar à Tela de Início</b>.</li><li>Toque em <b>Adicionar</b> para salvar o jogo na tela inicial.</li></ol><p>Abra pelo novo ícone. Após carregar uma vez com internet, o jogo poderá funcionar offline.</p>"
      : "<p>Para salvar o jogo na tela inicial do iPhone/iPad:</p><ol><li>Abra este mesmo endereço no <b>Safari</b>.</li><li>Toque em <b>Compartilhar</b> (quadrado com seta para cima).</li><li>Escolha <b>Adicionar à Tela de Início</b> e confirme em <b>Adicionar</b>.</li></ol><p>Depois de carregar uma vez com internet, o jogo poderá funcionar offline.</p>";
    installAction.textContent = "CERTO, ENTENDI";
    installAction.onclick = closeInstallSheet;
    installState.textContent = "No iPhone/iPad, a confirmação é feita pelo menu Compartilhar do Safari.";
  } else {
    installInstructions.innerHTML = "<p>Abra o menu do navegador e escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>. No Android, o Chrome também pode mostrar a opção de instalação na barra de endereço.</p><p>Se não encontrar essa opção, abra o jogo pelo Chrome e confira se o endereço começa com HTTPS.</p>";
    installAction.textContent = "ENTENDI";
    installAction.onclick = closeInstallSheet;
    installState.textContent = "O navegador precisa oferecer instalação de PWA.";
  }
  installModal.classList.add("open");
}
installButton.addEventListener("click", async () => {
  if (isStandalone) {
    openInstallSheet();
    return;
  }
  if (deferredInstallPrompt) {
    beep();
    const promptEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice?.outcome === "accepted") installButton.textContent = "✓ INSTALADO";
    } catch (error) {
      // Se o navegador não aceitar o prompt, exibe as instruções manuais.
      openInstallSheet();
    }
    return;
  }
  openInstallSheet();
});
$("closeInstall").addEventListener("click", closeInstallSheet);
installModal.addEventListener("click", e => { if (e.target === installModal) closeInstallSheet(); });
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.textContent = "⬇ INSTALAR";
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  installButton.textContent = "✓ INSTALADO";
});
if (isStandalone) installButton.textContent = "✓ INSTALADO";

updateCounts();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
