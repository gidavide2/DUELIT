

/* =====================================
   DUELIT — MULTILINGUE
===================================== */

const SETUP_STORAGE_KEY="duelit-setup-preferences-v1";
function readSavedSetup(){try{return JSON.parse(localStorage.getItem(SETUP_STORAGE_KEY)||"{}")||{}}catch(e){return{}}}
function writeSavedSetup(data){try{localStorage.setItem(SETUP_STORAGE_KEY,JSON.stringify(data))}catch(e){}}
const savedSetup=readSavedSetup();
let selectedPlayers=Math.max(2,Math.min(6,Number(savedSetup.selectedPlayers)||2)),limitMode=savedSetup.limitMode==="unlimited"?"unlimited":"manual",selectedTheme=typeof savedSetup.selectedTheme==="string"?savedSetup.selectedTheme:"",selectedThemeArt="🎮",timerEnabled=savedSetup.timerEnabled!==false,gameMode="local";
let gamePlayers=[],auctionItems=[],auctionIndex=0,currentPrice=0,currentLeader=null,currentTurnIndex=0,nextStartingPlayerIndex=0,selectedBidIncrement=1;
let passedPlayers=new Set(),auctionHistory=[],gameTimerInterval=null,gameEndTime=0;
let auctionTransitionTimeout=null,gameFinished=false,gameSaved=false,lastGameSettings=null;
let playerNameValues=Array.isArray(savedSetup.playerNameValues)?savedSetup.playerNameValues.slice(0,6):["Joueur 1","Joueur 2"];
/* première visite : la langue du téléphone (la première de sa liste que DUELIT connaît), sinon l'anglais ; ensuite, celle des paramètres */
let currentLanguage=storageGet("duelit-language","");
if(!["fr","lb","de","en","es"].includes(currentLanguage)){
  const list=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""]).map(l=>String(l).toLowerCase().split(/[-_]/)[0]);
  currentLanguage=list.find(l=>["fr","lb","de","en","es"].includes(l))||"en";
  storageSet("duelit-language",currentLanguage);
}
let voiceModeEnabled=currentLanguage==="lb";
let voiceModeUserChanged=false;
let appearanceMode=storageGet("duelit-appearance",storageGet("duelit-theme","system"));
const systemThemeQuery=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;

const LANG={
fr:{
appIconTitle:"Icône de DUELIT",appIconHint:"Choisis l’icône qui apparaît dans l’application. Ton choix sera mémorisé sur cet appareil.",iconOriginal:"Original",iconGradient:"Dégradé",iconPink:"Rose",iconFree:"Gratuit",iconComingSoon:"Bientôt disponible",iconOriginalSelected:"L’icône originale est sélectionnée.",iconGradientSelected:"L’icône dégradée est sélectionnée.",iconPremiumSoon:"Cette icône premium sera bientôt disponible !",

ultimateGame:"✦ LE JEU D'ENCHÈRES ULTIME",letsPlay:"✦ JOUONS",popular:"POPULAIRE",interior:"INTÉRIEUR",foodChallenge:"DÉFI CULINAIRE",creative:"CRÉATIF",exploreWorlds:"✦ EXPLORE LES UNIVERS",topPlayers:"✦ MEILLEURS JOUEURS",personalSpace:"✦ TON ESPACE PERSONNEL",personalizeExperience:"✦ PERSONNALISE TON EXPÉRIENCE",getGameReady:"✦ PRÉPARE TA PARTIE",duelitAuction:"✦ ENCHÈRES DUELIT",gameOver:"✦ PARTIE TERMINÉE",
heroDesc:"Enchérissez pour vos objets préférés et créez le meilleur univers.",createGame:"CRÉER UNE PARTIE　→",heroNote:"✦ À deux, tout devient un défi !",chooseUniverse:"Choisis ton univers",chooseUniverseSub:"Quel monde allez-vous créer aujourd’hui ?",garden:"Jardin de rêve",bedroom:"Chambre ultime",burger:"Burger parfait",house:"Maison de rêve",back:"← Retour",discover:"Découvrir",discoverSub:"Choisis un univers pour préparer ta prochaine partie.",ranking:"Classement 🏆",rankingSub:"Les performances des joueurs sur cet appareil.",completedGames:"Parties terminées",rankedPlayers:"Joueurs classés",generalRanking:"🏆 Classement général",rankingEmpty:"Termine une partie pour commencer le classement.",profile:"Profil",profileName:"Joueur DUELIT",profileSub:"Tes statistiques et tes dernières parties.",gamesPlayed:"Parties jouées",itemsWon:"Objets remportés",totalSpent:"Total dépensé",victories:"Victoires",recentGames:"Dernières parties",profileEmpty:"Tes parties terminées apparaîtront ici.",backHome:"← Retour à l'accueil",settings:"Paramètres ⚙️",language:"Langue",languageHint:"Choisis la langue de l'application.",appearance:"Apparence",appearanceHint:"Choisis ton thème préféré.",light:"Clair",dark:"Sombre",system:"Identique au téléphone",yellow:"Jaune",history:"Historique des parties",historyHint:"Effacer les résultats enregistrés.",clear:"Effacer",application:"Application",backMenu:"← Retour au menu",setupSub:"Définissez les règles avant de commencer.",chooseGameUniverse:"🎮 Choisis ton univers",gardenShort:"🌴 Jardin",bedroomShort:"🛏️ Chambre",burgerShort:"🍔 Burger",houseShort:"🏡 Maison",universeReady:"Votre univers est prêt !",numberPlayers:"👥 Nombre de joueurs",players:"joueurs",playersHint:"De 2 à 20 joueurs.",startingBudget:"💰 Budget de départ par joueur (€)",budgetHint:"Chaque joueur commence avec ce même montant.",maxItems:"🛍️ Nombre maximum d’articles par joueur",exactNumber:"Nombre précis",unlimited:"♾️ Illimité",maxItemsHint:"Maximum d'articles que chaque joueur pourra gagner.",unlimitedHint:"♾️ Pas de limite d’articles, jusqu'à épuisement du budget.",gameTimer:"⏱️ Minuteur de la partie",withTimer:"⏱️ Avec minuteur",withoutTimer:"∞ Sans minuteur",timerHint:"Sans minuteur, la partie se termine lorsque tous les objets ont été proposés.",gameDuration:"⏳ Durée de la partie",randomObjects:"🎁 Nombre d'objets aléatoires",randomObjectsHint:"Choisis entre 1 et 30 objets. Les objets sont sélectionnés aléatoirement.",launchGame:"LANCER LA PARTIE　→",changeUniverse:"Modifier mon univers",leaveGame:"← Quitter la partie",timeRemaining:"TEMPS RESTANT",itemToWin:"OBJET À REMPORTER",currentBid:"ENCHÈRE ACTUELLE",lastBidder:"🏆 Dernier enchérisseur",yourTurn:"🎯 C’est au tour de",customIncrease:"Augmentation personnalisée",bid:"ENCHÉRIR",skipTurn:"SKIP — PASSER MON TOUR",playersBudgets:"👥 Joueurs et budgets",auctionResults:"Résultats des enchères",gameSummary:"Voici le bilan de votre partie !",gameRanking:"Classement de la partie",itemsHistory:"Historique des objets",backToMenu:"RETOUR AU MENU",playAgain:"REJOUER",navHome:"Accueil",navDiscover:"Découvrir",navRanking:"Classement",navProfile:"Profil",configure:"Configure ta partie",chooseFirst:"Choisis d’abord un univers : Jardin, Chambre, Burger ou Maison.",budgetError:"Choisis un budget supérieur à 0 €.",limitError:"Choisis une limite d’au moins 1 article.",itemCountError:"Choisis entre 1 et 30 objets.",durationError:"Vérifie la durée de la partie.",incrementError:"Entre une augmentation entière d’au moins 1 €.",insufficient:"Budget insuffisant pour cette enchère.",newItem:"Nouvel objet ! Qui va remporter cette enchère ?",nobody:"Personne pour le moment",auctionEnd:"Fin de l’enchère",available:"Disponible",passed:"A passé son tour",leading:"En tête de l’enchère",turn:"À son tour",budgetEmpty:"Budget épuisé",limitReached:"Limite atteinte",yourMove:"À toi de jouer !",unsold:"Personne n’a remporté cet objet.",exitConfirm:"Veux-tu vraiment quitter cette partie ?",clearConfirm:"Veux-tu vraiment effacer tout l'historique et le classement ?",historyCleared:"Historique effacé.",noItems:"Aucun objet proposé.",won:"remporte",remaining:"Budget restant :",spent:"Total dépensé :",notWon:"Non remporté",player:"Joueur",item:"Objet",minutes:"minutes",games:"partie(s)",objects:"objet(s)",victoriesLabel:"victoire(s)"
},
en:{
appIconTitle:"DUELIT app icon",appIconHint:"Choose the icon displayed in the app. Your choice will be saved on this device.",iconOriginal:"Original",iconGradient:"Gradient",iconPink:"Pink",iconFree:"Free",iconComingSoon:"Coming soon",iconOriginalSelected:"The original icon is selected.",iconGradientSelected:"The gradient icon is selected.",iconPremiumSoon:"This premium icon will be available soon!",

ultimateGame:"✦ THE ULTIMATE BIDDING GAME",letsPlay:"✦ LET'S PLAY",popular:"POPULAR",interior:"INTERIOR",foodChallenge:"FOOD CHALLENGE",creative:"CREATIVE",exploreWorlds:"✦ EXPLORE THE WORLDS",topPlayers:"✦ TOP PLAYERS",personalSpace:"✦ YOUR PERSONAL SPACE",personalizeExperience:"✦ PERSONALIZE YOUR EXPERIENCE",getGameReady:"✦ GET YOUR GAME READY",duelitAuction:"✦ DUELIT AUCTION",gameOver:"✦ GAME OVER",
heroDesc:"Bid on your favourite items and create the best world.",createGame:"CREATE A GAME →",heroNote:"✦ With two players, everything becomes a challenge!",chooseUniverse:"Choose your world",chooseUniverseSub:"What world will you create today?",garden:"Dream Garden",bedroom:"Ultimate Bedroom",burger:"Perfect Burger",house:"Dream House",back:"← Back",discover:"Discover",discoverSub:"Choose a world for your next game.",ranking:"Leaderboard 🏆",rankingSub:"Player performances on this device.",completedGames:"Completed games",rankedPlayers:"Ranked players",generalRanking:"🏆 Overall leaderboard",rankingEmpty:"Finish a game to start the leaderboard.",profile:"Profile",profileName:"DUELIT Player",profileSub:"Your statistics and recent games.",gamesPlayed:"Games played",itemsWon:"Items won",totalSpent:"Total spent",victories:"Victories",recentGames:"Recent games",profileEmpty:"Your completed games will appear here.",backHome:"← Back to home",settings:"Settings ⚙️",language:"Language",languageHint:"Choose the app language.",appearance:"Appearance",appearanceHint:"Choose your preferred theme.",light:"Light",dark:"Dark",system:"Match phone settings",yellow:"Yellow",history:"Game history",historyHint:"Delete saved results.",clear:"Clear",application:"Application",backMenu:"← Back to menu",setupSub:"Set the rules before starting.",chooseGameUniverse:"🎮 Choose your world",gardenShort:"🌴 Garden",bedroomShort:"🛏️ Bedroom",burgerShort:"🍔 Burger",houseShort:"🏡 House",universeReady:"Your world is ready!",numberPlayers:"👥 Number of players",players:"players",playersHint:"From 2 to 6 players.",startingBudget:"💰 Starting budget per player (€)",budgetHint:"Every player starts with the same amount.",maxItems:"🛍️ Maximum items per player",exactNumber:"Exact number",unlimited:"♾️ Unlimited",maxItemsHint:"Maximum number of items each player can win.",unlimitedHint:"♾️ No item limit, until the budget runs out.",gameTimer:"⏱️ Game timer",withTimer:"⏱️ With timer",withoutTimer:"∞ No timer",timerHint:"Without a timer, the game ends when all items have been presented.",gameDuration:"⏳ Game duration",randomObjects:"🎁 Number of random items",randomObjectsHint:"Choose between 1 and 30 items. Items are selected randomly.",launchGame:"START GAME →",changeUniverse:"Change my world",leaveGame:"← Leave game",timeRemaining:"TIME LEFT",itemToWin:"ITEM TO WIN",currentBid:"CURRENT BID",lastBidder:"🏆 Last bidder",yourTurn:"🎯 It’s the turn of",customIncrease:"Custom bid increase",bid:"BID",skipTurn:"SKIP — PASS MY TURN",playersBudgets:"👥 Players and budgets",auctionResults:"Auction results",gameSummary:"Here is your game summary!",gameRanking:"Game leaderboard",itemsHistory:"Item history",backToMenu:"BACK TO MENU",playAgain:"PLAY AGAIN",navHome:"Home",navDiscover:"Discover",navRanking:"Leaderboard",navProfile:"Profile",configure:"Configure your game",chooseFirst:"Choose a world first: Garden, Bedroom, Burger or House.",budgetError:"Choose a budget greater than €0.",limitError:"Choose a limit of at least 1 item.",itemCountError:"Choose between 1 and 30 items.",durationError:"Check the game duration.",incrementError:"Enter a whole number increase of at least €1.",insufficient:"Not enough budget for this bid.",newItem:"New item! Who will win this auction?",nobody:"Nobody so far",auctionEnd:"Auction ended",available:"Available",passed:"Passed",leading:"Leading the auction",turn:"Their turn",budgetEmpty:"Budget exhausted",limitReached:"Limit reached",yourMove:"Your turn!",unsold:"Nobody won this item.",exitConfirm:"Do you really want to leave this game?",clearConfirm:"Do you really want to delete all history and rankings?",historyCleared:"History deleted.",noItems:"No items were presented.",won:"wins",remaining:"Remaining budget:",spent:"Total spent:",notWon:"Not won",player:"Player",item:"Item",minutes:"minutes",games:"game(s)",objects:"item(s)",victoriesLabel:"win(s)"
},
de:{
appIconTitle:"DUELIT-App-Symbol",appIconHint:"Wähle das Symbol aus, das in der App angezeigt wird. Deine Auswahl wird auf diesem Gerät gespeichert.",iconOriginal:"Original",iconGradient:"Farbverlauf",iconPink:"Rosa",iconFree:"Kostenlos",iconComingSoon:"Demnächst verfügbar",iconOriginalSelected:"Das Originalsymbol ist ausgewählt.",iconGradientSelected:"Das Farbverlaufsymbol ist ausgewählt.",iconPremiumSoon:"Dieses Premium-Symbol ist bald verfügbar!",

ultimateGame:"✦ DAS ULTIMATIVE BIET-SPIEL",letsPlay:"✦ LOS GEHT'S",popular:"BELIEBT",interior:"INNENBEREICH",foodChallenge:"KULINARISCHE HERAUSFORDERUNG",creative:"KREATIV",exploreWorlds:"✦ ENTDECKE DIE WELTEN",topPlayers:"✦ TOP-SPIELER",personalSpace:"✦ DEIN PERSÖNLICHER BEREICH",personalizeExperience:"✦ GESTALTE DEIN ERLEBNIS",getGameReady:"✦ BEREITE DEIN SPIEL VOR",duelitAuction:"✦ DUELIT-VERSTEIGERUNG",gameOver:"✦ SPIEL BEENDET",
heroDesc:"Biete auf deine Lieblingsgegenstände und erschaffe deine eigene Welt.",createGame:"SPIEL ERSTELLEN →",heroNote:"✦ Zu zweit wird alles zur Herausforderung!",chooseUniverse:"Wähle deine Welt",chooseUniverseSub:"Welche Welt möchtet ihr heute erschaffen?",garden:"Traumgarten",bedroom:"Traumschlafzimmer",burger:"Perfekter Burger",house:"Traumhaus",back:"← Zurück",discover:"Entdecken",discoverSub:"Wähle eine Welt für dein nächstes Spiel.",ranking:"Bestenliste 🏆",rankingSub:"Spielerleistungen auf diesem Gerät.",completedGames:"Abgeschlossene Spiele",rankedPlayers:"Spieler in der Rangliste",generalRanking:"🏆 Gesamtwertung",rankingEmpty:"Beende ein Spiel, um die Rangliste zu starten.",profile:"Profil",profileName:"DUELIT-Spieler",profileSub:"Deine Statistiken und letzten Spiele.",gamesPlayed:"Gespielte Spiele",itemsWon:"Gewonnene Gegenstände",totalSpent:"Insgesamt ausgegeben",victories:"Siege",recentGames:"Letzte Spiele",profileEmpty:"Deine abgeschlossenen Spiele erscheinen hier.",backHome:"← Zurück zur Startseite",settings:"Einstellungen ⚙️",language:"Sprache",languageHint:"Wähle die Sprache der App.",appearance:"Darstellung",appearanceHint:"Wähle dein bevorzugtes Design.",light:"Hell",dark:"Dunkel",system:"Wie auf dem Telefon",yellow:"Gelb",history:"Spielverlauf",historyHint:"Gespeicherte Ergebnisse löschen.",clear:"Löschen",application:"Anwendung",backMenu:"← Zurück zum Menü",setupSub:"Lege die Regeln vor dem Start fest.",chooseGameUniverse:"🎮 Wähle deine Welt",gardenShort:"🌴 Garten",bedroomShort:"🛏️ Schlafzimmer",burgerShort:"🍔 Burger",houseShort:"🏡 Haus",universeReady:"Deine Welt ist bereit!",numberPlayers:"👥 Anzahl der Spieler",players:"Spieler",playersHint:"Von 2 bis 6 Spieler.",startingBudget:"💰 Startbudget pro Spieler (€)",budgetHint:"Jeder Spieler beginnt mit demselben Betrag.",maxItems:"🛍️ Maximale Gegenstände pro Spieler",exactNumber:"Feste Anzahl",unlimited:"♾️ Unbegrenzt",maxItemsHint:"Maximale Anzahl an Gegenständen pro Spieler.",unlimitedHint:"♾️ Keine Begrenzung, bis das Budget aufgebraucht ist.",gameTimer:"⏱️ Spielzeit",withTimer:"⏱️ Mit Timer",withoutTimer:"∞ Ohne Timer",timerHint:"Ohne Timer endet das Spiel, wenn alle Gegenstände angeboten wurden.",gameDuration:"⏳ Spieldauer",randomObjects:"🎁 Anzahl zufälliger Gegenstände",randomObjectsHint:"Wähle zwischen 1 und 30 Gegenständen.",launchGame:"SPIEL STARTEN →",changeUniverse:"Welt ändern",leaveGame:"← Spiel verlassen",timeRemaining:"VERBLEIBENDE ZEIT",itemToWin:"GEGENSTAND ZU GEWINNEN",currentBid:"AKTUELLES GEBOT",lastBidder:"🏆 Letzter Bieter",yourTurn:"🎯 Jetzt ist dran:",customIncrease:"Benutzerdefinierter Gebotsschritt",bid:"BIETEN",skipTurn:"ÜBERSPRINGEN — AUSSETZEN",playersBudgets:"👥 Spieler und Budgets",auctionResults:"Auktionsergebnisse",gameSummary:"Hier ist die Zusammenfassung eures Spiels!",gameRanking:"Spielwertung",itemsHistory:"Gegenstandsverlauf",backToMenu:"ZURÜCK ZUM MENÜ",playAgain:"NOCHMAL SPIELEN",navHome:"Start",navDiscover:"Entdecken",navRanking:"Rangliste",navProfile:"Profil",configure:"Spiel konfigurieren",chooseFirst:"Wähle zuerst eine Welt: Garten, Schlafzimmer, Burger oder Haus.",budgetError:"Wähle ein Budget über 0 €.",limitError:"Wähle mindestens 1 Gegenstand.",itemCountError:"Wähle zwischen 1 und 30 Gegenständen.",durationError:"Überprüfe die Spieldauer.",incrementError:"Gib eine ganze Erhöhung von mindestens 1 € ein.",insufficient:"Nicht genug Budget für dieses Gebot.",newItem:"Neuer Gegenstand! Wer gewinnt diese Auktion?",nobody:"Noch niemand",auctionEnd:"Auktion beendet",available:"Verfügbar",passed:"Ausgesetzt",leading:"Führt die Auktion an",turn:"Am Zug",budgetEmpty:"Budget aufgebraucht",limitReached:"Limit erreicht",yourMove:"Du bist dran!",unsold:"Niemand hat diesen Gegenstand gewonnen.",exitConfirm:"Möchtest du dieses Spiel wirklich verlassen?",clearConfirm:"Möchtest du den gesamten Verlauf und die Rangliste löschen?",historyCleared:"Verlauf gelöscht.",noItems:"Es wurden keine Gegenstände angeboten.",won:"gewinnt",remaining:"Restbudget:",spent:"Insgesamt ausgegeben:",notWon:"Nicht gewonnen",player:"Spieler",item:"Gegenstand",minutes:"Minuten",games:"Spiel(e)",objects:"Gegenstand(e)",victoriesLabel:"Sieg(e)"
},
es:{
appIconTitle:"Icono de DUELIT",appIconHint:"Elige el icono que aparece en la aplicación. Tu elección se guardará en este dispositivo.",iconOriginal:"Original",iconGradient:"Degradado",iconPink:"Rosa",iconFree:"Gratis",iconComingSoon:"Próximamente",iconOriginalSelected:"El icono original está seleccionado.",iconGradientSelected:"El icono degradado está seleccionado.",iconPremiumSoon:"¡Este icono prémium estará disponible pronto!",

ultimateGame:"✦ EL JUEGO DE SUBASTAS DEFINITIVO",letsPlay:"✦ ¡A JUGAR!",popular:"POPULAR",interior:"INTERIOR",foodChallenge:"DESAFÍO CULINARIO",creative:"CREATIVO",exploreWorlds:"✦ EXPLORA LOS MUNDOS",topPlayers:"✦ MEJORES JUGADORES",personalSpace:"✦ TU ESPACIO PERSONAL",personalizeExperience:"✦ PERSONALIZA TU EXPERIENCIA",getGameReady:"✦ PREPARA TU PARTIDA",duelitAuction:"✦ SUBASTA DUELIT",gameOver:"✦ PARTIDA TERMINADA",
heroDesc:"Puja por tus objetos favoritos y crea el mejor mundo.",createGame:"CREAR PARTIDA →",heroNote:"✦ ¡Entre dos, todo se convierte en un desafío!",chooseUniverse:"Elige tu mundo",chooseUniverseSub:"¿Qué mundo vais a crear hoy?",garden:"Jardín de ensueño",bedroom:"Dormitorio definitivo",burger:"Hamburguesa perfecta",house:"Casa de ensueño",back:"← Volver",discover:"Descubrir",discoverSub:"Elige un mundo para tu próxima partida.",ranking:"Clasificación 🏆",rankingSub:"Rendimiento de los jugadores en este dispositivo.",completedGames:"Partidas completadas",rankedPlayers:"Jugadores clasificados",generalRanking:"🏆 Clasificación general",rankingEmpty:"Termina una partida para iniciar la clasificación.",profile:"Perfil",profileName:"Jugador DUELIT",profileSub:"Tus estadísticas y tus últimas partidas.",gamesPlayed:"Partidas jugadas",itemsWon:"Objetos ganados",totalSpent:"Total gastado",victories:"Victorias",recentGames:"Partidas recientes",profileEmpty:"Tus partidas completadas aparecerán aquí.",backHome:"← Volver al inicio",settings:"Ajustes ⚙️",language:"Idioma",languageHint:"Elige el idioma de la aplicación.",appearance:"Apariencia",appearanceHint:"Elige tu tema preferido.",light:"Claro",dark:"Oscuro",system:"Igual que el teléfono",yellow:"Amarillo",history:"Historial de partidas",historyHint:"Borrar los resultados guardados.",clear:"Borrar",application:"Aplicación",backMenu:"← Volver al menú",setupSub:"Define las reglas antes de empezar.",chooseGameUniverse:"🎮 Elige tu mundo",gardenShort:"🌴 Jardín",bedroomShort:"🛏️ Dormitorio",burgerShort:"🍔 Hamburguesa",houseShort:"🏡 Casa",universeReady:"¡Tu mundo está listo!",numberPlayers:"👥 Número de jugadores",players:"jugadores",playersHint:"De 2 a 6 jugadores.",startingBudget:"💰 Presupuesto inicial por jugador (€)",budgetHint:"Todos los jugadores empiezan con la misma cantidad.",maxItems:"🛍️ Número máximo de artículos por jugador",exactNumber:"Número exacto",unlimited:"♾️ Ilimitado",maxItemsHint:"Máximo de artículos que puede ganar cada jugador.",unlimitedHint:"♾️ Sin límite de artículos, hasta agotar el presupuesto.",gameTimer:"⏱️ Temporizador de la partida",withTimer:"⏱️ Con temporizador",withoutTimer:"∞ Sin temporizador",timerHint:"Sin temporizador, la partida termina cuando se hayan presentado todos los objetos.",gameDuration:"⏳ Duración de la partida",randomObjects:"🎁 Número de objetos aleatorios",randomObjectsHint:"Elige entre 1 y 30 objetos. Se seleccionarán al azar.",launchGame:"INICIAR PARTIDA →",changeUniverse:"Cambiar mi mundo",leaveGame:"← Salir de la partida",timeRemaining:"TIEMPO RESTANTE",itemToWin:"OBJETO EN SUBASTA",currentBid:"PUJA ACTUAL",lastBidder:"🏆 Último postor",yourTurn:"🎯 Es el turno de",customIncrease:"Incremento personalizado",bid:"PUJAR",skipTurn:"SALTAR — PASAR MI TURNO",playersBudgets:"👥 Jugadores y presupuestos",auctionResults:"Resultados de la subasta",gameSummary:"¡Aquí está el resumen de vuestra partida!",gameRanking:"Clasificación de la partida",itemsHistory:"Historial de objetos",backToMenu:"VOLVER AL MENÚ",playAgain:"JUGAR OTRA VEZ",navHome:"Inicio",navDiscover:"Descubrir",navRanking:"Clasificación",navProfile:"Perfil",configure:"Configura tu partida",chooseFirst:"Primero elige un mundo: Jardín, Dormitorio, Hamburguesa o Casa.",budgetError:"Elige un presupuesto superior a 0 €.",limitError:"Elige un límite de al menos 1 artículo.",itemCountError:"Elige entre 1 y 30 objetos.",durationError:"Comprueba la duración de la partida.",incrementError:"Introduce un incremento entero de al menos 1 €.",insufficient:"Presupuesto insuficiente para esta puja.",newItem:"¡Nuevo objeto! ¿Quién ganará esta subasta?",nobody:"Nadie por ahora",auctionEnd:"Subasta terminada",available:"Disponible",passed:"Ha pasado",leading:"Va ganando la subasta",turn:"Su turno",budgetEmpty:"Presupuesto agotado",limitReached:"Límite alcanzado",yourMove:"¡Te toca jugar!",unsold:"Nadie ha ganado este objeto.",exitConfirm:"¿Seguro que quieres salir de esta partida?",clearConfirm:"¿Seguro que quieres borrar todo el historial y la clasificación?",historyCleared:"Historial borrado.",noItems:"No se ha presentado ningún objeto.",won:"gana",remaining:"Presupuesto restante:",spent:"Total gastado:",notWon:"No adjudicado",player:"Jugador",item:"Objeto",minutes:"minutos",games:"partida(s)",objects:"objeto(s)",victoriesLabel:"victoria(s)"
}
};

// Lëtzebuergesch: kompletter Fallback op Franséisch fir nach net iwwerpréifte Formuléierungen.
LANG.lb={...LANG.fr,
appIconTitle:"Ikon vun DUELIT",appIconHint:"Wielt d’Ikon, déi an der App ugewise gëtt. Är Wiel gëtt op dësem Apparat gespäichert.",iconOriginal:"Original",iconGradient:"Faarfverlaf",iconPink:"Rosa",iconFree:"Gratis",iconComingSoon:"Geschwënn disponibel",iconOriginalSelected:"D’Originalikon ass ausgewielt.",iconGradientSelected:"D’Faarfverlaf-Ikon ass ausgewielt.",iconPremiumSoon:"Dëst Premium-Ikon ass geschwënn disponibel!",

ultimateGame:"✦ DAT ULTIMATIVT Auktiounsspill",letsPlay:"✦ LOOSSE MER SPILLEN",popular:"BELÉIFT",interior:"INTERIEUR",foodChallenge:"KULINARESCH ERAUSFUERDERUNG",creative:"KREATIV",exploreWorlds:"✦ ENTDECKT D'WELTEN",topPlayers:"✦ BESCHT SPILLER",personalSpace:"✦ ÄRE PERSÉINLECHE BERÄICH",personalizeExperience:"✦ PASST ÄR ERLIEFNES UN",
heroDesc:"Bitt op Är Liiblingsartikelen a kreéiert Är eege Welt.",createGame:"SPILL ERSTELLEN →",heroNote:"✦ Zu zwee gëtt alles eng Erausfuerderung!",chooseUniverse:"Wielt Är Welt",chooseUniverseSub:"Wéi eng Welt wëllt Dir haut kreéieren?",garden:"Dramgaart",bedroom:"Dram-Schlofkummer",burger:"Perfekte Burger",house:"Dramhaus",back:"← Zréck",discover:"Entdecken",discoverSub:"Wielt eng Welt fir Äert nächst Spill.",ranking:"Ranglëscht 🏆",profile:"Profil",backHome:"← Zréck op d'Haaptsäit",settings:"Astellungen ⚙️",language:"Sprooch",languageHint:"Wielt d'Sprooch vun der App.",appearance:"Erscheinungsbild",appearanceHint:"Wielt Äert gewënschten Thema.",light:"Hell",dark:"Däischter",system:"Wéi um Telefon",yellow:"Giel",history:"Spillverlaf",historyHint:"Gespäichert Resultater läschen.",clear:"Läschen",application:"Applikatioun",backMenu:"← Zréck an de Menü",setupSub:"Setzt d'Reegelen fest, ier Dir ufänkt.",chooseGameUniverse:"🎮 Wielt Är Welt",gardenShort:"🌴 Gaart",bedroomShort:"🛏️ Schlofkummer",burgerShort:"🍔 Burger",houseShort:"🏡 Haus",universeReady:"Är Welt ass prett!",numberPlayers:"👥 Zuel vun de Spiller",players:"Spiller",playersHint:"Vun 2 bis 6 Spiller.",startingBudget:"💰 Startbudget pro Spiller (€)",budgetHint:"All Spiller fänkt mam selwechte Betrag un.",maxItems:"🛍️ Maximal Unzuel vun Artikelen pro Spiller",exactNumber:"Genee Unzuel",unlimited:"♾️ Onlimitéiert",maxItemsHint:"Maximal Unzuel vun Artikelen, déi all Spiller gewanne kann.",gameTimer:"⏱️ Spillzäit",withTimer:"⏱️ Mat Timer",withoutTimer:"∞ Ouni Timer",timerHint:"Ouni Timer geet d'Spill op en Enn, wann all Objete gewise goufen.",gameDuration:"⏳ Dauer vum Spill",randomObjects:"🎁 Zuel vun zoufällegen Artikelen",randomObjectsHint:"Wielt tëscht 1 an 30 Artikelen.",launchGame:"SPILL STARTEN →",changeUniverse:"Meng Welt änneren",leaveGame:"← Spill verloossen",timeRemaining:"RESCHTZÄIT",itemToWin:"ARTIKEL ZE GEWANNE",currentBid:"AKTUELL GEBOT",lastBidder:"🏆 Leschte Bieter",yourTurn:"🎯 Elo ass",customIncrease:"Individuell Erhéijung",bid:"BIDDEN",skipTurn:"SKIP — MENG RONN IWWERSPRANGEN",playersBudgets:"👥 Spiller a Budgeten",auctionResults:"Auktiounsresultater",gameSummary:"Hei ass de Resumé vun Ärem Spill!",gameRanking:"Spill-Ranglëscht",itemsHistory:"Verlaf vun den Artikelen",backToMenu:"ZRÉCK AN DE MENU",playAgain:"NACH ENG KÉIER SPILLEN",navHome:"Startsäit",navDiscover:"Entdecken",navRanking:"Ranglëscht",navProfile:"Profil",configure:"Konfiguréier däi Spill",chooseFirst:"Wielt fir d'éischt eng Welt: Gaart, Schlofkummer, Burger oder Haus.",budgetError:"Wielt e Budget iwwer 0 €.",limitError:"Wielt eng Limit vun op d'mannst 1 Artikel.",itemCountError:"Wielt tëscht 1 an 30 Artikelen.",durationError:"Kontrolléiert d'Dauer vum Spill.",incrementError:"Gitt eng ganz Zuel vun op d'mannst 1 € an.",insufficient:"Net genuch Budget fir dëst Gebot.",newItem:"Neien Artikel! Wien gewënnt dës Auktioun?",nobody:"Bis elo keen",auctionEnd:"Auktioun eriwwer",available:"Verfügbar",passed:"Huet gepasst",leading:"Féiert d'Auktioun",turn:"Ass un der Rei",budgetEmpty:"Budget opgebraucht",limitReached:"Limit erreecht",yourMove:"Du bass un der Rei!",unsold:"Keen huet dësen Artikel gewonnen.",exitConfirm:"Wëllt Dir dëst Spill wierklech verloossen?",clearConfirm:"Wëllt Dir de ganze Verlaf an d'Ranglëscht läschen?",historyCleared:"Verlaf geläscht.",noItems:"Et goufe keng Artikele gewisen.",won:"gewënnt",remaining:"Reschtbudget:",spent:"Insgesamt ausginn:",notWon:"Net versteet",player:"Spiller",item:"Artikel",minutes:"Minutten",games:"Spill(er)",objects:"Artikel",victoriesLabel:"Victoire(n)",listen:"Lauschteren"
};
LANG.lb.voiceModeTitle="🔊 Lauschtermodus";LANG.lb.voiceModeHint="Aktivéiert oder deaktivéiert de Lauschterknäppchen am Spill.";LANG.lb.voiceOn="Lauschteren un";LANG.lb.voiceOff="Lauschteren aus";
LANG.fr.voiceModeTitle="🔊 Lecture à voix haute";LANG.fr.voiceModeHint="Active ou désactive le bouton Écouter pendant la partie.";
LANG.en.voiceModeTitle="🔊 Voice playback";LANG.en.voiceModeHint="Show or hide the Listen button during the game.";
LANG.de.voiceModeTitle="🔊 Sprachausgabe";LANG.de.voiceModeHint="Aktiviere oder deaktiviere die Anhören-Schaltfläche im Spiel.";
LANG.es.voiceModeTitle="🔊 Reproducción por voz";LANG.es.voiceModeHint="Activa o desactiva el botón Escuchar durante la partida.";
LANG.fr.listen="Écouter";LANG.en.listen="Listen";LANG.de.listen="Anhören";LANG.es.listen="Escuchar";

LANG.fr.ideasTitle='Idées 💡';
LANG.fr.ideasSubtitle='Partage tes idées pour améliorer DUELIT.';
LANG.fr.addIdea='Proposer une idée';
LANG.fr.ideaPlaceholder='Écris ton idée ici...';
LANG.fr.publishIdea='PUBLIER MON IDÉE';
LANG.fr.anonymousNote='Les idées sont publiées anonymement. Aucun pseudo ni photo n’est affiché.';
LANG.fr.communityIdeas='Idées de la communauté';
LANG.fr.mostLiked='Les plus aimées';
LANG.fr.mostRecent='Les plus récentes';
LANG.fr.ideasEmpty='Aucune idée pour le moment. Sois le premier à proposer la tienne !';
LANG.fr.ideaRequired='Écris une idée avant de publier.';
LANG.fr.gameStatsByUniverse='Statistiques par jeu';
LANG.fr.defeats='Défaites';
LANG.fr.navRanking='Idées';
LANG.en.ideasTitle='Ideas 💡';
LANG.en.ideasSubtitle='Share your ideas to improve DUELIT.';
LANG.en.addIdea='Suggest an idea';
LANG.en.ideaPlaceholder='Write your idea here...';
LANG.en.publishIdea='POST MY IDEA';
LANG.en.anonymousNote='Ideas are anonymous. No username or profile photo is shown.';
LANG.en.communityIdeas='Community ideas';
LANG.en.mostLiked='Most liked';
LANG.en.mostRecent='Most recent';
LANG.en.ideasEmpty='No ideas yet. Be the first to suggest one!';
LANG.en.ideaRequired='Write an idea before posting.';
LANG.en.gameStatsByUniverse='Stats by game';
LANG.en.defeats='Defeats';
LANG.en.navRanking='Ideas';
LANG.de.ideasTitle='Ideen 💡';
LANG.de.ideasSubtitle='Teile deine Ideen, um DUELIT zu verbessern.';
LANG.de.addIdea='Idee vorschlagen';
LANG.de.ideaPlaceholder='Schreibe deine Idee hier...';
LANG.de.publishIdea='IDEE VERÖFFENTLICHEN';
LANG.de.anonymousNote='Ideen werden anonym veröffentlicht. Es werden weder Benutzername noch Profilbild angezeigt.';
LANG.de.communityIdeas='Community-Ideen';
LANG.de.mostLiked='Am beliebtesten';
LANG.de.mostRecent='Neueste';
LANG.de.ideasEmpty='Noch keine Ideen. Schlage eine vor!';
LANG.de.ideaRequired='Schreibe zuerst eine Idee.';
LANG.de.gameStatsByUniverse='Statistiken pro Spiel';
LANG.de.defeats='Niederlagen';
LANG.de.navRanking='Ideen';
LANG.es.ideasTitle='Ideas 💡';
LANG.es.ideasSubtitle='Comparte tus ideas para mejorar DUELIT.';
LANG.es.addIdea='Proponer una idea';
LANG.es.ideaPlaceholder='Escribe tu idea aquí...';
LANG.es.publishIdea='PUBLICAR MI IDEA';
LANG.es.anonymousNote='Las ideas son anónimas. No se muestra ningún nombre ni foto de perfil.';
LANG.es.communityIdeas='Ideas de la comunidad';
LANG.es.mostLiked='Más populares';
LANG.es.mostRecent='Más recientes';
LANG.es.ideasEmpty='Todavía no hay ideas. ¡Propón la primera!';
LANG.es.ideaRequired='Escribe una idea antes de publicarla.';
LANG.es.gameStatsByUniverse='Estadísticas por juego';
LANG.es.defeats='Derrotas';
LANG.es.navRanking='Ideas';
LANG.lb.ideasTitle='Iddien 💡';
LANG.lb.ideasSubtitle='Deel deng Iddien, fir DUELIT ze verbesseren.';
LANG.lb.addIdea='Eng Iddi proposéieren';
LANG.lb.ideaPlaceholder='Schreif deng Iddi hei...';
LANG.lb.publishIdea='MENG IDDI VERËFFENTLECHEN';
LANG.lb.anonymousNote='D’Iddie ginn anonym verëffentlecht. Et gëtt kee Benotzernumm a keng Profilfoto gewisen.';
LANG.lb.communityIdeas='Iddie vun der Gemeinschaft';
LANG.lb.mostLiked='Am beléifsten';
LANG.lb.mostRecent='Déi neist';
LANG.lb.ideasEmpty='Nach keng Iddien. Schlo eng als Éischt vir!';
LANG.lb.ideaRequired='Schreif eng Iddi, ier s de se verëffentlechs.';
LANG.lb.gameStatsByUniverse='Statistiken no Spill';
LANG.lb.defeats='Néierlagen';
LANG.lb.navRanking='Iddien';

function tr(key){return LANG[currentLanguage]?.[key]??LANG.fr[key]??key}
function storageGet(key,fallback){try{const v=localStorage.getItem(key);return v===null?fallback:v}catch(e){return fallback}}
function storageSet(key,value){try{localStorage.setItem(key,value)}catch(e){}}
function saveSetupPreferences(){
  const budget=document.getElementById("budget"),limit=document.getElementById("itemLimit"),duration=document.getElementById("gameDuration"),itemCount=document.getElementById("itemCount");
  const names=[...playerNameValues];
  document.querySelectorAll(".player-name-field").forEach((input,index)=>{names[index]=input.value});
  playerNameValues=names;
  writeSavedSetup({selectedPlayers,playerNameValues:names,selectedTheme,limitMode,timerEnabled,budget:budget?.value||"50",itemLimit:limit?.value||"5",duration:duration?.value||"10",itemCount:itemCount?.value||"10"});
}
function restoreSetupPreferences(){
  const budget=document.getElementById("budget"),limit=document.getElementById("itemLimit"),duration=document.getElementById("gameDuration"),itemCount=document.getElementById("itemCount");
  if(budget&&savedSetup.budget!=null)budget.value=savedSetup.budget;
  if(limit&&savedSetup.itemLimit!=null)limit.value=savedSetup.itemLimit;
  if(duration&&savedSetup.duration!=null)duration.value=savedSetup.duration;
  if(itemCount&&savedSetup.itemCount!=null)itemCount.value=savedSetup.itemCount;
  if(selectedTheme&&itemCatalog[selectedTheme])selectedThemeArt=themeIcons[selectedTheme]||"🎮";
}
function getHistory(){try{const h=JSON.parse(storageGet("duelit-history","[]"));return Array.isArray(h)?h:[]}catch(e){return[]}}
function saveHistory(h){storageSet("duelit-history",JSON.stringify(h.slice(-100)))}
function escapeHTML(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function shuffleArray(a){const c=[...a];for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return c}

/* CATALOGUE DES OBJETS */
const itemCatalog={
"Jardin de rêve":[["🪴","Grande plante décorative"],["🪑","Petite chaise de jardin"],["🪑","Fauteuil de jardin classique"],["🪑","Fauteuil de jardin premium"],["🏊","Piscine gonflable"],["🌳","Arbre décoratif"],["☂️","Parasol extérieur"],["🛋️","Petit canapé de jardin"],["🛋️","Grand canapé de jardin"],["🛋️","Canapé d’angle extérieur"],["🔥","Brasero"],["💡","Guirlande lumineuse"],["⛲","Fontaine de jardin"],["🪵","Petite table en bois"],["🪵","Grande table en bois"],["🌺","Massif de fleurs"],["🏡","Petit abri de jardin"],["🧺","Panier de pique-nique"],["🛝","Toboggan extérieur"],["🪴","Jardinière moderne"],["🪷","Bassin décoratif"],["🪨","Rochers décoratifs"],["🌴","Palmier"],["🪻","Parterre de lavande"],["🍃","Mur végétal"],["🪑","Banc simple de jardin"],["🪑","Banc design de jardin"],["🍖","Barbecue"],["🏖️","Petit transat"],["🏖️","Grand transat premium"]],
"Chambre ultime":[["🛏️","Lit simple"],["🛏️","Grand lit double"],["🛏️","Lit king size premium"],["🛋️","Petit canapé de chambre"],["🛋️","Grand canapé de chambre"],["🪞","Grand miroir"],["💡","Lampe design"],["🧸","Gros coussin décoratif"],["🖥️","Bureau gaming compact"],["🖥️","Grand bureau gaming"],["🪑","Petite chaise de bureau"],["🪑","Chaise gaming confortable"],["🪑","Fauteuil gaming premium"],["🗄️","Petite commode"],["🗄️","Grande commode moderne"],["🖼️","Tableau mural"],["🧺","Panier à linge"],["🪟","Rideaux élégants"],["🕯️","Lampe d’ambiance"],["📺","Télévision"],["🪴","Plante intérieure"],["🧥","Grande armoire"],["🎮","Console de jeux"],["🎧","Casque audio"],["🖱️","Souris gaming"],["⌨️","Clavier mécanique"],["🧸","Peluche géante"],["🪞","Miroir lumineux"],["🧶","Grand tapis"],["🧊","Mini-frigo"]],
"Burger parfait":[["🍞","Pain brioché"],["🍞","Pain classique au sésame"],["🍞","Pain aux graines"],["🍞","Pain complet"],["🍞","Pain de mie toasté"],["🥩","Steak haché"],["🥩","Double steak smash"],["🍗","Poulet pané croustillant"],["🍗","Poulet grillé"],["🥬","Steak végétal"],["🥓","Bacon croustillant"],["🧀","Cheddar"],["🧀","Cheddar fondu"],["🧀","Emmental"],["🧀","Gouda"],["🧀","Mozzarella"],["🧀","Fromage à raclette"],["🥬","Salade croquante"],["🍅","Tomate fraîche"],["🧅","Oignons rouges"],["🧅","Oignons grillés"],["🧅","Oignons caramélisés"],["🧅","Oignons frits croustillants"],["🥒","Cornichons"],["🌶️","Jalapeños"],["🥑","Avocat"],["🍄","Champignons grillés"],["🥚","Œuf au plat"],["🥫","Sauce burger"],["🥫","Mayonnaise"],["🥫","Ketchup"],["🥫","Moutarde"],["🥫","Sauce barbecue"],["🥫","Sauce à l’ail"],["🥫","Sauce épicée"],["🥔","Galette de pommes de terre"],["🍞","Deuxième étage de pain"],["🐟", "Poisson pané"],["🐠", "Saumon grillé"],["🦐", "Crevettes grillées"],["🧅", "Rondelles d’oignon"],["🌿", "Roquette"],["🥫", "Sauce tartare"],["🥫", "Sauce cocktail"]],
"Crêpe gourmande":[["🥞", "Crêpe au froment"], ["🥞", "Crêpe au sarrasin"], ["🍫", "Pâte à tartiner au chocolat"], ["🍫", "Chocolat noir fondu"], ["🤍", "Chocolat blanc fondu"], ["🍮", "Caramel au beurre salé"], ["🍦", "Chantilly"], ["🍓", "Fraises fraîches"], ["🍌", "Rondelles de banane"], ["🫐", "Myrtilles"], ["🍒", "Framboises"], ["🍏", "Pommes caramélisées"], ["🍨", "Boule de glace vanille"], ["🍨", "Boule de glace chocolat"], ["🍯", "Miel"], ["🍁", "Sirop d’érable"], ["🍬", "Sucre"], ["🍋", "Jus de citron"], ["🧈", "Beurre fondu"], ["🫙", "Confiture de fraises"], ["🌰", "Crème de marrons"], ["🥜", "Beurre de cacahuète"], ["🌰", "Noisettes concassées"], ["🌰", "Amandes effilées"], ["🥥", "Noix de coco râpée"], ["🍪", "Éclats de biscuits"], ["🍡", "Guimauves"], ["🌈", "Vermicelles colorés"], ["🟤", "Cannelle"], ["🥛", "Lait concentré sucré"], ["🥣", "Yaourt nature"], ["🌿", "Feuilles de menthe"], ["🍊", "Marmelade d’orange amère"], ["🫚", "Gingembre confit"], ["🌶️", "Piment doux"], ["🧂", "Pincée de sel"]],
"Pizza délicieuse":[["🍞","Pâte à pizza classique"],["🍞","Pâte à pizza fine"],["🍞","Pâte à pizza épaisse"],["🍅","Sauce tomate"],["🥛","Crème fraîche"],["🧀","Mozzarella"],["🧀","Mozzarella di bufala"],["🧀","Emmental râpé"],["🧀","Parmesan"],["🧀","Chèvre"],["🧀","Gorgonzola"],["🍖","Jambon"],["🥓","Pepperoni"],["🥓","Chorizo"],["🥓","Lardons"],["🍗","Poulet grillé"],["🥩","Viande hachée"],["🐟","Thon"],["🫒","Olives noires"],["🫒","Olives vertes"],["🍄","Champignons"],["🧅","Oignons rouges"],["🫑","Poivrons"],["🍅","Tomates cerises"],["🌶️","Jalapeños"],["🍍","Ananas"],["🥒","Cornichons"],["🌿","Roquette"],["🌿","Basilic frais"],["🌽","Maïs"],["🥚","Œuf"],["🧄","Ail"],["🌶️","Huile pimentée"]],
"Maison de rêve":[["🛋️","Petit canapé deux places"],["🛋️","Grand canapé familial"],["🛋️","Canapé d’angle"],["🛋️","Canapé de luxe premium"],["📺","Petite télévision"],["📺","Télévision géante"],["🛏️","Lit simple"],["🛏️","Lit king size"],["🪴","Grande plante"],["🪞","Miroir design"],["🪑","Petite chaise"],["🪑","Fauteuil classique"],["🪑","Fauteuil de luxe"],["🖼️","Tableau artistique"],["🧊","Réfrigérateur compact"],["🧊","Grand réfrigérateur américain"],["🍽️","Petite table à manger"],["🍽️","Grande table familiale"],["💡","Suspension design"],["🛁","Baignoire"],["🚿","Douche moderne"],["🧺","Lave-linge"],["🪟","Grande baie vitrée"],["🏡","Terrasse aménagée"],["🔥","Cheminée"],["🍷","Cave à vin"],["🖥️","Salle de cinéma"],["🏊","Piscine intérieure"],["🧖","Sauna"],["💎","Décoration de luxe"]]
};

const themeIcons={"Jardin de rêve":"🌴","Chambre ultime":"🛏️","Burger parfait":"🍔","Pizza délicieuse":"🍕","Maison de rêve":"🏡","Crêpe gourmande":"🥞"};

/* TRADUCTION DES OBJETS */
const OBJECT_TRANSLATIONS={
en:{
"Grande plante décorative":"Large decorative plant","Petite chaise de jardin":"Small garden chair","Fauteuil de jardin classique":"Classic garden armchair","Fauteuil de jardin premium":"Premium garden armchair","Piscine gonflable":"Inflatable pool","Arbre décoratif":"Decorative tree","Parasol extérieur":"Outdoor umbrella","Petit canapé de jardin":"Small garden sofa","Grand canapé de jardin":"Large garden sofa","Canapé d’angle extérieur":"Outdoor corner sofa","Brasero":"Fire pit","Guirlande lumineuse":"String lights","Fontaine de jardin":"Garden fountain","Petite table en bois":"Small wooden table","Grande table en bois":"Large wooden table","Massif de fleurs":"Flower bed","Petit abri de jardin":"Small garden shed","Panier de pique-nique":"Picnic basket","Toboggan extérieur":"Outdoor slide","Jardinière moderne":"Modern planter","Bassin décoratif":"Decorative pond","Rochers décoratifs":"Decorative rocks","Palmier":"Palm tree","Parterre de lavande":"Lavender flower bed","Mur végétal":"Green wall","Banc simple de jardin":"Simple garden bench","Banc design de jardin":"Designer garden bench","Barbecue":"Barbecue","Petit transat":"Small sun lounger","Grand transat premium":"Large premium sun lounger",
"Lit simple":"Single bed","Grand lit double":"Large double bed","Lit king size premium":"Premium king-size bed","Petit canapé de chambre":"Small bedroom sofa","Grand canapé de chambre":"Large bedroom sofa","Grand miroir":"Large mirror","Lampe design":"Designer lamp","Gros coussin décoratif":"Large decorative cushion","Bureau gaming compact":"Compact gaming desk","Grand bureau gaming":"Large gaming desk","Petite chaise de bureau":"Small office chair","Chaise gaming confortable":"Comfortable gaming chair","Fauteuil gaming premium":"Premium gaming chair","Petite commode":"Small dresser","Grande commode moderne":"Large modern dresser","Tableau mural":"Wall painting","Panier à linge":"Laundry basket","Rideaux élégants":"Elegant curtains","Lampe d’ambiance":"Mood lamp","Télévision":"Television","Plante intérieure":"Indoor plant","Grande armoire":"Large wardrobe","Console de jeux":"Game console","Casque audio":"Headset","Souris gaming":"Gaming mouse","Clavier mécanique":"Mechanical keyboard","Peluche géante":"Giant stuffed toy","Miroir lumineux":"Lighted mirror","Grand tapis":"Large rug","Mini-frigo":"Mini fridge",
"Mini burger classique":"Mini classic burger","Burger classique":"Classic burger","Double burger":"Double burger","Burger XXL":"XXL burger","Burger premium au steak":"Premium steak burger","Petite portion de frites":"Small fries","Grande portion de frites":"Large fries","Bacon croustillant":"Crispy bacon","Double bacon":"Double bacon","Fromage classique":"Classic cheese","Double fromage":"Double cheese","Petite boisson":"Small drink","Grande boisson":"Large drink","Poulet croustillant":"Crispy chicken","Double poulet croustillant":"Double crispy chicken","Salade fraîche":"Fresh salad","Tomates fraîches":"Fresh tomatoes","Cornichons":"Pickles","Oignons caramélisés":"Caramelized onions","Petite glace dessert":"Small ice cream","Grande glace dessert":"Large ice cream","Donut":"Donut","Sandwich spécial":"Special sandwich","Cookie géant":"Giant cookie","Gâteau dessert":"Dessert cake","Hot-dog":"Hot dog","Steak premium":"Premium steak","Sauce à l’ail":"Garlic sauce","Sauce épicée":"Spicy sauce","Milkshake premium":"Premium milkshake",

"Pain brioché":"Brioche bun",
"Pain classique au sésame":"Classic sesame bun",
"Pain aux graines":"Seeded bun",
"Pain complet":"Wholemeal bun",
"Pain de mie toasté":"Toasted sandwich bread",
"Steak haché":"Beef patty",
"Double steak smash":"Double smash patties",
"Poulet pané croustillant":"Crispy breaded chicken",
"Poulet grillé":"Grilled chicken",
"Steak végétal":"Plant-based patty", "Poisson pané":"Breaded fish", "Saumon grillé":"Grilled salmon", "Crevettes grillées":"Grilled prawns", "Rondelles d’oignon":"Onion rings", "Roquette":"Rocket", "Sauce tartare":"Tartare sauce", "Sauce cocktail":"Cocktail sauce",
"Bacon croustillant":"Crispy bacon",
"Cheddar":"Cheddar",
"Cheddar fondu":"Melted cheddar",
"Emmental":"Emmental",
"Gouda":"Gouda",
"Mozzarella":"Mozzarella",
"Fromage à raclette":"Raclette cheese",
"Salade croquante":"Crisp lettuce",
"Tomate fraîche":"Fresh tomato",
"Oignons rouges":"Red onions",
"Oignons grillés":"Grilled onions",
"Oignons caramélisés":"Caramelized onions",
"Oignons frits croustillants":"Crispy fried onions",
"Cornichons":"Pickles",
"Jalapeños":"Jalapeños",
"Avocat":"Avocado",
"Champignons grillés":"Grilled mushrooms",
"Œuf au plat":"Fried egg",
"Sauce burger":"Burger sauce",
"Mayonnaise":"Mayonnaise",
"Ketchup":"Ketchup",
"Moutarde":"Mustard",
"Sauce barbecue":"Barbecue sauce",
"Sauce à l’ail":"Garlic sauce",
"Sauce épicée":"Spicy sauce",
"Galette de pommes de terre":"Hash brown",
"Deuxième étage de pain":"Extra middle bun",
"Petit canapé deux places":"Small two-seat sofa","Grand canapé familial":"Large family sofa","Canapé d’angle":"Corner sofa","Canapé de luxe premium":"Premium luxury sofa","Petite télévision":"Small television","Télévision géante":"Giant television","Lit king size":"King-size bed","Grande plante":"Large plant","Miroir design":"Designer mirror","Petite chaise":"Small chair","Fauteuil classique":"Classic armchair","Fauteuil de luxe":"Luxury armchair","Tableau artistique":"Art painting","Réfrigérateur compact":"Compact refrigerator","Grand réfrigérateur américain":"Large American refrigerator","Petite table à manger":"Small dining table","Grande table familiale":"Large family dining table","Suspension design":"Designer pendant light","Baignoire":"Bathtub","Douche moderne":"Modern shower","Lave-linge":"Washing machine","Grande baie vitrée":"Large glass window","Terrasse aménagée":"Furnished terrace","Cheminée":"Fireplace","Cave à vin":"Wine cellar","Salle de cinéma":"Home cinema room","Piscine intérieure":"Indoor swimming pool","Sauna":"Sauna","Décoration de luxe":"Luxury decoration"
},
de:{
"Grande plante décorative":"Große Dekopflanze","Petite chaise de jardin":"Kleiner Gartenstuhl","Fauteuil de jardin classique":"Klassischer Gartensessel","Fauteuil de jardin premium":"Premium-Gartensessel","Piscine gonflable":"Aufblasbarer Pool","Arbre décoratif":"Dekobaum","Parasol extérieur":"Sonnenschirm für draußen","Petit canapé de jardin":"Kleines Gartensofa","Grand canapé de jardin":"Großes Gartensofa","Canapé d’angle extérieur":"Outdoor-Ecksofa","Brasero":"Feuerschale","Guirlande lumineuse":"Lichterkette","Fontaine de jardin":"Gartenbrunnen","Petite table en bois":"Kleiner Holztisch","Grande table en bois":"Großer Holztisch","Massif de fleurs":"Blumenbeet","Petit abri de jardin":"Kleiner Gartenschuppen","Panier de pique-nique":"Picknickkorb","Toboggan extérieur":"Außenrutsche","Jardinière moderne":"Moderner Pflanzkübel","Bassin décoratif":"Dekoteich","Rochers décoratifs":"Dekosteine","Palmier":"Palme","Parterre de lavande":"Lavendelbeet","Mur végétal":"Grüne Wand","Banc simple de jardin":"Einfache Gartenbank","Banc design de jardin":"Design-Gartenbank","Barbecue":"Grill","Petit transat":"Kleiner Liegestuhl","Grand transat premium":"Großer Premium-Liegestuhl",
"Lit simple":"Einzelbett","Grand lit double":"Großes Doppelbett","Lit king size premium":"Premium-Kingsize-Bett","Petit canapé de chambre":"Kleines Schlafzimmersofa","Grand canapé de chambre":"Großes Schlafzimmersofa","Grand miroir":"Großer Spiegel","Lampe design":"Designlampe","Gros coussin décoratif":"Großes Dekokissen","Bureau gaming compact":"Kompakter Gaming-Schreibtisch","Grand bureau gaming":"Großer Gaming-Schreibtisch","Petite chaise de bureau":"Kleiner Bürostuhl","Chaise gaming confortable":"Bequemer Gaming-Stuhl","Fauteuil gaming premium":"Premium-Gaming-Sessel","Petite commode":"Kleine Kommode","Grande commode moderne":"Große moderne Kommode","Tableau mural":"Wandbild","Panier à linge":"Wäschekorb","Rideaux élégants":"Elegante Vorhänge","Lampe d’ambiance":"Stimmungsleuchte","Télévision":"Fernseher","Plante intérieure":"Zimmerpflanze","Grande armoire":"Großer Kleiderschrank","Console de jeux":"Spielkonsole","Casque audio":"Kopfhörer","Souris gaming":"Gaming-Maus","Clavier mécanique":"Mechanische Tastatur","Peluche géante":"Riesiges Plüschtier","Miroir lumineux":"Beleuchteter Spiegel","Grand tapis":"Großer Teppich","Mini-frigo":"Mini-Kühlschrank",
"Mini burger classique":"Kleiner klassischer Burger","Burger classique":"Klassischer Burger","Double burger":"Doppelburger","Burger XXL":"XXL-Burger","Burger premium au steak":"Premium-Steakburger","Petite portion de frites":"Kleine Pommesportion","Grande portion de frites":"Große Pommesportion","Bacon croustillant":"Knuspriger Speck","Double bacon":"Doppelter Speck","Fromage classique":"Klassischer Käse","Double fromage":"Doppelter Käse","Petite boisson":"Kleines Getränk","Grande boisson":"Großes Getränk","Poulet croustillant":"Knuspriges Hähnchen","Double poulet croustillant":"Doppeltes knuspriges Hähnchen","Salade fraîche":"Frischer Salat","Tomates fraîches":"Frische Tomaten","Cornichons":"Gewürzgurken","Oignons caramélisés":"Karamellisierte Zwiebeln","Petite glace dessert":"Kleines Eis","Grande glace dessert":"Großes Eis","Donut":"Donut","Sandwich spécial":"Spezial-Sandwich","Cookie géant":"Riesiger Keks","Gâteau dessert":"Dessertkuchen","Hot-dog":"Hotdog","Steak premium":"Premium-Steak","Sauce à l’ail":"Knoblauchsoße","Sauce épicée":"Scharfe Soße","Milkshake premium":"Premium-Milchshake",

"Pain brioché":"Brioche-Brötchen",
"Pain classique au sésame":"Klassisches Sesambrötchen",
"Pain aux graines":"Mehrkornbrötchen",
"Pain complet":"Vollkornbrötchen",
"Pain de mie toasté":"Getoastetes Toastbrot",
"Steak haché":"Rindfleisch-Patty",
"Double steak smash":"Doppeltes Smash-Patty",
"Poulet pané croustillant":"Knusprig paniertes Hähnchen",
"Poulet grillé":"Gegrilltes Hähnchen",
"Steak végétal":"Pflanzliches Patty", "Poisson pané":"Paniertes Fischfilet", "Saumon grillé":"Gegrillter Lachs", "Crevettes grillées":"Gegrillte Garnelen", "Rondelles d’oignon":"Zwiebelringe", "Roquette":"Rucola", "Sauce tartare":"Remoulade", "Sauce cocktail":"Cocktailsoße",
"Bacon croustillant":"Knuspriger Bacon",
"Cheddar":"Cheddar",
"Cheddar fondu":"Geschmolzener Cheddar",
"Emmental":"Emmentaler",
"Gouda":"Gouda",
"Mozzarella":"Mozzarella",
"Fromage à raclette":"Raclettekäse",
"Salade croquante":"Knackiger Salat",
"Tomate fraîche":"Frische Tomate",
"Oignons rouges":"Rote Zwiebeln",
"Oignons grillés":"Gegrillte Zwiebeln",
"Oignons caramélisés":"Karamellisierte Zwiebeln",
"Oignons frits croustillants":"Knusprig frittierte Zwiebeln",
"Cornichons":"Gewürzgurken",
"Jalapeños":"Jalapeños",
"Avocat":"Avocado",
"Champignons grillés":"Gegrillte Champignons",
"Œuf au plat":"Spiegelei",
"Sauce burger":"Burgersauce",
"Mayonnaise":"Mayonnaise",
"Ketchup":"Ketchup",
"Moutarde":"Senf",
"Sauce barbecue":"Barbecue-Sauce",
"Sauce à l’ail":"Knoblauchsauce",
"Sauce épicée":"Scharfe Sauce",
"Galette de pommes de terre":"Kartoffelrösti",
"Deuxième étage de pain":"Zusätzliches mittleres Brötchen",
"Petit canapé deux places":"Kleines Zweisitzer-Sofa","Grand canapé familial":"Großes Familiensofa","Canapé d’angle":"Ecksofa","Canapé de luxe premium":"Luxus-Premiumsofa","Petite télévision":"Kleiner Fernseher","Télévision géante":"Riesiger Fernseher","Lit king size":"Kingsize-Bett","Grande plante":"Große Pflanze","Miroir design":"Designspiegel","Petite chaise":"Kleiner Stuhl","Fauteuil classique":"Klassischer Sessel","Fauteuil de luxe":"Luxussessel","Tableau artistique":"Kunstbild","Réfrigérateur compact":"Kompakter Kühlschrank","Grand réfrigérateur américain":"Großer amerikanischer Kühlschrank","Petite table à manger":"Kleiner Esstisch","Grande table familiale":"Großer Familientisch","Suspension design":"Design-Pendelleuchte","Baignoire":"Badewanne","Douche moderne":"Moderne Dusche","Lave-linge":"Waschmaschine","Grande baie vitrée":"Große Glasfront","Terrasse aménagée":"Eingerichtete Terrasse","Cheminée":"Kamin","Cave à vin":"Weinkeller","Salle de cinéma":"Heimkino","Piscine intérieure":"Innenpool","Sauna":"Sauna","Décoration de luxe":"Luxusdekoration"
},
es:{
"Grande plante décorative":"Planta decorativa grande","Petite chaise de jardin":"Silla de jardín pequeña","Fauteuil de jardin classique":"Sillón de jardín clásico","Fauteuil de jardin premium":"Sillón de jardín prémium","Piscine gonflable":"Piscina hinchable","Arbre décoratif":"Árbol decorativo","Parasol extérieur":"Sombrilla exterior","Petit canapé de jardin":"Sofá de jardín pequeño","Grand canapé de jardin":"Sofá de jardín grande","Canapé d’angle extérieur":"Sofá esquinero exterior","Brasero":"Brasero","Guirlande lumineuse":"Guirnalda luminosa","Fontaine de jardin":"Fuente de jardín","Petite table en bois":"Mesa pequeña de madera","Grande table en bois":"Mesa grande de madera","Massif de fleurs":"Macizo de flores","Petit abri de jardin":"Caseta de jardín pequeña","Panier de pique-nique":"Cesta de pícnic","Toboggan extérieur":"Tobogán exterior","Jardinière moderne":"Jardinera moderna","Bassin décoratif":"Estanque decorativo","Rochers décoratifs":"Rocas decorativas","Palmier":"Palmera","Parterre de lavande":"Parterre de lavanda","Mur végétal":"Muro vegetal","Banc simple de jardin":"Banco de jardín sencillo","Banc design de jardin":"Banco de jardín de diseño","Barbecue":"Barbacoa","Petit transat":"Tumbona pequeña","Grand transat premium":"Tumbona prémium grande",
"Lit simple":"Cama individual","Grand lit double":"Cama doble grande","Lit king size premium":"Cama king size prémium","Petit canapé de chambre":"Sofá pequeño de dormitorio","Grand canapé de chambre":"Sofá grande de dormitorio","Grand miroir":"Espejo grande","Lampe design":"Lámpara de diseño","Gros coussin décoratif":"Cojín decorativo grande","Bureau gaming compact":"Escritorio gaming compacto","Grand bureau gaming":"Escritorio gaming grande","Petite chaise de bureau":"Silla de escritorio pequeña","Chaise gaming confortable":"Silla gaming cómoda","Fauteuil gaming premium":"Sillón gaming prémium","Petite commode":"Cómoda pequeña","Grande commode moderne":"Cómoda moderna grande","Tableau mural":"Cuadro de pared","Panier à linge":"Cesto para ropa","Rideaux élégants":"Cortinas elegantes","Lampe d’ambiance":"Lámpara ambiental","Télévision":"Televisión","Plante intérieure":"Planta de interior","Grande armoire":"Armario grande","Console de jeux":"Consola de videojuegos","Casque audio":"Auriculares","Souris gaming":"Ratón gaming","Clavier mécanique":"Teclado mecánico","Peluche géante":"Peluche gigante","Miroir lumineux":"Espejo iluminado","Grand tapis":"Alfombra grande","Mini-frigo":"Mininevera",
"Mini burger classique":"Mini hamburguesa clásica","Burger classique":"Hamburguesa clásica","Double burger":"Hamburguesa doble","Burger XXL":"Hamburguesa XXL","Burger premium au steak":"Hamburguesa prémium de ternera","Petite portion de frites":"Ración pequeña de patatas","Grande portion de frites":"Ración grande de patatas","Bacon croustillant":"Beicon crujiente","Double bacon":"Doble beicon","Fromage classique":"Queso clásico","Double fromage":"Doble queso","Petite boisson":"Bebida pequeña","Grande boisson":"Bebida grande","Poulet croustillant":"Pollo crujiente","Double poulet croustillant":"Doble pollo crujiente","Salade fraîche":"Ensalada fresca","Tomates fraîches":"Tomates frescas","Cornichons":"Pepinillos","Oignons caramélisés":"Cebollas caramelizadas","Petite glace dessert":"Helado pequeño","Grande glace dessert":"Helado grande","Donut":"Dónut","Sandwich spécial":"Sándwich especial","Cookie géant":"Galleta gigante","Gâteau dessert":"Pastel de postre","Hot-dog":"Perrito caliente","Steak premium":"Filete prémium","Sauce à l’ail":"Salsa de ajo","Sauce épicée":"Salsa picante","Milkshake premium":"Batido prémium",

"Pain brioché":"Pan brioche",
"Pain classique au sésame":"Pan clásico con sésamo",
"Pain aux graines":"Pan con semillas",
"Pain complet":"Pan integral",
"Pain de mie toasté":"Pan de molde tostado",
"Steak haché":"Hamburguesa de ternera",
"Double steak smash":"Doble carne smash",
"Poulet pané croustillant":"Pollo empanado crujiente",
"Poulet grillé":"Pollo a la parrilla",
"Steak végétal":"Hamburguesa vegetal", "Poisson pané":"Pescado empanado", "Saumon grillé":"Salmón a la parrilla", "Crevettes grillées":"Gambas a la parrilla", "Rondelles d’oignon":"Aros de cebolla", "Roquette":"Rúcula", "Sauce tartare":"Salsa tártara", "Sauce cocktail":"Salsa rosa",
"Bacon croustillant":"Beicon crujiente",
"Cheddar":"Cheddar",
"Cheddar fondu":"Cheddar fundido",
"Emmental":"Emmental",
"Gouda":"Gouda",
"Mozzarella":"Mozzarella",
"Fromage à raclette":"Queso raclette",
"Salade croquante":"Lechuga crujiente",
"Tomate fraîche":"Tomate fresca",
"Oignons rouges":"Cebolla morada",
"Oignons grillés":"Cebolla a la plancha",
"Oignons caramélisés":"Cebolla caramelizada",
"Oignons frits croustillants":"Cebolla frita crujiente",
"Cornichons":"Pepinillos",
"Jalapeños":"Jalapeños",
"Avocat":"Aguacate",
"Champignons grillés":"Champiñones a la parrilla",
"Œuf au plat":"Huevo frito",
"Sauce burger":"Salsa burger",
"Mayonnaise":"Mayonesa",
"Ketchup":"Kétchup",
"Moutarde":"Mostaza",
"Sauce barbecue":"Salsa barbacoa",
"Sauce à l’ail":"Salsa de ajo",
"Sauce épicée":"Salsa picante",
"Galette de pommes de terre":"Tortita de patata",
"Deuxième étage de pain":"Pan adicional intermedio",
"Petit canapé deux places":"Sofá pequeño de dos plazas","Grand canapé familial":"Sofá familiar grande","Canapé d’angle":"Sofá esquinero","Canapé de luxe premium":"Sofá de lujo prémium","Petite télévision":"Televisión pequeña","Télévision géante":"Televisión gigante","Lit king size":"Cama king size","Grande plante":"Planta grande","Miroir design":"Espejo de diseño","Petite chaise":"Silla pequeña","Fauteuil classique":"Sillón clásico","Fauteuil de luxe":"Sillón de lujo","Tableau artistique":"Cuadro artístico","Réfrigérateur compact":"Nevera compacta","Grand réfrigérateur américain":"Nevera americana grande","Petite table à manger":"Mesa de comedor pequeña","Grande table familiale":"Mesa familiar grande","Suspension design":"Lámpara colgante de diseño","Baignoire":"Bañera","Douche moderne":"Ducha moderna","Lave-linge":"Lavadora","Grande baie vitrée":"Ventanal grande","Terrasse aménagée":"Terraza equipada","Cheminée":"Chimenea","Cave à vin":"Bodega","Salle de cinéma":"Sala de cine","Piscine intérieure":"Piscina interior","Sauna":"Sauna","Décoration de luxe":"Decoración de lujo"
}
};

OBJECT_TRANSLATIONS.lb={
"Grande plante décorative":"Grouss dekorativ Planz",
"Petite chaise de jardin":"Klenge Gaardestull",
"Fauteuil de jardin classique":"Klassesche Gaardesessel",
"Fauteuil de jardin premium":"Premium-Gaardesessel",
"Piscine gonflable":"Opblosbar Schwämm",
"Arbre décoratif":"Dekorative Bam",
"Parasol extérieur":"Sonnenschierm fir dobaussen",
"Petit canapé de jardin":"Klenge Gaardesofa",
"Grand canapé de jardin":"Grousst Gaardesofa",
"Canapé d’angle extérieur":"Ecksofa fir dobaussen",
"Brasero":"Feierschuel",
"Guirlande lumineuse":"Liichterketten",
"Fontaine de jardin":"Gaardebrunnen",
"Petite table en bois":"Klenge Holzdësch",
"Grande table en bois":"Groussen Holzdësch",
"Massif de fleurs":"Blummebeet",
"Petit abri de jardin":"Klengt Gaardenhaus",
"Panier de pique-nique":"Picknickkuerf",
"Toboggan extérieur":"Rutschbahn fir dobaussen",
"Jardinière moderne":"Modern Blummekëscht",
"Bassin décoratif":"Dekorative Weier",
"Rochers décoratifs":"Dekorativ Steng",
"Palmier":"Palmbam",
"Parterre de lavande":"Lavendelbeet",
"Mur végétal":"Gréng Mauer",
"Banc simple de jardin":"Einfache Gaardebänk",
"Banc design de jardin":"Design-Gaardebänk",
"Barbecue":"Barbecue",
"Petit transat":"Klengen Deckstull",
"Grand transat premium":"Groussen Premium-Deckstull",
"Lit simple":"Eenzelbett",
"Grand lit double":"Grousst Duebelbett",
"Lit king size premium":"Premium-Kingsize-Bett",
"Petit canapé de chambre":"Klenge Schlofkummersofa",
"Grand canapé de chambre":"Grousst Schlofkummersofa",
"Grand miroir":"Grousse Spigel",
"Lampe design":"Design-Luucht",
"Gros coussin décoratif":"Grousst Dekokëssen",
"Bureau gaming compact":"Kompakte Gaming-Schreifdësch",
"Grand bureau gaming":"Grousse Gaming-Schreifdësch",
"Petite chaise de bureau":"Klenge Bürosstull",
"Chaise gaming confortable":"Bequeme Gaming-Stull",
"Fauteuil gaming premium":"Premium-Gaming-Sessel",
"Petite commode":"Kleng Kommoud",
"Grande commode moderne":"Grouss modern Kommoud",
"Tableau mural":"Mauerbild",
"Panier à linge":"Wäschkuerf",
"Rideaux élégants":"Elegant Riddoen",
"Lampe d’ambiance":"Stëmmungsluucht",
"Télévision":"Televisioun",
"Plante intérieure":"Zëmmerplanz",
"Grande armoire":"Grousse Kleederschaf",
"Console de jeux":"Spillkonsol",
"Casque audio":"Kopfhörer",
"Souris gaming":"Gaming-Maus",
"Clavier mécanique":"Mechanesch Tastatur",
"Peluche géante":"Riesegt Kuscheldéier",
"Miroir lumineux":"Beliichte Spigel",
"Grand tapis":"Grousse Teppech",
"Mini-frigo":"Mini-Frigo",
"Petit canapé deux places":"Klenge Canapé fir zwee",
"Grand canapé familial":"Grousse Familljencanapé",
"Canapé d’angle":"Eckcanapé",
"Canapé de luxe premium":"Luxus-Premiumcanapé",
"Petite télévision":"Kleng Televisioun",
"Télévision géante":"Rieseg Televisioun",
"Lit king size":"Kingsize-Bett",
"Grande plante":"Grouss Planz",
"Miroir design":"Design-Spigel",
"Petite chaise":"Klenge Stull",
"Fauteuil classique":"Klassesche Sessel",
"Fauteuil de luxe":"Luxus-Sessel",
"Tableau artistique":"Konschtbild",
"Réfrigérateur compact":"Kompakte Frigo",
"Grand réfrigérateur américain":"Grousse amerikanesche Frigo",
"Petite table à manger":"Klenge Iessdësch",
"Grande table familiale":"Grousse Familljendësch",
"Suspension design":"Design-Hängeluucht",
"Baignoire":"Buedbidden",
"Douche moderne":"Modern Dusch",
"Lave-linge":"Wäschmaschinn",
"Grande baie vitrée":"Grouss Glasfront",
"Terrasse aménagée":"Agerriichten Terrass",
"Cheminée":"Kamäin",
"Cave à vin":"Wäikeller",
"Salle de cinéma":"Heemkino",
"Piscine intérieure":"Banne-Schwämm",
"Sauna":"Sauna",
"Décoration de luxe":"Luxus-Dekoratioun",
"Pain brioché":"Brioche-Brout", "Pain classique au sésame":"Sesam-Brout", "Pain aux graines":"Kären-Brout", "Pain complet":"Vollkornbrout", "Pain de mie toasté":"Getoastent Toastbrout", "Steak haché":"Gehacktes Fleesch", "Double steak smash":"Duebele Smash-Burger", "Poulet pané croustillant":"Knusprech panéierte Poulet", "Poulet grillé":"Gegrillte Poulet", "Steak végétal":"Vegetaresche Burger", "Poisson pané":"Panéierte Fësch", "Saumon grillé":"Gegrillte Saumon", "Crevettes grillées":"Gegrillte Crevetten", "Rondelles d’oignon":"Zwiwwelréng", "Roquette":"Rucola", "Sauce tartare":"Tartare-Zooss", "Sauce cocktail":"Cocktail-Zooss", "Bacon croustillant":"Knusprech Bacon", "Cheddar":"Cheddar", "Cheddar fondu":"Geschmolzene Cheddar", "Emmental":"Emmentaler", "Gouda":"Gouda", "Mozzarella":"Mozzarella", "Fromage à raclette":"Raclette-Kéis", "Salade croquante":"Knackegen Zalot", "Tomate fraîche":"Frësch Tomat", "Oignons rouges":"Rout Ënnen", "Oignons grillés":"Gegrillten Ënnen", "Oignons caramélisés":"Karamelliséiert Ënnen", "Oignons frits croustillants":"Knusprech frittéiert Ënnen", "Cornichons":"Cornichonen", "Jalapeños":"Jalapeños", "Avocat":"Avocado", "Champignons grillés":"Gegrillte Champignonen", "Œuf au plat":"Spigelee", "Sauce burger":"Burger-Zooss", "Mayonnaise":"Mayonnaise", "Ketchup":"Ketchup", "Moutarde":"Moschter", "Sauce barbecue":"Barbecue-Zooss", "Sauce à l’ail":"Knuewelek-Zooss", "Sauce épicée":"Schaarf Zooss", "Galette de pommes de terre":"Gromperentaart", "Deuxième étage de pain":"Zweet Broutschicht"
};

const UNIVERSE_TRANSLATIONS={
fr:{"Jardin de rêve":"Jardin de rêve","Chambre ultime":"Chambre ultime","Burger parfait":"Burger parfait","Pizza délicieuse":"Pizza délicieuse","Maison de rêve":"Maison de rêve","Crêpe gourmande":"Crêpe gourmande"},
en:{"Jardin de rêve":"Dream Garden","Chambre ultime":"Ultimate Bedroom","Burger parfait":"Perfect Burger","Pizza délicieuse":"Delicious Pizza","Maison de rêve":"Dream House","Crêpe gourmande":"Gourmet Crêpes"},
de:{"Jardin de rêve":"Traumgarten","Chambre ultime":"Traumschlafzimmer","Burger parfait":"Perfekter Burger","Pizza délicieuse":"Leckere Pizza","Maison de rêve":"Traumhaus","Crêpe gourmande":"Köstliche Crêpes"},
es:{"Jardin de rêve":"Jardín de ensueño","Chambre ultime":"Dormitorio definitivo","Burger parfait":"Hamburguesa perfecta","Pizza délicieuse":"Pizza deliciosa","Maison de rêve":"Casa de ensueño","Crêpe gourmande":"Crepes deliciosos"},
lb:{"Jardin de rêve":"Dramgaart","Chambre ultime":"Dram-Schlofkummer","Burger parfait":"Perfekte Burger","Pizza délicieuse":"Lecker Pizza","Maison de rêve":"Dramhaus","Crêpe gourmande":"Lecker Crêpen"}
};

function tUniverse(name){return UNIVERSE_TRANSLATIONS[currentLanguage]?.[name]||name}
function tObject(name){return OBJECT_TRANSLATIONS[currentLanguage]?.[name]||name}


/* TRADUCTIONS FIABLES DE LA SECTION ICONE DES PARAMETRES */
const ICON_SETTINGS_I18N = {
  fr: {title:"Icône dans le jeu", hint:"Elle s’affiche en haut à gauche et au démarrage du jeu.", original:"Original", gradient:"Dégradé", pink:"Rose", free:"Gratuit", soon:"Bientôt disponible", selectedOriginal:"L’icône originale est sélectionnée.", selectedGradient:"L’icône dégradée est sélectionnée."},
  en: {title:"In-game icon", hint:"It appears at the top left and when the game starts.", original:"Original", gradient:"Gradient", pink:"Pink", free:"Free", soon:"Coming soon", selectedOriginal:"The original icon is selected.", selectedGradient:"The gradient icon is selected."},
  de: {title:"Symbol im Spiel", hint:"Es erscheint oben links und beim Start des Spiels.", original:"Original", gradient:"Farbverlauf", pink:"Rosa", free:"Kostenlos", soon:"Demnächst verfügbar", selectedOriginal:"Das Originalsymbol ist ausgewählt.", selectedGradient:"Das Farbverlaufsymbol ist ausgewählt."},
  es: {title:"Icono dentro del juego", hint:"Aparece arriba a la izquierda y al iniciar el juego.", original:"Original", gradient:"Degradado", pink:"Rosa", free:"Gratis", soon:"Próximamente", selectedOriginal:"El icono original está seleccionado.", selectedGradient:"El icono degradado está seleccionado."},
  lb: {title:"Ikon am Spill", hint:"Si steet uewe lénks a beim Start vum Spill.", original:"Original", gradient:"Faarfverlaf", pink:"Rosa", free:"Gratis", soon:"Geschwënn disponibel", selectedOriginal:"D’Originalikon ass ausgewielt.", selectedGradient:"D’Faarfverlaf-Ikon ass ausgewielt."}
};
function updateIconSettingsLanguage(){
  const words = ICON_SETTINGS_I18N[currentLanguage] || ICON_SETTINGS_I18N.fr;

  // Cibler directement chaque élément évite que les textes français par défaut
  // réapparaissent lorsqu'une autre langue est sélectionnée.
  const title = document.querySelector('#settings h3[data-i18n="appIconTitle"]');
  const hint = document.querySelector('#settings p[data-i18n="appIconHint"]');
  const original = document.querySelector('#iconChoiceOriginal [data-i18n="iconOriginal"]');
  const gradient = document.querySelector('#iconChoiceBlue [data-i18n="iconGradient"]');
  const pink = document.querySelector('#iconChoicePink [data-i18n="iconPink"]');
  const freeLabels = document.querySelectorAll('#settings .icon-choice [data-i18n="iconFree"]');
  const soon = document.querySelector('#iconChoicePink [data-i18n="iconComingSoon"]');
  const message = document.getElementById('iconChoiceMessage');

  if(title) title.textContent = words.title;
  if(hint) hint.textContent = words.hint;
  if(original) original.textContent = words.original;
  if(gradient) gradient.textContent = words.gradient;
  if(pink) pink.textContent = words.pink;
  freeLabels.forEach(el => { el.textContent = words.free; });
  if(soon) soon.textContent = words.soon;
}

/* LANGUE */
const DUELIT_ACCOUNT_I18N={
 fr:{title:"Compte",guest:"Connecte-toi pour gérer ton compte DUELIT.",connected:"Compte connecté : ",logout:"Se déconnecter",confirm:"Veux-tu vraiment te déconnecter de ton compte DUELIT ?",cancel:"Annuler",done:"Tu es bien déconnecté."},
 lb:{title:"Mäi Kont",guest:"Mell dech un, fir däin DUELIT-Kont ze verwalten.",connected:"Ugemellte Kont: ",logout:"Ofmellen",confirm:"Wëlls du dech wierklech vun dengem DUELIT-Kont ofmellen?",cancel:"Ofbriechen",done:"Du bass ofgemellt."},
 de:{title:"Konto",guest:"Melde dich an, um dein DUELIT-Konto zu verwalten.",connected:"Angemeldetes Konto: ",logout:"Abmelden",confirm:"Möchtest du dich wirklich von deinem DUELIT-Konto abmelden?",cancel:"Abbrechen",done:"Du wurdest abgemeldet."},
 en:{title:"Account",guest:"Sign in to manage your DUELIT account.",connected:"Signed-in account: ",logout:"Sign out",confirm:"Are you sure you want to sign out of your DUELIT account?",cancel:"Cancel",done:"You have been signed out."},
 es:{title:"Cuenta",guest:"Inicia sesión para gestionar tu cuenta de DUELIT.",connected:"Cuenta conectada: ",logout:"Cerrar sesión",confirm:"¿Seguro que quieres cerrar sesión en tu cuenta de DUELIT?",cancel:"Cancelar",done:"Has cerrado sesión."}
};
function accountText(key){return (DUELIT_ACCOUNT_I18N[currentLanguage]||DUELIT_ACCOUNT_I18N.fr)[key]}
function applyAccountLanguage(){document.querySelectorAll('[data-account-i18n]').forEach(el=>{const key=el.dataset.accountI18n;el.textContent=accountText(key)})}
function updateSettingsAccount(){
 const status=document.getElementById('settingsAccountStatus'),button=document.getElementById('settingsSignOutButton');
 if(!status||!button)return;
 const connected=!!duelProfileAuthenticated;
 button.style.display=connected?'block':'none';
 const del=document.getElementById('settingsDeleteButton');if(del)del.hidden=!connected;
 applyAccountLanguage();
 if(connected)status.textContent=accountText('connected')+(onlineProfile?.display_name||'DUELIT');
}
async function confirmDuelitSignOut(){if(!window.confirm(accountText('confirm')))return;await onlineSignOut(true)}

function applyLanguage(lang){
  if(!LANG[lang])lang="fr";
  currentLanguage=lang;
  window.setTimeout(()=>authLangChanged(),0);
  if(!voiceModeUserChanged)voiceModeEnabled=(lang==="lb");
  storageSet("duelit-language",lang);
  document.documentElement.lang=lang;

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    const translated=LANG[lang]?.[key];
    if(typeof translated === "string") el.textContent=translated;
  });

  updateIconSettingsLanguage();

  const ideaInputEl=document.getElementById("ideaInput");if(ideaInputEl)ideaInputEl.placeholder=tr("ideaPlaceholder");
  const selector=document.getElementById("languageSelect");
  if(selector)selector.value=lang;
  renderAppIconChoice();
  updateIconSettingsLanguage();

  const themeSelect=document.getElementById("themeSelect");
  if(themeSelect){
    themeSelect.querySelector('[value="light"]').textContent=tr("light");
    themeSelect.querySelector('[value="dark"]').textContent=tr("dark");
    themeSelect.querySelector('[value="yellow"]').textContent=tr("yellow");
    themeSelect.querySelector('[value="system"]').textContent=tr("system");
  }

  updateItemOptions();

  if(selectedTheme){
    document.getElementById("themeTitle").textContent=(selectedThemeArt?selectedThemeArt+" ":"")+tUniverse(selectedTheme);
    document.getElementById("gameTitle").textContent=tUniverse(selectedTheme);
    document.getElementById("auctionTheme").textContent=tUniverse(selectedTheme);
  }else{
    document.getElementById("themeTitle").textContent=tr("configure");
  }

  renderPlayers();

  if(document.getElementById("ideas")?.classList.contains("active"))renderIdeas();
  if(document.getElementById("profile").classList.contains("active"))renderProfile();
  if(document.getElementById("game").classList.contains("active")&&!gameFinished)renderAuction();

  if(document.getElementById("results").classList.contains("active")&&gameFinished){
    renderResults([...gamePlayers].sort((a,b)=>b.items.length-a.items.length||b.budget-a.budget));
  }

  applyTicTacToeLanguage();
  if(typeof applyAccountLanguage==="function")applyAccountLanguage();
  if(typeof updateSettingsAccount==="function")updateSettingsAccount();
  if(typeof applyDuelitExtraLanguage==="function")applyDuelitExtraLanguage();
  if(typeof applyDuelitCatalogueLanguage==="function")applyDuelitCatalogueLanguage();
}

function initializeLanguage(){
  const selector=document.getElementById("languageSelect");
  if(selector)selector.value=currentLanguage;
  if(!voiceModeUserChanged)voiceModeEnabled=currentLanguage==="lb";
  applyLanguage(currentLanguage);
  syncVoiceModeControl();
}

/* APPARENCE CLAIRE / SOMBRE / TELEPHONE */
function getEffectiveTheme(mode){
  if(window.dlApp&&window.dlApp.on())return window.dlApp.base();
  if(window.dlFest&&window.dlFest.on())return window.dlFest.mode();
  if(mode==="system")return systemThemeQuery&&systemThemeQuery.matches?"dark":"light";
  if(mode==="yellow")return "yellow";
  return mode==="dark"?"dark":"light";
}

function updateEffectiveTheme(){
  const effectiveTheme=getEffectiveTheme(appearanceMode);
  const dark=effectiveTheme==="dark";
  const yellow=effectiveTheme==="yellow";
  document.body.classList.toggle("dark-mode",dark);
  document.body.classList.toggle("yellow-mode",yellow);
  document.documentElement.setAttribute("data-duelit-theme",dark?"dark":(yellow?"yellow":"light"));

  // Synchronise le fond de la page et la barre supérieure du navigateur iOS.
  const browserColor=dark?"#100e1a":(yellow?"#fff7d6":"#f9f6ff");
  document.documentElement.style.backgroundColor=browserColor;
  document.documentElement.style.colorScheme=dark?"dark":"light";
  const themeColorMeta=document.getElementById("duelitThemeColor");
  if(themeColorMeta)themeColorMeta.setAttribute("content",browserColor);

  const button=document.getElementById("themeToggle");
  if(button){
    button.textContent=dark?"☀️":"🌙";
    button.setAttribute("aria-label",dark?"Enable light mode":"Enable dark mode");
  }

  const select=document.getElementById("themeSelect");
  if(select)select.value=appearanceMode;
}

function applyTheme(mode){
  window.dlApp&&window.dlApp.off();window.dlFest&&window.dlFest.off();
  if(!["light","dark","yellow","system"].includes(mode))mode="system";
  appearanceMode=mode;
  storageSet("duelit-appearance",mode);
  if(mode!=="system")storageSet("duelit-theme",mode);
  updateEffectiveTheme();
}

function toggleTheme(){
  if(!(window.dlApp&&window.dlApp.on())&&window.dlFest&&window.dlFest.on())return window.dlFest.toggle();
  const current=getEffectiveTheme(appearanceMode);
  applyTheme(current==="dark"?"light":"dark");
}

function initializeTheme(){
  appearanceMode=storageGet("duelit-appearance",storageGet("duelit-theme","system"));
  if(!["light","dark","yellow","system"].includes(appearanceMode))appearanceMode="system";
  updateEffectiveTheme();

  if(systemThemeQuery){
    const handleSystemThemeChange=()=>{
      if(appearanceMode==="system")updateEffectiveTheme();
    };
    if(systemThemeQuery.addEventListener){
      systemThemeQuery.addEventListener("change",handleSystemThemeChange);
    }else if(systemThemeQuery.addListener){
      systemThemeQuery.addListener(handleSystemThemeChange);
    }
  }
}

/* ECRAN DE DEMARRAGE */
function initializeSplashScreen(){
  const splash=document.getElementById("splashScreen");
  if(!splash)return;
  // Le menu doit apparaître rapidement, même si un service externe est lent.
  window.dlLoad?dlLoad.boot():window.setTimeout(()=>splash.classList.add("hide"),1400);
}


/* MORPION / TIC-TAC-TOE : réglages propres au jeu */
const TTT_I18N={
fr:{name:"Morpion",player1Name:"Nom du joueur 1",player2Name:"Nom du joueur 2",player1Symbol:"Symbole du joueur 1",starterLabel:"Qui commence la première manche ?",starterNote:"Ensuite, les joueurs commencent chacun leur tour.",random:"Aléatoire",back:"← Retour à Découvrir",subtitle:"Aligne trois symboles pour gagner.",mode:"Mode de jeu",local:"Deux joueurs · même téléphone",bot:"Jouer contre le bot",online:"En ligne · code d’invitation",symbolLabel:"Ton symbole",circleColor:"Couleur du rond",crossColor:"Couleur de la croix",difficulty:"Difficulté du bot",easy:"Facile",medium:"Moyen",hard:"Difficile",extreme:"Extrême",restart:"REJOUER",reset:"Réinitialiser les scores",turnO:"Au tour de ⭕",turnX:"Au tour de ❌",winO:"⭕ gagne la partie !",winX:"❌ gagne la partie !",draw:"Match nul !",localNote:"Le mode local se joue à deux sur le même téléphone. Le mode bot fonctionne hors ligne.",p1:"Joueur 1",p2:"Joueur 2",botName:"Bot DUELIT",round:"Rond",cross:"Croix",available:"DISPONIBLE",onlineNotice:"Connecte-toi à ton compte DUELIT, crée un salon et partage le code avec ton ami. Ton ami pourra rejoindre avec ce code.",inviteCode:"Code d’invitation",createRoom:"Créer une partie",joinRoom:"Rejoindre",play:"JOUER →"},
en:{name:"Tic-Tac-Toe",player1Name:"Player 1 name",player2Name:"Player 2 name",player1Symbol:"Player 1 symbol",starterLabel:"Who starts the first round?",starterNote:"After that, players take turns starting each round.",random:"Random",back:"← Back to Discover",subtitle:"Get three symbols in a row to win.",mode:"Game mode",local:"Two players · same phone",bot:"Play against the bot",online:"Online · invitation code",symbolLabel:"Your symbol",circleColor:"Circle colour",crossColor:"Cross colour",difficulty:"Bot difficulty",easy:"Easy",medium:"Medium",hard:"Hard",extreme:"Extreme",restart:"PLAY AGAIN",reset:"Reset scores",turnO:"⭕'s turn",turnX:"❌'s turn",winO:"⭕ wins!",winX:"❌ wins!",draw:"It's a draw!",localNote:"Local mode is for two players sharing one phone. Bot mode works offline.",p1:"Player 1",p2:"Player 2",botName:"DUELIT Bot",round:"Circle",cross:"Cross",available:"AVAILABLE",onlineNotice:"Sign in to DUELIT, create a room and share its code with your friend. Your friend can join using that code.",inviteCode:"Invitation code",createRoom:"Create game",joinRoom:"Join game"},
de:{name:"Tic-Tac-Toe",player1Name:"Name von Spieler 1",player2Name:"Name von Spieler 2",player1Symbol:"Symbol von Spieler 1",starterLabel:"Wer beginnt die erste Runde?",starterNote:"Danach beginnt jeder Spieler abwechselnd eine Runde.",random:"Zufällig",back:"← Zurück zu Entdecken",subtitle:"Bringe drei Symbole in eine Reihe.",mode:"Spielmodus",local:"Zwei Spieler · ein Telefon",bot:"Gegen den Bot spielen",online:"Online · Einladungscode",symbolLabel:"Dein Symbol",circleColor:"Farbe des Kreises",crossColor:"Farbe des Kreuzes",difficulty:"Bot-Schwierigkeit",easy:"Einfach",medium:"Mittel",hard:"Schwer",extreme:"Extrem",restart:"NOCHMAL SPIELEN",reset:"Punkte zurücksetzen",turnO:"⭕ ist am Zug",turnX:"❌ ist am Zug",winO:"⭕ gewinnt!",winX:"❌ gewinnt!",draw:"Unentschieden!",localNote:"Im lokalen Modus spielen zwei Personen auf einem Telefon. Der Bot funktioniert offline.",p1:"Spieler 1",p2:"Spieler 2",botName:"DUELIT-Bot",round:"Kreis",cross:"Kreuz",available:"VERFÜGBAR",onlineNotice:"Melde dich bei DUELIT an, erstelle einen Raum und teile den Code mit deinem Freund. Dein Freund kann mit diesem Code beitreten.",inviteCode:"Einladungscode",createRoom:"Spiel erstellen",joinRoom:"Beitreten",play:"SPIELEN →"},
es:{name:"Tres en raya",player1Name:"Nombre del jugador 1",player2Name:"Nombre del jugador 2",player1Symbol:"Símbolo del jugador 1",starterLabel:"¿Quién empieza la primera ronda?",starterNote:"Después, los jugadores se turnan para empezar cada ronda.",random:"Aleatorio",back:"← Volver a Descubrir",subtitle:"Alinea tres símbolos para ganar.",mode:"Modo de juego",local:"Dos jugadores · mismo teléfono",bot:"Jugar contra el bot",online:"En línea · código de invitación",symbolLabel:"Tu símbolo",circleColor:"Color del círculo",crossColor:"Color de la cruz",difficulty:"Dificultad del bot",easy:"Fácil",medium:"Medio",hard:"Difícil",extreme:"Extremo",restart:"VOLVER A JUGAR",reset:"Reiniciar puntuaciones",turnO:"Turno de ⭕",turnX:"Turno de ❌",winO:"¡Gana ⭕!",winX:"¡Gana ❌!",draw:"¡Empate!",localNote:"El modo local permite jugar a dos en el mismo teléfono. El bot funciona sin conexión.",p1:"Jugador 1",p2:"Jugador 2",botName:"Bot DUELIT",round:"Círculo",cross:"Cruz",available:"DISPONIBLE",onlineNotice:"Inicia sesión en DUELIT, crea una sala y comparte el código con tu amigo. Tu amigo podrá unirse con ese código.",inviteCode:"Código de invitación",createRoom:"Crear partida",joinRoom:"Unirse",play:"JUGAR →"},
lb:{name:"Dräi gewënnt",player1Name:"Numm vum Spiller 1",player2Name:"Numm vum Spiller 2",player1Symbol:"Symbol vum Spiller 1",starterLabel:"Wien fänkt déi éischt Ronn un?",starterNote:"Duerno fänken d’Spiller ofwiesselnd un.",random:"Zoufälleg",back:"← Zréck op Entdecken",subtitle:"Bréng dräi Symboler an eng Rei.",mode:"Spillmodus",local:"Zwee Spiller · een Telefon",bot:"Géint de Bot spillen",online:"Online · Invitatiounscode",symbolLabel:"Däi Symbol",circleColor:"Faarf vum Krees",crossColor:"Faarf vum Kräiz",difficulty:"Schwieregkeet vum Bot",easy:"Einfach",medium:"Mëttel",hard:"Schwéier",extreme:"Extrem",restart:"NACH ENG KÉIER SPILLEN",reset:"Punkten zrécksetzen",turnO:"⭕ ass um Tour",turnX:"❌ ass um Tour",winO:"⭕ gewënnt!",winX:"❌ gewënnt!",draw:"Gläichstand!",localNote:"Am lokale Modus spillen zwee Leit um selwechten Telefon. De Bot funktionéiert offline.",p1:"Spiller 1",p2:"Spiller 2",botName:"DUELIT-Bot",round:"Krees",cross:"Kräiz",available:"VERFÜGBAR",onlineNotice:"Mell dech bei DUELIT un, erstell e Raum a deelt de Code mat dengem Frënd. Däi Frënd kann domat bäitrieden.",inviteCode:"Invitatiounscode",createRoom:"Spill erstellen",joinRoom:"Bäitrëtt",play:"SPILLEN →"}
};
let tttBoard=Array(9).fill(""),tttTurn="O",tttOver=false,tttScores={O:0,X:0},tttBotTimer=null,tttHumanSymbol="O",tttColors={O:"#ff3c8e",X:"#37a6ff"};
const tttLines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function tttText(k){return (TTT_I18N[currentLanguage]?.[k]||TTT_I18N.fr[k]||k).replaceAll("⭕","○").replaceAll("❌","×")}
function tttSymbol(s){return s==="O"?"◯":"×"}
function openTicTacToe(){showScreen("ticTacToe");resetTicTacToe(true);applyTicTacToeLanguage()}
function startTicTacToe(){
 const mode=document.getElementById("tttMode").value;
 if(mode==="online"){tttOnlineMessage("Crée un salon ou saisis le code d’un ami pour rejoindre sa partie.");return;}
 const diff=document.getElementById("tttDifficulty").value;
 document.getElementById("tttGameDifficulty").value=diff;
 document.getElementById("tttGameDifficultyWrap").hidden=mode!=="bot";
 const pref=document.getElementById("tttStarter")?.value||"random";
 const firstSymbol=(mode==="local"?(document.getElementById("tttHumanSymbol")?.value||"O"):"O");
 tttLastStarter=pref==="p1"?firstSymbol:pref==="p2"?(firstSymbol==="O"?"X":"O"):(Math.random()<.5?firstSymbol:(firstSymbol==="O"?"X":"O"));
 if(mode==="bot")tttLastStarter=tttHumanSymbol;
 tttBoard=Array(9).fill("");tttOver=false;tttTurn=tttLastStarter;
 if(tttBotTimer)clearTimeout(tttBotTimer);if(tttRoundTimer)clearTimeout(tttRoundTimer);
 showScreen("ticTacToeGame");
 applyTicTacToeLanguage();
 renderTicTacToe();
 scheduleTicTacToeBotIfNeeded();
}
function returnToTicTacToeSetup(){if(tttOnlineRoom){leaveTttOnlineGame();return;}if(tttBotTimer)clearTimeout(tttBotTimer);showScreen("ticTacToe");applyTicTacToeLanguage()}
function changeTicTacToeGameDifficulty(value){document.getElementById("tttDifficulty").value=value;}
function applyTicTacToeLanguage(){
 const d=TTT_I18N[currentLanguage]||TTT_I18N.fr;
 document.getElementById("tttPageTitle").textContent=d.name;document.getElementById("tttGameTitle").textContent=d.name;document.getElementById("discoverTttName").textContent=d.name;
 document.querySelectorAll("[data-ttt]").forEach(el=>{const k=el.dataset.ttt;if(d[k]!==undefined)el.textContent=d[k]});
 const mode=document.getElementById("tttMode");if(mode)[...mode.options].forEach(o=>o.textContent=d[o.value]||o.textContent);
 const starter=document.getElementById("tttStarter");if(starter)[...starter.options].forEach(o=>o.textContent=d[o.value]||o.textContent);
 const starterWrap=document.getElementById("tttStarterWrap");if(starterWrap)starterWrap.style.display=mode?.value==="local"?"block":"none";
 const localPlayers=document.getElementById("tttLocalPlayersWrap");if(localPlayers)localPlayers.style.display=mode?.value==="local"?"block":"none";
 const symbolLabel=document.getElementById("tttSymbolLabel");if(symbolLabel)symbolLabel.textContent=mode?.value==="local"?(d.player1Symbol||"Symbole du joueur 1"):(d.symbolLabel||"Ton symbole");
 const sym=document.getElementById("tttHumanSymbol");if(sym){sym.options[0].text="⭕ "+d.round;sym.options[1].text="❌ "+d.cross}
 const diff=document.getElementById("tttDifficulty");if(diff)[...diff.options].forEach(o=>o.textContent=d[o.value]||o.textContent);const gameDiff=document.getElementById("tttGameDifficulty");if(gameDiff)[...gameDiff.options].forEach(o=>o.textContent=d[o.value]||o.textContent);
 const code=document.getElementById("tttRoomCode");if(code)code.placeholder=currentLanguage==="fr"?"AB12CD":"AB12CD";
 renderTicTacToe();
}
function changeTicTacToeMode(){const mode=document.getElementById("tttMode").value;document.getElementById("tttDifficultyWrap").style.display=mode==="bot"?"block":"none";document.getElementById("tttOnlinePanel").hidden=mode!=="online";document.getElementById("tttSymbolWrap").style.display=mode==="online"?"none":"block";const localPlayers=document.getElementById("tttLocalPlayersWrap");if(localPlayers)localPlayers.style.display=mode==="local"?"block":"none";const symbolLabel=document.getElementById("tttSymbolLabel");if(symbolLabel)symbolLabel.textContent=mode==="local"?(tttText("player1Symbol")):tttText("symbolLabel");resetTicTacToe()}
function changeTicTacToeSymbol(){tttHumanSymbol=document.getElementById("tttHumanSymbol").value;resetTicTacToe()}
function changeTicTacToeColor(symbol,value){
 const other=symbol==="O"?"X":"O";
 if(value.toLowerCase()===tttColors[other].toLowerCase()){
   const fallback=symbol==="O"?"#ff3c8e":"#37a6ff";
   tttColors[symbol]=fallback;
   const picker=document.getElementById(symbol==="O"?"tttOColor":"tttXColor");if(picker)picker.value=fallback;
   alert(tttText("differentColors"));
 }else tttColors[symbol]=value;
 renderTicTacToe();
}
function resetTicTacToe(clearScores=false){
 if(tttBotTimer)clearTimeout(tttBotTimer);if(tttRoundTimer)clearTimeout(tttRoundTimer);tttBotTimer=null;tttRoundTimer=null;
 if(clearScores)tttScores={O:0,X:0};
 tttHumanSymbol=document.getElementById("tttHumanSymbol")?.value||tttHumanSymbol;
 tttBoard=Array(9).fill("");const pref=document.getElementById("tttStarter")?.value||"random";const modeNow=document.getElementById("tttMode")?.value||"local";const firstSymbol=modeNow==="local"?(document.getElementById("tttHumanSymbol")?.value||"O"):"O";tttLastStarter=pref==="p1"?firstSymbol:pref==="p2"?(firstSymbol==="O"?"X":"O"):(Math.random()<.5?firstSymbol:(firstSymbol==="O"?"X":"O"));if(modeNow==="bot")tttLastStarter=tttHumanSymbol;tttTurn=tttLastStarter;tttOver=false;renderTicTacToe();
 scheduleTicTacToeBotIfNeeded();
}
function tttWinner(board){for(const line of tttLines){const [a,b,c]=line;if(board[a]&&board[a]===board[b]&&board[a]===board[c])return {player:board[a],line}}return null}
function renderTicTacToe(){const board=document.getElementById("tttBoard");if(!board)return;const mode=document.getElementById("tttMode")?.value||"local",botSymbol=tttHumanSymbol==="O"?"X":"O";board.querySelectorAll(".ttt-cell").forEach((cell,i)=>{const v=tttBoard[i];cell.textContent=v?tttSymbol(v):"";cell.classList.toggle("o",v==="O");cell.classList.toggle("x",v==="X");cell.classList.remove("winner");cell.style.color=v?tttColors[v]:"";cell.disabled=tttOver||!!v||(mode==="bot"&&tttTurn===botSymbol)||(mode==="online"&&(!tttOnlineRoom||tttTurn!==tttOnlineSymbol))});
 document.getElementById("tttOSymbol").textContent="◯";document.getElementById("tttXSymbol").textContent="×";
 document.getElementById("tttOSymbol").style.color=tttColors.O;document.getElementById("tttXSymbol").style.color=tttColors.X;document.getElementById("tttOSymbol").style.color=tttColors.O;document.getElementById("tttXSymbol").style.color=tttColors.X;
 const p1Name=(document.getElementById("tttPlayer1Name")?.value||"").trim()||tttText("p1"),p2Name=(document.getElementById("tttPlayer2Name")?.value||"").trim()||tttText("p2");const p1Symbol=mode==="local"?(document.getElementById("tttHumanSymbol")?.value||"O"):"O",p2Symbol=p1Symbol==="O"?"X":"O";document.getElementById("tttOName").textContent=mode==="bot"&&tttHumanSymbol==="X"?tttText("botName"):mode==="local"?(p1Symbol==="O"?p1Name:p2Name):tttText("p1");document.getElementById("tttXName").textContent=mode==="bot"&&tttHumanSymbol==="O"?tttText("botName"):mode==="local"?(p1Symbol==="X"?p1Name:p2Name):(mode==="bot"?tttText("p1"):tttText("p2"));
 document.getElementById("tttOScore").textContent=tttScores.O;document.getElementById("tttXScore").textContent=tttScores.X;const win=tttWinner(tttBoard);document.getElementById("tttStatus").textContent=win?tttText(win.player==="O"?"winO":"winX"):tttBoard.every(Boolean)?tttText("draw"):tttText(tttTurn==="O"?"turnO":"turnX");if(win)win.line.forEach(i=>board.querySelector(`[data-cell="${i}"]`)?.classList.add("winner"));
}
function playTicTacToeCell(index){const mode=document.getElementById("tttMode").value,botSymbol=tttHumanSymbol==="O"?"X":"O";if(tttOver||tttBoard[index]||(mode==="bot"&&tttTurn===botSymbol))return;if(mode==="online"){makeTttOnlineMove(index);return;}tttBoard[index]=tttTurn;finishTicTacToeMove();if(!tttOver&&mode==="bot"&&tttTurn===botSymbol){renderTicTacToe();tttBotTimer=setTimeout(playTicTacToeBot,420)}}
function finishTicTacToeMove(){
 const win=tttWinner(tttBoard),draw=!win&&tttBoard.every(Boolean);if(win||draw)try{const bot=(document.getElementById('tttMode')||{}).value==='bot',v=id=>(document.getElementById(id)?.value||'').trim(),n1=v('tttPlayer1Name')||'Joueur 1',n2=v('tttPlayer2Name')||'Joueur 2',of=sym=>sym===tttHumanSymbol?n1:n2;window.dlRank&&dlRank('ttt',bot?[n1]:[n1,n2],win?[of(win.player)]:[])}catch(e){}
 if(win){tttOver=true;tttScores[win.player]++;renderTicTacToe();scheduleTicTacToeNextRound();return}
 if(draw){tttOver=true;renderTicTacToe();scheduleTicTacToeNextRound();return}
 tttTurn=tttTurn==="O"?"X":"O";renderTicTacToe();
}
let tttRoundTimer=null,tttLastStarter="O";
function scheduleTicTacToeNextRound(){
 if(tttRoundTimer)clearTimeout(tttRoundTimer);
 if(document.getElementById("tttMode")?.value!=="online")tttRoundTimer=setTimeout(()=>{
   tttRoundTimer=null;
   tttBoard=Array(9).fill("");tttOver=false;tttLastStarter=tttLastStarter==="O"?"X":"O";tttTurn=tttLastStarter;
   renderTicTacToe();scheduleTicTacToeBotIfNeeded();
 },1700);
}
function scheduleTicTacToeBotIfNeeded(){
 const mode=document.getElementById("tttMode")?.value||"local",botSymbol=tttHumanSymbol==="O"?"X":"O";
 if(mode==="bot"&&!tttOver&&tttTurn===botSymbol){if(tttBotTimer)clearTimeout(tttBotTimer);tttBotTimer=setTimeout(playTicTacToeBot,420)}
}
function tttMinimax(board,player,botSymbol){const win=tttWinner(board);if(win)return win.player===botSymbol?10:-10;if(board.every(Boolean))return 0;let best=player===botSymbol?-Infinity:Infinity;for(let i=0;i<9;i++)if(!board[i]){board[i]=player;const score=tttMinimax(board,player==="X"?"O":"X",botSymbol);board[i]="";best=player===botSymbol?Math.max(best,score):Math.min(best,score)}return best}
function playTicTacToeBot(){if(tttOver)return;const botSymbol=tttHumanSymbol==="O"?"X":"O",empty=tttBoard.map((v,i)=>v?null:i).filter(v=>v!==null),difficulty=document.getElementById("tttGameDifficulty")?.value||document.getElementById("tttDifficulty").value;let move;if(difficulty==="easy"&&Math.random()<.58)move=empty[Math.floor(Math.random()*empty.length)];else if(difficulty==="medium"&&Math.random()<.28)move=empty[Math.floor(Math.random()*empty.length)];else{const scored=empty.map(i=>{tttBoard[i]=botSymbol;const score=tttMinimax(tttBoard,tttHumanSymbol,botSymbol);tttBoard[i]="";return {i,score}});const max=Math.max(...scored.map(x=>x.score));move=scored.find(x=>x.score===max)?.i??empty[0]}tttBoard[move]=botSymbol;finishTicTacToeMove()}
document.addEventListener("click",e=>{const cell=e.target.closest(".ttt-cell");if(cell)playTicTacToeCell(Number(cell.dataset.cell))});

/* MORPION EN LIGNE — nécessite la migration SQL DUELIT-TTT-ONLINE.sql */
let tttOnlineRoom=null,tttOnlineSymbol=null,tttOnlinePoll=null,tttOnlineBusy=false,tttOnlineChannel=null;
function tttOnlineMessage(message){if(tttOnlineRoom&&tttOnlineRoom.dn)return;const el=document.getElementById('tttOnlineStatus');if(el)el.textContent=message||''}
async function tttOnlineReady(){await initializeDuelSupabase();const {data:{session},error}=await duelSupabase.auth.getSession();if(error)throw error;if(!session)throw new Error('Connecte-toi à ton compte DUELIT avant de créer ou rejoindre une partie en ligne.');return session}
function tttOnlineEnterGame(room,symbol){tttOnlineRoom=room;tttOnlineSymbol=symbol;document.getElementById('tttOnlineLeave').hidden=false;document.getElementById('tttOnlineRoomBadge').hidden=false;document.getElementById('tttOnlineGameCode').textContent='CODE : '+room.code;document.getElementById('tttMode').value='online';tttBoard=Array(9).fill('');tttTurn='O';tttOver=false;tttScores={O:0,X:0};showScreen('ticTacToeGame');tttOnlineRefresh();if(tttOnlinePoll)clearInterval(tttOnlinePoll);if(tttOnlineChannel)duelSupabase.removeChannel(tttOnlineChannel);tttOnlineChannel=duelSupabase.channel('duelit-ttt-'+room.id).on('postgres_changes',{event:'UPDATE',schema:'public',table:'duelit_ttt_rooms',filter:'id=eq.'+room.id},()=>tttOnlineRefresh()).subscribe();tttOnlinePoll=setInterval(tttOnlineRefresh,8000)}
async function createTttOnlineRoom(){const b=document.querySelector('#tttOnlinePanel [data-ttt="createRoom"]');try{if(b)b.disabled=true;tttOnlineMessage('Connexion au serveur…');await tttOnlineReady();const {data,error}=await duelSupabase.rpc('duelit_ttt_create_room');if(error)throw error;if(!data?.room_id||!data?.room_code)throw new Error('Le serveur n’a pas renvoyé le code du salon. Vérifie que le script SQL DUELIT-TTT-ONLINE a bien été exécuté.');const code=String(data.room_code).toUpperCase();document.getElementById('tttRoomCode').value=code;tttOnlineMessage('Salon créé ! Code : '+code+' — partage-le avec ton ami.');tttOnlineEnterGame({id:data.room_id,code},'O')}catch(e){tttOnlineMessage(onlineError(e));console.error('TTT create room',e)}finally{if(b)b.disabled=false}}
async function joinTttOnlineRoom(){const b=document.querySelector('#tttOnlinePanel [data-ttt="joinRoom"]');try{if(b)b.disabled=true;const code=(document.getElementById('tttRoomCode').value||'').replace(/[^a-z0-9]/gi,'').toUpperCase();if(!/^[A-Z0-9]{6}$/.test(code))throw new Error('Entre un code d’invitation valide de 6 caractères.');tttOnlineMessage('Recherche du salon…');await tttOnlineReady();const {data,error}=await duelSupabase.rpc('duelit_ttt_join_room',{p_code:code});if(error)throw error;if(!data?.room_id)throw new Error('Salon introuvable ou déjà complet. Vérifie le code.');tttOnlineEnterGame({id:data.room_id,code},data.symbol||'X')}catch(e){tttOnlineMessage(onlineError(e));console.error('TTT join room',e)}finally{if(b)b.disabled=false}}
async function tttOnlineRefresh(){if(!tttOnlineRoom||tttOnlineRoom.dn||tttOnlineBusy)return;tttOnlineBusy=true;try{const {data,error}=await duelSupabase.from('duelit_ttt_rooms').select('id,code,host_user_id,guest_user_id,board,turn,status,winner').eq('id',tttOnlineRoom.id).single();if(error)throw error;tttBoard=Array.isArray(data.board)?data.board:Array(9).fill('');tttTurn=data.turn||'O';tttOver=data.status==='finished';const oName='Hôte · ◯',xName=data.guest_user_id?'Invité · ×':'En attente…';document.getElementById('tttOName').textContent=oName;document.getElementById('tttXName').textContent=xName;renderTicTacToe();document.getElementById('tttStatus').textContent=data.status==='waiting'?'En attente du deuxième joueur…':data.winner?(data.winner==='draw'?'Match nul !':(data.winner==='O'?'L’hôte gagne !':'L’invité gagne !')):(tttTurn===tttOnlineSymbol?'À toi de jouer':'En attente de ton adversaire…');if(data.status==='finished'&&tttOnlinePoll){clearInterval(tttOnlinePoll);tttOnlinePoll=null}}catch(e){tttOnlineMessage(onlineError(e));console.error('TTT refresh',e)}finally{tttOnlineBusy=false}}
async function makeTttOnlineMove(index){if(!tttOnlineRoom||tttTurn!==tttOnlineSymbol||tttBoard[index])return;try{const {error}=await duelSupabase.rpc('duelit_ttt_make_move',{p_room_id:tttOnlineRoom.id,p_cell:index});if(error)throw error;await tttOnlineRefresh()}catch(e){tttOnlineMessage(onlineError(e));console.error('TTT move',e)}}
function copyTttOnlineCode(){if(tttOnlineRoom?.code)GenUIcopyTttCode(tttOnlineRoom.code)}
function GenUIcopyTttCode(code){if(navigator.clipboard?.writeText){navigator.clipboard.writeText(code).then(()=>tttOnlineMessage('Code copié !')).catch(()=>{tttOnlineMessage('Code : '+code+' — copie-le manuellement.')})}else{tttOnlineMessage('Code : '+code+' — copie-le manuellement.')}}
function leaveTttOnlineGame(){if(tttOnlinePoll)clearInterval(tttOnlinePoll);tttOnlinePoll=null;if(tttOnlineChannel&&duelSupabase)duelSupabase.removeChannel(tttOnlineChannel);tttOnlineChannel=null;tttOnlineRoom=null;tttOnlineSymbol=null;document.getElementById('tttOnlineLeave').hidden=true;document.getElementById('tttOnlineRoomBadge').hidden=true;showScreen('ticTacToe')}


/* DUELIT PARTY — fenêtre globale de création/rejoindre un lobby */
function openDuelitParty(){const el=document.getElementById('duelitPartyOverlay');if(!el)return;el.classList.add('open');document.body.style.overflow='hidden';setTimeout(()=>document.querySelector('#duelitPartyDigits input')?.focus({preventScroll:true}),80)}
function closeDuelitParty(){document.getElementById('duelitPartyOverlay')?.classList.remove('open');document.body.style.overflow=''}
function duelitPartyCode(){return [...document.querySelectorAll('#duelitPartyDigits input')].map(x=>x.value).join('')}
function duelitPartyStatus(message){const el=document.getElementById('duelitPartyStatus');if(el)el.textContent=message||''}
function duelitPartyBusy(busy){['duelitPartyJoinBtn','duelitPartyCreateBtn'].forEach(id=>{const b=document.getElementById(id);if(b)b.disabled=busy})}
async function duelitPartyJoin(){
  const code=duelitPartyCode();
  if(!/^\d{6}$/.test(code)){duelitPartyStatus('Entre les 6 chiffres du code de ton ami.');return}
  duelitPartyBusy(true);duelitPartyStatus('Recherche du salon…');
  try{
    await initializeDuelSupabase();
    const {data:{session},error:se}=await duelSupabase.auth.getSession();if(se)throw se;
    /* deux sortes de salons : ceux du serveur, et ceux tenus par l'appareil de l'hôte (Duno, Ludo, Magnat…) */
    const direct=window.dlTrouverSalon?dlTrouverSalon(code).catch(()=>''):Promise.resolve('');
    let resolved=null,refus=null;
    if(session){const r=await duelSupabase.rpc('duelit_resolve_lobby_code',{p_code:code});resolved=r.data;refus=r.error}
    if(refus||!resolved||!resolved.game_key){
      const jeu=await direct;
      if(jeu){duelitPartyStatus('');dlEntrerSalon(jeu,code);return}
      if(!session)throw new Error('Connecte-toi à ton compte DUELIT avant de rejoindre une partie.');
      if(refus)throw refus;
      throw new Error('Aucun salon actif ne correspond à ce code. Vérifie les 6 chiffres.');
    }
    const game=resolved.game_key;
    if(game==='auction'){
      closeDuelitParty();showScreen('online');await onlineRefreshAuth();
      if(!duelProfileAuthenticated)throw new Error('Connecte-toi puis réessaie.');
      const input=document.getElementById('onlineRoomCode');if(input)input.value=code;
      await onlineJoinRoom();
    }else if(game==='ttt'){
      closeDuelitParty();showScreen('ticTacToe');document.getElementById('tttMode').value='online';changeTicTacToeMode();
      const input=document.getElementById('tttRoomCode');if(input)input.value=code;await joinTttOnlineRoom();
    }else if(game==='c4'){
      closeDuelitParty();await joinC4OnlineRoom(code);
    }else if(['chess','checkers','dots'].includes(game)){
      closeDuelitParty();window.openDuelitBoardGame(game);document.getElementById('dbMode').value='online';dbChooseMode('online');
      document.getElementById('dbOnlineCode').value=code;await dbJoinOnlineRoom();
    }else throw new Error('Ce type de salon n’est pas encore pris en charge.');
    duelitPartyStatus('Code reconnu : '+game+'.');
  }catch(e){duelitPartyStatus(onlineError(e));console.error('DUELIT party join',e)}
  finally{duelitPartyBusy(false)}
}
async function duelitPartyCreate(){
  duelitPartyBusy(true);duelitPartyStatus('Création de ton salon…');
  try{
    const game=document.getElementById('duelitPartyGame').value;
    if(window.dlSalonJeux&&dlSalonJeux[game]){closeDuelitParty();dlSalonOuvrir(game)}
    else if(game==='ttt'){closeDuelitParty();showScreen('ticTacToe');document.getElementById('tttMode').value='online';changeTicTacToeMode();await createTttOnlineRoom()}
    else if(game==='c4'){closeDuelitParty();await createC4OnlineRoom()}
    else if(['chess','checkers','dots'].includes(game)){closeDuelitParty();window.openDuelitBoardGame(game);document.getElementById('dbMode').value='online';dbChooseMode('online');await dbCreateOnlineRoom()}
    else{closeDuelitParty();showScreen('online');await onlineRefreshAuth();if(!duelProfileAuthenticated)throw new Error('Connecte-toi pour créer ton salon, puis réessaie.');await onlineCreateRoom()}
  }catch(e){duelitPartyStatus(onlineError(e));console.error('DUELIT party create',e)}
  finally{duelitPartyBusy(false)}
}
(function bindDuelitPartyDigits(){const inputs=[...document.querySelectorAll('#duelitPartyDigits input')];inputs.forEach((input,i)=>{input.addEventListener('input',()=>{input.value=input.value.replace(/\D/g,'').slice(-1);if(input.value&&i<inputs.length-1)inputs[i+1].focus();});input.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!input.value&&i>0)inputs[i-1].focus();if(e.key==='Enter')duelitPartyJoin()});input.addEventListener('paste',e=>{const value=(e.clipboardData?.getData('text')||'').replace(/\D/g,'').slice(0,6);if(value){e.preventDefault();value.split('').forEach((n,j)=>{if(inputs[j])inputs[j].value=n});inputs[Math.min(value.length,5)].focus()}})})})();

/* Accueil : vitrine colorée des jeux disponibles, avec défilement et swipe */
const homeFeaturedGames=[
 {key:'auction',title:'ENCHÈRES DUELIT',desc:'Remporte les objets et crée ton univers.',image:'images/vignettes/encheres.webp',tag:'✦ THE ULTIMATE BIDDING GAME',action:()=>createGame()},
 {key:'connect',title:'PUISSANCE 4',desc:'Aligne quatre jetons avant ton adversaire.',image:'images/vignettes/puissance-4.webp',tag:'✦ DUELIT MINI-GAMES',action:()=>openConnectFour()},
 {key:'ttt',title:'MORPION',desc:'Trois symboles alignés pour gagner.',image:'images/vignettes/morpion.webp',tag:'✦ DUELIT MINI-GAMES',action:()=>openTicTacToe()},
 {key:'chess',title:'ÉCHECS',desc:'Anticipe chaque coup et protège ton roi.',image:'images/vignettes/echecs.webp',tag:'✦ DUELIT MINI-GAMES',action:()=>openDuelitBoardGame('chess')},
 {key:'checkers',title:'DAMES',desc:'Prépare tes prises et deviens roi.',image:'images/vignettes/dames.webp',tag:'✦ DUELIT MINI-GAMES',action:()=>openDuelitBoardGame('checkers')},
 {key:'uno',title:'DUNO',desc:'Joue tes cartes et débarrasse-toi de ta main.',image:'images/vignettes/duno-accueil.webp',tag:'✦ DUELIT MINI-GAMES',action:()=>openUnoSetup()},
];
let homeFeaturedIndex=0,homeFeaturedTimer=null,homeCarouselPointer=null;
function renderHomeFeatured(index,animate=true,direction=1){
 const hero=document.getElementById('homeGameCarousel');if(!hero)return;
 homeFeaturedIndex=(index+homeFeaturedGames.length)%homeFeaturedGames.length;
 const game=homeFeaturedGames[homeFeaturedIndex];
 const title=document.getElementById('homeSlideTitle'),desc=document.getElementById('homeSlideDesc'),art=document.getElementById('homeSlideArt'),tag=document.getElementById('homeSlideEyebrow');
 if(animate){hero.classList.remove('is-changing','slide-next','slide-prev');void hero.offsetWidth;hero.classList.add('is-changing',direction<0?'slide-prev':'slide-next')}
 title.textContent=game.title;desc.textContent=game.desc;art.innerHTML='<img alt="Illustration '+game.title.replace(/&/g,'et')+'" src="'+game.image+'">';tag.textContent=game.tag;
 const dots=document.getElementById('homeCarouselDots');dots.innerHTML=homeFeaturedGames.map((g,i)=>`<button type="button" class="${i===homeFeaturedIndex?'active':''}" aria-label="Afficher ${g.title}" aria-current="${i===homeFeaturedIndex?'true':'false'}" onclick="renderHomeFeatured(${i},true,${i>homeFeaturedIndex?1:-1})"></button>`).join('');
}
function playHomeFeaturedGame(){
 const game=homeFeaturedGames[homeFeaturedIndex];
 if(!game)return;
 if(typeof game.action!=='function'){
   console.error('[DUELIT] Action manquante pour le jeu vedette :',game.key);
   return;
 }
 try{
   game.action();
 }catch(error){
   console.error('[DUELIT] Impossible d’ouvrir la configuration de',game.key,error);
 }
}
function stepHomeFeatured(direction){renderHomeFeatured(homeFeaturedIndex+direction,true,direction);resetHomeFeaturedRotation()}
function resetHomeFeaturedRotation(){if(homeFeaturedTimer)clearInterval(homeFeaturedTimer);homeFeaturedTimer=setInterval(()=>{if(document.visibilityState==='visible'&&document.getElementById('home')?.classList.contains('active'))renderHomeFeatured(homeFeaturedIndex+1,true,1)},4000)}
function startHomeFeaturedRotation(){renderHomeFeatured(homeFeaturedIndex,false);resetHomeFeaturedRotation()}
(function bindHomeCarouselGestures(){const hero=document.getElementById('homeGameCarousel');if(!hero)return;
 hero.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;homeCarouselPointer={x:e.clientX,y:e.clientY,id:e.pointerId};try{hero.setPointerCapture(e.pointerId)}catch(_){}},{passive:true});
 hero.addEventListener('pointerup',e=>{if(!homeCarouselPointer||homeCarouselPointer.id!==e.pointerId)return;const dx=e.clientX-homeCarouselPointer.x,dy=e.clientY-homeCarouselPointer.y;homeCarouselPointer=null;if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.15){stepHomeFeatured(dx<0?1:-1)}},{passive:true});
 hero.addEventListener('pointercancel',()=>homeCarouselPointer=null,{passive:true});
 hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();stepHomeFeatured(1)}if(e.key==='ArrowLeft'){e.preventDefault();stepHomeFeatured(-1)}});
})();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&document.getElementById('home')?.classList.contains('active'))resetHomeFeaturedRotation();else if(homeFeaturedTimer)clearInterval(homeFeaturedTimer)});
/* NAVIGATION */function showScreen(id){
  const target=document.getElementById(id);
  if(!target)return;
  // Les actualités ne doivent être visibles que sur l’écran Découvrir.
  const newsTrack=document.querySelector(".news-track");
  if(newsTrack){
    const onDiscover = id === "discover";
    newsTrack.style.display = onDiscover ? "" : "none";
    newsTrack.style.visibility = onDiscover ? "" : "hidden";
    newsTrack.style.pointerEvents = onDiscover ? "" : "none";
    newsTrack.inert = !onDiscover;
    if(onDiscover) newsTrack.removeAttribute("aria-hidden");
    else newsTrack.setAttribute("aria-hidden", "true");
  }
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  target.classList.add("active");
  if(id==="settings") { updateIconSettingsLanguage(); initializeDuelitSupabaseSafely(); }
  if(id==="ticTacToe"||id==="ticTacToeGame") applyTicTacToeLanguage();
  if(id==="profile"||id==="online")placeAuth(id);
  if(id==="profile") refreshProfileGate();
  const nav=document.getElementById("bottomNav");
  nav.style.display=["home","discover","ranking","ideas","profile"].includes(id)?"flex":"none";
  document.querySelectorAll(".nav-button").forEach(b=>b.classList.toggle("active",b.dataset.screen===id));
  if(id==="ideas")renderIdeas();
  if(id==="profile")renderProfile();
  window.scrollTo({top:0,behavior:"smooth"});
}

/* Recherche approximative dans le catalogue Découvrir */
function normalizeDiscoverText(value){
  return String(value||"").toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
}
function discoverEditDistance(a,b){
  if(a===b)return 0;if(!a.length)return b.length;if(!b.length)return a.length;
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){let cur=[i];for(let j=1;j<=b.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur;}return prev[b.length];
}
function discoverTermMatches(term,haystack){
  if(!term)return true;if(haystack.includes(term))return true;
  const terms=term.split(/\s+/).filter(Boolean),words=haystack.split(/\s+/);
  return terms.every(q=>words.some(w=>w.startsWith(q)||((q.length>=4||w.length>=4)&&discoverEditDistance(q,w)<=(Math.min(q.length,w.length)>=5?2:1))));
}
function discoverGameSearchChanged(value){
  const query=normalizeDiscoverText(value);let visible=0;
  document.querySelectorAll("#discover .discover-category").forEach(section=>{
    let inSection=0;section.querySelectorAll(".discover-cards .tile[data-search]").forEach(card=>{
      const text=normalizeDiscoverText((card.innerText||"")+" "+card.dataset.search);
      const match=discoverTermMatches(query,text);card.hidden=!match;if(match)inSection++;
    });
    section.hidden=inSection===0;visible+=inSection;
  });
  const empty=document.getElementById("discoverNoResults");if(empty)empty.hidden=visible!==0;
}
function clearDiscoverGameSearch(){const input=document.getElementById("discoverGameSearch");if(input){input.value="";discoverGameSearchChanged("");input.focus();}}

function navigateTo(id){if(!["skipBo","unoGame"].includes(id))releaseGameOrientation();showScreen(id)}
function closeNewsAndPlay(name,art){
  // Fermer réellement la galerie avec la même routine que le bouton FERMER,
  // mais sans relancer son minuteur puisque l'on quitte Découvrir.
  if(typeof window.closeNewsGallery === "function") window.closeNewsGallery({resume:false});
  document.querySelectorAll(".news-track").forEach(track=>{
    track.classList.remove("news-expanded");
    track.removeAttribute("aria-modal");
    track.setAttribute("aria-hidden", "true");
    track.inert = true;
    track.style.display = "none";
    track.style.visibility = "hidden";
    track.style.pointerEvents = "none";
  });
  // Nettoyer aussi les verrous de défilement laissés par la galerie.
  document.body.style.removeProperty("overflow");
  document.documentElement.style.removeProperty("overflow");
  document.body.classList.remove("news-open", "modal-open", "no-scroll");
  document.documentElement.classList.remove("news-open", "modal-open", "no-scroll");
  // Même point d'entrée que le choix de Pizza depuis l'accueil.
  pick(name,art);
}

/* UNIVERS */
function pick(name,art){
  if(!itemCatalog[name])return;
  selectedTheme=name;
  selectedThemeArt=art||themeIcons[name];
  document.getElementById("themeTitle").textContent=(selectedThemeArt?selectedThemeArt+" ":"")+tUniverse(name);
  renderPlayers();
  saveSetupPreferences();
  showScreen("setup");
}
function setGameMode(mode){
  if(!["local","bot","online"].includes(mode))return;
  gameMode=mode;
  const cards={local:"localModeCard",bot:"botModeCard",online:"onlineModeCard"};
  Object.entries(cards).forEach(([key,id])=>{
    const el=document.getElementById(id);
    if(el){el.classList.toggle("selected",mode===key);el.setAttribute("aria-pressed",String(mode===key))}
  });
  const botWrap=document.getElementById("botDifficultyWrap");
  if(botWrap)botWrap.style.display=mode==="bot"?"block":"none";
  const onlineNote=document.querySelector('[data-online-i18n="note"]');
  if(onlineNote)onlineNote.style.display=mode==="online"?"block":"none";
  const countHint=document.querySelector('[data-i18n="playersHint"]');
  if(countHint)countHint.textContent=mode==="local"?"De 2 à 20 joueurs.":mode==="bot"?"De 2 à 20 participants, toi compris.":"En ligne : jusqu’à 20 joueurs dans le salon. Le nombre se définit selon les personnes qui rejoignent.";
}
function createGame(){
  if(!["local","bot","online"].includes(gameMode))setGameMode("local");
  document.getElementById("themeTitle").textContent=selectedTheme&&itemCatalog[selectedTheme]?(selectedThemeArt?selectedThemeArt+" ":"")+tUniverse(selectedTheme):tr("configure");
  renderPlayers();
  saveSetupPreferences();
  showScreen("setup");
}

/* JOUEURS */
function changePlayers(delta){
  selectedPlayers=Math.max(2,Math.min(20,selectedPlayers+delta));
  document.getElementById("playerCount").textContent=selectedPlayers;
  renderPlayers();
  saveSetupPreferences();
}

function renderPlayers(){
  const box=document.getElementById("playerNames");
  if(!box)return;

  box.querySelectorAll(".player-name-field").forEach((input,index)=>{
    playerNameValues[index]=input.value;
  });

  while(playerNameValues.length<selectedPlayers){
    playerNameValues.push(tr("player")+" "+(playerNameValues.length+1));
  }

  box.innerHTML="";
  for(let i=0;i<selectedPlayers;i++){
    if(!playerNameValues[i]||/^Joueur \d+$/.test(playerNameValues[i])||/^Player \d+$/.test(playerNameValues[i])||/^Spieler \d+$/.test(playerNameValues[i])||/^Jugador \d+$/.test(playerNameValues[i])){
      playerNameValues[i]=tr("player")+" "+(i+1);
    }

    const chip=document.createElement("div");
    chip.className="player-chip";

    const label=document.createElement("label");
    label.textContent="👤 "+tr("player")+" "+(i+1);
    label.setAttribute("for","playerName"+i);

    const input=document.createElement("input");
    input.type="text";
    input.id="playerName"+i;
    input.className="player-name-field";
    input.placeholder=tr("player")+" "+(i+1);
    input.maxLength=20;
    input.autocomplete="off";
    input.value=playerNameValues[i];

    input.addEventListener("input",()=>{playerNameValues[i]=input.value;saveSetupPreferences()});
    chip.append(label,input);
    box.appendChild(chip);
  }

  document.getElementById("playerCount").textContent=selectedPlayers;
  saveSetupPreferences();
}

/* OPTIONS */
function setLimitMode(mode){
  limitMode=mode;
  document.getElementById("manualChoice").classList.toggle("selected",mode==="manual");
  document.getElementById("unlimitedChoice").classList.toggle("selected",mode==="unlimited");
  document.getElementById("manualLimitWrap").style.display=mode==="manual"?"block":"none";
  document.getElementById("unlimitedNote").style.display=mode==="unlimited"?"block":"none";
  saveSetupPreferences();
}

function setTimerMode(enabled){
  timerEnabled=enabled;
  document.getElementById("timerOnChoice").classList.toggle("selected",enabled);
  document.getElementById("timerOffChoice").classList.toggle("selected",!enabled);
  document.getElementById("durationWrap").style.display=enabled?"block":"none";
  saveSetupPreferences();
}

function updateItemOptions(){
  const select=document.getElementById("itemCount");
  if(!select)return;
  const previous=Number(select.value)||10;
  select.innerHTML="";
  for(let i=1;i<=30;i++){
    const option=document.createElement("option");
    option.value=i;
    option.textContent=i+" "+tr("objects");
    select.appendChild(option);
  }
  select.value=String(Math.min(30,Math.max(1,previous)));
}

/* LANCEMENT */
function startGame(){
  if(gameMode==="online"){
    if(!selectedTheme||!itemCatalog[selectedTheme]){alert(tr("chooseFirst"));return;}
    showScreen("online");
    initializeDuelSupabase().then(()=>onlineRefreshAuth()).catch(e=>onlineMessage("onlineAuthMessage",onlineError(e)));
    return;
  }
  syncVoiceModeControl();
  if(!selectedTheme||!itemCatalog[selectedTheme]){
    alert(tr("chooseFirst"));
    return;
  }

  const budget=Number(document.getElementById("budget").value);
  const limit=Number(document.getElementById("itemLimit").value);
  const duration=Number(document.getElementById("gameDuration").value);
  const itemCount=Number(document.getElementById("itemCount").value);

  if(!Number.isFinite(budget)||budget<=0){alert(tr("budgetError"));return}
  if(limitMode==="manual"&&(!Number.isInteger(limit)||limit<1)){alert(tr("limitError"));return}
  if(!Number.isInteger(itemCount)||itemCount<1||itemCount>30){alert(tr("itemCountError"));return}
  if(timerEnabled&&(!Number.isFinite(duration)||duration<=0)){alert(tr("durationError"));return}

  const names=[];
  for(let i=0;i<selectedPlayers;i++){
    const input=document.getElementById("playerName"+i);
    names.push(input&&input.value.trim()?input.value.trim():tr("player")+" "+(i+1));
  }

  playerNameValues=[...names];
  saveSetupPreferences();
  const botNames=["🤖 DUELIT Bot","🧠 Bot Stratège","⚡ Bot Expert","👾 Bot Rival","🔥 Bot Ultime"];
  gamePlayers=names.map((name,index)=>({
    id:index,
    name:gameMode==="bot"&&index>0?(botNames[(index-1)%botNames.length]):name,
    budget,startingBudget:budget,items:[],spent:0,
    isBot:gameMode==="bot"&&index>0
  }));
  window.duelitBotDifficulty=document.getElementById("botDifficulty")?.value||"medium";
  auctionItems=window.dlDraw?dlDraw(selectedTheme,itemCatalog[selectedTheme],itemCount,gamePlayers.length):shuffleArray(itemCatalog[selectedTheme]).slice(0,itemCount);
  auctionIndex=0;
  auctionHistory=[];
  gameFinished=false;
  gameSaved=false;
  currentPrice=0;
  currentLeader=null;
  passedPlayers=new Set();

  // Tirage au sort du premier joueur, puis rotation continue entre les joueurs.
  nextStartingPlayerIndex=Math.floor(Math.random()*gamePlayers.length);

  lastGameSettings={budget,limitMode,limit,timerEnabled,duration,itemCount,selectedPlayers};
  clearGameTimers();
  gameEndTime=timerEnabled?Date.now()+duration*60000:Infinity;

  document.getElementById("gameTitle").textContent=tUniverse(selectedTheme);
  document.getElementById("auctionPanel").style.display="block";
  document.querySelector(".players-box").style.display="block";
  document.getElementById("timerBox").style.display=timerEnabled?"block":"none";

  showScreen("game");

  if(timerEnabled){
    gameTimerInterval=setInterval(updateGameTimer,1000);
    updateGameTimer();
  }else{
    document.getElementById("gameTimer").textContent="∞";
  }

  beginAuction();
}

function clearGameTimers(){
  if(botTurnTimeout){clearTimeout(botTurnTimeout);botTurnTimeout=null}
  if(gameTimerInterval){clearInterval(gameTimerInterval);gameTimerInterval=null}
  if(auctionTransitionTimeout){clearTimeout(auctionTransitionTimeout);auctionTransitionTimeout=null}
}

/* ENCHERES */
function playerCanBid(index){
  const player=gamePlayers[index];
  if(!player||passedPlayers.has(index))return false;
  if(player.budget<=currentPrice)return false;
  if(limitMode==="manual"&&player.items.length>=Number(document.getElementById("itemLimit").value))return false;
  return true;
}

function beginAuction(){
  if(gameFinished)return;
  if(timerEnabled&&Date.now()>=gameEndTime){endGame();return}
  if(auctionIndex>=auctionItems.length){endGame();return}

  currentPrice=0;
  currentLeader=null;
  selectedBidIncrement=1;
  passedPlayers=new Set();

  const firstEligible=findNextEligiblePlayer(nextStartingPlayerIndex,null);
  if(firstEligible===null){endGame();return}

  currentTurnIndex=firstEligible;
  const item=auctionItems[auctionIndex];

  document.getElementById("itemArt").textContent=item[0];
  document.getElementById("itemName").textContent=tObject(item[1]);
  document.getElementById("auctionProgress").textContent=tr("item")+" "+(auctionIndex+1)+" / "+auctionItems.length;
  document.getElementById("auctionTheme").textContent=tUniverse(selectedTheme);
  document.getElementById("auctionMessage").textContent=tr("newItem");

  renderAuction();
  scheduleBotTurn();
}

function setVoiceMode(enabled){
  voiceModeUserChanged=true;
  voiceModeEnabled=!!enabled;
  const button=document.getElementById("speakItemButton");
  if(button)button.style.display=voiceModeEnabled?"inline-flex":"none";
}
function syncVoiceModeControl(){
  const toggle=document.getElementById("voiceModeToggle");
  if(toggle)toggle.checked=voiceModeEnabled;
  const button=document.getElementById("speakItemButton");
  if(button)button.style.display=voiceModeEnabled?"inline-flex":"none";
}
function speakCurrentItem(){
  if(!voiceModeEnabled)return;
  const item=auctionItems[auctionIndex];
  if(!item)return;
  if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){
    alert(currentLanguage==="lb"?"Dës Funktioun gëtt vun dësem Browser net ënnerstëtzt.":"La lecture vocale n’est pas prise en charge par ce navigateur.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(tObject(item[1]));
  const locales={fr:"fr-FR",en:"en-GB",de:"de-DE",es:"es-ES",lb:"lb-LU"};
  utterance.lang=locales[currentLanguage]||"fr-FR";
  const voices=window.speechSynthesis.getVoices();
  const wanted=utterance.lang.toLowerCase();
  const voice=voices.find(v=>v.lang.toLowerCase()===wanted)||voices.find(v=>v.lang.toLowerCase().startsWith(currentLanguage+"-"));
  if(currentLanguage==="lb"&&!voice){
    alert("Keng lëtzebuergesch Stëmm ass op dësem Apparat disponibel. Installéiert eng Lëtzebuergesch Stëmm, wann Ären Apparat dat erlaabt.");
    return;
  }
  if(voice)utterance.voice=voice;
  window.speechSynthesis.speak(utterance);
}

function renderAuction(){
  const player=gamePlayers[currentTurnIndex];
  const locale={de:"de-DE",es:"es-ES",en:"en-GB",lb:"lb-LU",fr:"fr-FR"}[currentLanguage];

  document.getElementById("currentPrice").textContent=new Intl.NumberFormat(locale).format(currentPrice)+" €";
  document.getElementById("currentLeader").textContent=currentLeader===null?tr("nobody"):gamePlayers[currentLeader].name;
  document.getElementById("currentTurn").textContent=player?player.name+" ("+player.budget+" €)":tr("auctionEnd");

  const canPlay=player&&playerCanBid(currentTurnIndex);
  document.getElementById("bidIncrementDisplay").textContent="+ "+selectedBidIncrement+" €";
  document.getElementById("bidMinus").disabled=!canPlay||selectedBidIncrement<=1;
  document.getElementById("bidPlus").disabled=!canPlay||!player||player.budget<currentPrice+selectedBidIncrement+1;
  document.getElementById("bidSubmit").disabled=!canPlay||!player||player.budget<currentPrice+selectedBidIncrement;
  document.getElementById("skipButton").disabled=!canPlay;

  renderAuctionPlayers();
}

function renderAuctionPlayers(){
  const box=document.getElementById("auctionPlayers");
  box.innerHTML="";

  gamePlayers.forEach((player,index)=>{
    const chip=document.createElement("div");
    chip.className="player-chip";

    if(index===currentTurnIndex)chip.classList.add("current-player");
    if(index===currentLeader)chip.classList.add("leading-player");
    if(passedPlayers.has(index))chip.classList.add("eliminated-player");

    let status=tr("available");
    if(passedPlayers.has(index))status=tr("passed");
    else if(index===currentLeader)status=tr("leading");
    else if(index===currentTurnIndex)status=tr("turn");
    else if(player.budget<=0)status=tr("budgetEmpty");
    else if(limitMode==="manual"&&player.items.length>=Number(document.getElementById("itemLimit").value))status=tr("limitReached");

    const name=document.createElement("strong");
    name.textContent=player.name;

    const budget=document.createElement("small");
    budget.textContent="💰 "+player.budget.toLocaleString()+" €";

    const statusLine=document.createElement("small");
    statusLine.textContent=status;

    const itemsLine=document.createElement("small");
    itemsLine.textContent="🏆 "+player.items.length+" "+tr("objects");

    chip.append(name,budget,statusLine,itemsLine);
    if(index===currentTurnIndex)box.insertBefore(chip,box.firstChild);
    else box.appendChild(chip);
  });
}

function placeBid(increment){
  if(gameFinished)return;
  if(timerEnabled&&Date.now()>=gameEndTime){endGame();return}

  const player=gamePlayers[currentTurnIndex];
  if(!player||!playerCanBid(currentTurnIndex))return;
  if(!Number.isInteger(increment)||increment<1)return;

  const newPrice=currentPrice+increment;
  if(player.budget<newPrice){
    document.getElementById("auctionMessage").textContent=tr("insufficient");
    return;
  }

  currentPrice=newPrice;
  currentLeader=currentTurnIndex;
  document.getElementById("auctionMessage").textContent=player.name+" "+tr("won")+" "+currentPrice+" € !";
  moveToNextBidder();
}

function adjustBidIncrement(change){
  const player=gamePlayers[currentTurnIndex];
  if(!player||!playerCanBid(currentTurnIndex))return;
  const next=Math.max(1,selectedBidIncrement+change);
  if(currentPrice+next>player.budget)return;
  selectedBidIncrement=next;
  renderAuction();
}

function submitSelectedBid(){
  const n=selectedBidIncrement;
  /* +5, +10 ou +25 ne servent qu’une fois : la mise suivante repart à +1 */
  selectedBidIncrement=1;
  placeBid(n);
}

function skipTurn(){
  if(gameFinished||!playerCanBid(currentTurnIndex))return;
  passedPlayers.add(currentTurnIndex);
  document.getElementById("auctionMessage").textContent=gamePlayers[currentTurnIndex].name+" — "+tr("passed")+".";
  moveToNextBidder();
}

function findNextEligiblePlayer(startIndex,excludedIndex){
  const total=gamePlayers.length;
  if(!total)return null;

  for(let step=0;step<total;step++){
    const index=(startIndex+step)%total;
    if(index!==excludedIndex&&playerCanBid(index))return index;
  }
  return null;
}

function moveToNextBidder(){
  if(gameFinished)return;

  // Les tours d’enchères avancent dans l’ordre des joueurs, sans modifier
  // le joueur qui commencera le prochain objet.
  const next=findNextEligiblePlayer((currentTurnIndex+1)%gamePlayers.length,currentLeader);

  if(next===null){
    if(currentLeader!==null)awardItem();
    else unsoldItem();
    return;
  }

  currentTurnIndex=next;
  renderAuction();
  scheduleBotTurn();
}

/* ADVERSAI IA */
let botTurnTimeout=null;
function scheduleBotTurn(){
  if(botTurnTimeout){clearTimeout(botTurnTimeout);botTurnTimeout=null}
  const player=gamePlayers[currentTurnIndex];
  if(gameMode!=="bot"||!player?.isBot||gameFinished)return;
  const difficulty=window.duelitBotDifficulty||"medium";
  const delay={easy:1500,medium:1100,hard:850,extreme:650}[difficulty]||1100;
  botTurnTimeout=setTimeout(()=>{botTurnTimeout=null;playBotTurn(currentTurnIndex)},delay);
}
function playBotTurn(index){
  if(gameFinished||index!==currentTurnIndex)return;
  const bot=gamePlayers[index];
  if(!bot?.isBot||!playerCanBid(index))return;
  const difficulty=window.duelitBotDifficulty||"medium";
  const strength={easy:.24,medium:.42,hard:.62,extreme:.82}[difficulty]||.42;
  const item=auctionItems[auctionIndex];
  const itemValue=botItemValue(item?.[1]||"");
  const maxSpend=Math.max(1,Math.floor(Math.min(bot.budget*strength,itemValue*(.55+strength))));
  const nextPrice=currentPrice+1;
  const shouldBid=nextPrice<=maxSpend && (currentLeader===null || Math.random()<(difficulty==="extreme"?.96:difficulty==="hard"?.84:difficulty==="medium"?.68:.48));
  if(shouldBid){
    const extra=difficulty==="extreme"?Math.floor(Math.random()*3):difficulty==="hard"?Math.floor(Math.random()*2):0;
    const increment=Math.max(1,Math.min(1+extra,bot.budget-currentPrice,maxSpend-currentPrice));
    if(increment>=1)placeBid(increment);else skipTurn();
  }else skipTurn();
}
function botItemValue(name){
  const text=String(name).toLowerCase();
  const crepe=(itemCatalog["Crêpe gourmande"]||[]).some(x=>x[1]===name);
  if(crepe)return /tartiner|chantilly|beurre salé|fraises fraîches|glace|^crêpe/.test(text)?24:/menthe|gingembre|piment|amère|sel$|yaourt/.test(text)?7:15;
  const premium=/premium|luxe|géant|xxl|king|gaming|piscine|sauna|cinéma|familial/.test(text);
  const base=/pizza|burger|canapé|lit|télévision|bureau|table|console/.test(text)?22:14;
  return premium?base*1.6:base;
}

/* ATTRIBUTION */
function awardItem(){
  if(gameFinished||currentLeader===null)return;

  const winner=gamePlayers[currentLeader];
  const item=auctionItems[auctionIndex];

  if(!winner||winner.budget<currentPrice){unsoldItem();return}
  if(limitMode==="manual"&&winner.items.length>=Number(document.getElementById("itemLimit").value)){unsoldItem();return}

  winner.budget-=currentPrice;
  winner.spent+=currentPrice;
  winner.items.push({name:item[1],icon:item[0],price:currentPrice});

  auctionHistory.push({item:item[1],icon:item[0],winner:winner.name,price:currentPrice});

  document.getElementById("auctionMessage").textContent="🏆 "+winner.name+" "+tr("won")+" "+tObject(item[1])+" — "+currentPrice+" € !";

  renderAuctionPlayers();
  auctionIndex++;
  scheduleNextAuction();
}

function unsoldItem(){
  if(gameFinished)return;
  const item=auctionItems[auctionIndex];
  auctionHistory.push({item:item[1],icon:item[0],winner:null,price:0});
  document.getElementById("auctionMessage").textContent=tr("unsold");
  auctionIndex++;
  scheduleNextAuction();
}

function scheduleNextAuction(){
  if(gamePlayers.length)nextStartingPlayerIndex=(nextStartingPlayerIndex+1)%gamePlayers.length;
  if(auctionTransitionTimeout)clearTimeout(auctionTransitionTimeout);

  auctionTransitionTimeout=setTimeout(()=>{
    auctionTransitionTimeout=null;
    if(gameFinished)return;
    if(timerEnabled&&Date.now()>=gameEndTime)endGame();
    else if(auctionIndex>=auctionItems.length)endGame();
    else beginAuction();
  },1800);
}

/* MINUTEUR */
function updateGameTimer(){
  if(gameFinished||!timerEnabled)return;

  const remaining=Math.max(0,gameEndTime-Date.now());
  const totalSeconds=Math.ceil(remaining/1000);
  const minutes=Math.floor(totalSeconds/60);
  const seconds=totalSeconds%60;

  document.getElementById("gameTimer").textContent=String(minutes).padStart(2,"0")+":"+String(seconds).padStart(2,"0");
  if(remaining<=0)endGame();
}

/* FIN DE PARTIE */
function confirmExitGame(){
  if(confirm(tr("exitConfirm"))){
    clearGameTimers();
    gameFinished=true;
    showScreen("home");
  }
}

function endGame(){
  if(gameFinished)return;

  gameFinished=true;
  clearGameTimers();

  document.getElementById("auctionPanel").style.display="none";
  document.querySelector(".players-box").style.display="none";

  const sorted=[...gamePlayers].sort((a,b)=>b.items.length-a.items.length||b.budget-a.budget);
  const topCount=sorted.length?sorted[0].items.length:0;
  const winners=sorted.filter(p=>p.items.length===topCount&&topCount>0);

  try{window.dlRank&&dlRank('auction',gamePlayers.filter(p=>!p.bot&&!p.isBot).map(p=>p.name),winners.map(p=>p.name))}catch(e){}
  const record={
    id:Date.now(),
    date:new Date().toLocaleDateString({de:"de-DE",es:"es-ES",en:"en-GB",lb:"lb-LU",fr:"fr-FR"}[currentLanguage]),
    universe:selectedTheme,
    players:gamePlayers.map(p=>({name:p.name,budget:p.budget,startingBudget:p.startingBudget,spent:p.spent,items:p.items.length,wonItems:p.items.map(i=>({...i}))})),
    winners:winners.map(p=>p.name),
    totalItems:gamePlayers.reduce((s,p)=>s+p.items.length,0)
  };

  if(!gameSaved){
    const history=getHistory();
    history.push(record);
    saveHistory(history);
    gameSaved=true;
  }

  renderResults(sorted);
  showScreen("results");
}

function renderResults(sortedPlayers){
  const results=document.getElementById("resultsContent");
  const historyBox=document.getElementById("resultsHistory");

  results.innerHTML="";
  historyBox.innerHTML="";

  sortedPlayers.forEach((player,index)=>{
    const card=document.createElement("div");
    card.className="result-item";

    const title=document.createElement("strong");
    title.textContent=(index===0?"🏆 ":(index+1)+". ")+player.name;

    const items=document.createElement("div");
    items.textContent=player.items.length+" "+tr("objects")+" "+tr("won");

    const budget=document.createElement("div");
    budget.textContent=tr("remaining")+" "+player.budget.toLocaleString()+" €";

    const spent=document.createElement("div");
    spent.textContent=tr("spent")+" "+player.spent.toLocaleString()+" €";

    card.append(title,items,budget,spent);
    results.appendChild(card);
  });

  if(!auctionHistory.length){
    historyBox.innerHTML='<p class="empty-state">'+tr("noItems")+'</p>';
  }else{
    auctionHistory.forEach(entry=>{
      const line=document.createElement("div");
      line.className="result-item";
      line.textContent=entry.icon+" "+tObject(entry.item)+" — "+(entry.winner?entry.winner+" : "+entry.price+" €":tr("notWon"));
      historyBox.appendChild(line);
    });
  }
}

function replayGame(){
  if(!lastGameSettings){showScreen("home");return}

  selectedPlayers=lastGameSettings.selectedPlayers;
  limitMode=lastGameSettings.limitMode;
  timerEnabled=lastGameSettings.timerEnabled;

  document.getElementById("playerCount").textContent=selectedPlayers;
  document.getElementById("budget").value=lastGameSettings.budget;
  document.getElementById("itemLimit").value=lastGameSettings.limit;
  document.getElementById("gameDuration").value=lastGameSettings.duration;
  document.getElementById("itemCount").value=lastGameSettings.itemCount;

  setLimitMode(limitMode);
  setTimerMode(timerEnabled);
  renderPlayers();
  showScreen("setup");
  /* « Rejouer » relance tout de suite, avec les mêmes réglages */
  startGame();
}

/* IDEES ANONYMES */
function getIdeas(){try{const a=JSON.parse(storageGet("duelit-community-ideas","[]"));return Array.isArray(a)?a:[]}catch(e){return[]}}
function saveIdeas(ideas){storageSet("duelit-community-ideas",JSON.stringify(ideas))}
function publishIdea(){
  const input=document.getElementById("ideaInput");
  const text=(input?.value||"").trim();
  if(!text){alert(tr("ideaRequired"));return;}
  const ideas=getIdeas();
  ideas.push({id:"idea-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),text, votes:0, liked:false, createdAt:Date.now()});
  saveIdeas(ideas);input.value="";renderIdeas();
}
function toggleIdeaLike(id){
  const ideas=getIdeas();const idea=ideas.find(x=>x.id===id);if(!idea)return;
  idea.liked=!idea.liked;idea.votes=Math.max(0,(Number(idea.votes)||0)+(idea.liked?1:-1));
  saveIdeas(ideas);renderIdeas();
}
function renderIdeas(){
  const container=document.getElementById("ideasList");if(!container)return;
  const sort=document.getElementById("ideaSort")?.value||"votes";
  const ideas=getIdeas().slice().sort((a,b)=>sort==="recent"?(b.createdAt||0)-(a.createdAt||0):(b.votes||0)-(a.votes||0)||(b.createdAt||0)-(a.createdAt||0));
  container.innerHTML="";
  if(!ideas.length){container.innerHTML='<p class="empty-state">'+tr("ideasEmpty")+'</p>';return;}
  ideas.forEach(idea=>{
    const card=document.createElement("div");card.className="idea-row";
    const body=document.createElement("p");body.className="idea-text";body.textContent=idea.text;
    const vote=document.createElement("button");vote.type="button";vote.className="idea-vote"+(idea.liked?" liked":"");vote.setAttribute("aria-pressed",idea.liked?"true":"false");vote.textContent=(idea.liked?"❤️ ":"♡ ")+"+"+(idea.votes||0);
    vote.addEventListener("click",()=>toggleIdeaLike(idea.id));
    card.append(body,vote);container.appendChild(card);
  });
}

/* PROFIL */
let duelProfileAuthenticated=false;
function initializeDuelitSupabaseSafely(){initializeDuelSupabase().then(()=>onlineRefreshAuth()).catch(e=>{console.warn('DUELIT auth init:',e);updateSettingsAccount()})}
/* une seule carte de connexion : elle se place dans le profil ou dans « Jouer avec des amis » */
function placeAuth(id){
 const gate=document.getElementById('profileGuestGate'),room=document.getElementById('onlineRoomActions');if(!gate||!room)return;
 for(const k of ['onlineAuthCard','authNewPassword','onlineProfileSetup']){const e=document.getElementById(k);if(!e)continue;if(id==='profile'){if(e.parentElement!==gate)gate.append(e)}else if(e.parentElement===gate)room.before(e)}
}
function openProfileLogin(){navigateTo('profile')}
async function refreshProfileGate(){
 const gate=document.getElementById("profileGuestGate"),member=document.getElementById("profileMemberContent");
 if(!gate||!member)return;
 try{
   if(duelSupabase){const {data:{session}}=await duelSupabase.auth.getSession();duelProfileAuthenticated=!!session;}
 }catch(e){duelProfileAuthenticated=false}
 gate.style.display=duelProfileAuthenticated?"none":"block";
 member.style.display=duelProfileAuthenticated?"block":"none";
 if(duelProfileAuthenticated){renderProfile();if(onlineProfile?.display_name){const pn=document.querySelector('#profile .profile-name');if(pn)pn.textContent=onlineProfile.display_name;}}
}
function renderProfile(){
  const history=getHistory();
  let totalItems=0,totalSpent=0,totalWins=0;

  history.forEach(game=>(game.players||[]).forEach(player=>{
    totalItems+=player.items||0;
    totalSpent+=player.spent||0;
    if((game.winners||[]).includes(player.name))totalWins++;
  }));

  document.getElementById("profileGames").textContent=history.length;
  document.getElementById("profileItems").textContent=totalItems;
  document.getElementById("profileSpent").textContent=totalSpent.toLocaleString()+" €";
  document.getElementById("profileWins").textContent=totalWins;

  const byPlayerGame={};
  history.forEach(game=>{
    (game.players||[]).forEach(player=>{
      const key=player.name+"\u0000"+(game.universe||"other");
      if(!byPlayerGame[key])byPlayerGame[key]={name:player.name,universe:game.universe||"other",played:0,wins:0,losses:0,items:0};
      const st=byPlayerGame[key];st.played++;st.items+=player.items||0;
      if((game.winners||[]).includes(player.name))st.wins++;else st.losses++;
    });
  });
  const statsBox=document.getElementById("profileGameStats");
  if(statsBox){statsBox.innerHTML="";const rows=Object.values(byPlayerGame).sort((a,b)=>a.name.localeCompare(b.name)||a.universe.localeCompare(b.universe));
    if(!rows.length)statsBox.innerHTML='<p class="empty-state">'+tr("profileEmpty")+'</p>';
    rows.forEach(st=>{const row=document.createElement("div");row.className="history-row";
      const left=document.createElement("div");const title=document.createElement("strong");title.textContent=st.name+" · "+tUniverse(st.universe);const details=document.createElement("small");details.textContent=st.played+" "+tr("games")+" · "+st.wins+" "+tr("victoriesLabel")+" · "+st.losses+" "+tr("defeats");left.append(title,details);
      const right=document.createElement("strong");right.textContent=st.items+" "+tr("objects");row.append(left,right);statsBox.appendChild(row);
    });
  }

  const container=document.getElementById("profileHistory");
  container.innerHTML="";

  if(!history.length){
    container.innerHTML='<p class="empty-state">'+tr("profileEmpty")+'</p>';
    return;
  }

  history.slice().reverse().slice(0,10).forEach(game=>{
    const row=document.createElement("div");
    row.className="history-row";

    const left=document.createElement("div");
    const title=document.createElement("strong");
    const date=document.createElement("small");

    title.textContent=tUniverse(game.universe);
    date.textContent=game.date;
    left.append(title,date);

    const right=document.createElement("strong");
    right.textContent="🏆 "+((game.winners||[]).join(", ")||"—");

    row.append(left,right);
    container.appendChild(row);
  });
}

/* ICONE DE L’APPLICATION DANS DUELIT */
let selectedAppIcon=storageGet("duelit-app-icon","duelit");
/* nouveau logo : il devient celui de tout le monde, une seule fois */
if(!storageGet("duelit-logo-2","")){selectedAppIcon="duelit";storageSet("duelit-app-icon","duelit");storageSet("duelit-logo-2","1")}
if(!["duelit","original","texte"].includes(selectedAppIcon))selectedAppIcon="duelit";
function selectAppIcon(name){
  const message=document.getElementById("iconChoiceMessage");
  if(name==="pink"){if(message){const words=ICON_SETTINGS_I18N[currentLanguage]||ICON_SETTINGS_I18N.fr;message.textContent=words.soon;}return;}
  if(!["duelit","original","texte"].includes(name))return;
  selectedAppIcon=name;storageSet("duelit-app-icon",name);renderAppIconChoice();
}
function renderAppIconChoice(){
  ["duelit","original","texte","pink"].forEach(name=>{const el=document.getElementById("iconChoice"+name[0].toUpperCase()+name.slice(1));if(el)el.classList.toggle("selected",name===selectedAppIcon);});
  updateIconSettingsLanguage();
}

/* PARAMETRES */
function clearHistory(){
  if(!confirm(tr("clearConfirm")))return;
  storageSet("duelit-history","[]");
  renderIdeas();
  renderProfile();
  alert(tr("historyCleared"));
}

/* INITIALISATION */
function preventAccidentalZoom(){
  // Bloque les gestes de zoom propres à Safari/iOS, sans bloquer le défilement vertical.
  ["gesturestart","gesturechange","gestureend"].forEach(eventName=>{
    document.addEventListener(eventName,event=>{
      event.preventDefault();
    },{passive:false});
  });

  // Empêche le double-tap de zoomer, tout en laissant les boutons fonctionner.
  let lastTouchEnd=0;
  document.addEventListener("touchend",event=>{
    const now=Date.now();
    if(now-lastTouchEnd<=300)event.preventDefault();
    lastTouchEnd=now;
  },{passive:false});
}

function initializeApp(){
  preventAccidentalZoom();
  initializeTheme();
  renderAppIconChoice();
  initializeSplashScreen();
  updateItemOptions();
  restoreSetupPreferences();
  renderPlayers();
  setLimitMode(limitMode);
  setTimerMode(timerEnabled);
  ["budget","itemLimit","gameDuration","itemCount"].forEach(id=>{const el=document.getElementById(id);if(el){el.addEventListener("change",saveSetupPreferences);el.addEventListener("input",saveSetupPreferences)}});
  showScreen("home");
  initializeLanguage();
}


// Additional translations for the new game announcements.
LANG.fr.pizzaTitle='Pizza délicieuse';
LANG.fr.crepeTitle='Crêpe gourmande';
LANG.fr.pizzaAvailable='✦ NOUVEAU JEU · DISPONIBLE';
LANG.fr.comingSoon='✦ BIENTÔT DISPONIBLE';
LANG.fr.newsTitle='Nouveautés DUELIT';
LANG.fr.newsLabel='✦ ACTUALITÉS';
LANG.fr.pizzaNewsText='Le nouveau jeu est arrivé ! Remporte tes ingrédients aux enchères et compose ta pizza parfaite.';
LANG.fr.crepeNewsText='Le jeu des crêpes est arrivé ! Remporte tes garnitures aux enchères et compose ta crêpe gourmande.';
LANG.fr.playNow='JOUER MAINTENANT →';
LANG.fr.availableStatus='Disponible';
LANG.fr.newsSwipe='← Glisse horizontalement pour découvrir les autres nouveautés →';


// Additional translations for the new game announcements.
LANG.en.pizzaTitle='Delicious Pizza';
LANG.en.crepeTitle='Gourmet Crêpes';
LANG.en.pizzaAvailable='✦ NEW GAME · AVAILABLE';
LANG.en.comingSoon='✦ COMING SOON';
LANG.en.newsTitle='DUELIT News';
LANG.en.newsLabel='✦ NEWS';
LANG.en.pizzaNewsText='The new game is here! Win ingredients in auctions and build your perfect pizza.';
LANG.en.crepeNewsText='The crêpe game is here! Win toppings at auction and build your perfect crêpe.';
LANG.en.playNow='PLAY NOW →';
LANG.en.availableStatus='Available';
LANG.en.newsSwipe='← Swipe horizontally to discover more news →';


// Additional translations for the new game announcements.
LANG.de.pizzaTitle='Leckere Pizza';
LANG.de.crepeTitle='Köstliche Crêpes';
LANG.de.pizzaAvailable='✦ NEUES SPIEL · VERFÜGBAR';
LANG.de.comingSoon='✦ DEMNÄCHST VERFÜGBAR';
LANG.de.newsTitle='DUELIT-Neuigkeiten';
LANG.de.newsLabel='✦ AKTUELLES';
LANG.de.pizzaNewsText='Das neue Spiel ist da! Er ersteigere Zutaten und stelle deine perfekte Pizza zusammen.';
LANG.de.crepeNewsText='Das Crêpe-Spiel ist da! Ersteigere Zutaten und stelle deine perfekte Crêpe zusammen.';
LANG.de.playNow='JETZT SPIELEN →';
LANG.de.availableStatus='Verfügbar';
LANG.de.newsSwipe='← Wische horizontal, um weitere Neuigkeiten zu entdecken →';


// Additional translations for the new game announcements.
LANG.es.pizzaTitle='Pizza deliciosa';
LANG.es.crepeTitle='Crepes deliciosos';
LANG.es.pizzaAvailable='✦ NUEVO JUEGO · DISPONIBLE';
LANG.es.comingSoon='✦ PRÓXIMAMENTE';
LANG.es.newsTitle='Novedades de DUELIT';
LANG.es.newsLabel='✦ NOTICIAS';
LANG.es.pizzaNewsText='¡Ya está aquí el nuevo juego! Consigue ingredientes en las subastas y crea tu pizza perfecta.';
LANG.es.crepeNewsText='¡Ya está aquí el juego de las crepes! Consigue ingredientes en las subastas y crea tu crepe perfecta.';
LANG.es.playNow='JUGAR AHORA →';
LANG.es.availableStatus='Disponible';
LANG.es.newsSwipe='← Desliza horizontalmente para descubrir más novedades →';


// Additional translations for the new game announcements.
LANG.lb.pizzaTitle='Lecker Pizza';
LANG.lb.crepeTitle='Lecker Crêpen';
LANG.lb.pizzaAvailable='✦ NEIT SPILL · VERFÜGBAR';
LANG.lb.comingSoon='✦ KËNNT GESCHWËNN';
LANG.lb.newsTitle='Neiegkeeten op DUELIT';
LANG.lb.newsLabel='✦ NEIEGKEETEN';
LANG.lb.pizzaNewsText='Dat neit Spill ass do! Gewann Zutaten bei den Auktiounen a stell deng perfekt Pizza zesummen.';
LANG.lb.crepeNewsText='D’Crêpe-Spill ass do! Gewann Zutaten bei den Auktiounen a stell deng perfekt Crêpe zesummen.';
LANG.lb.playNow='ELO SPILLEN →';
LANG.lb.availableStatus='Verfügbar';
LANG.lb.newsSwipe='← Wischt no riets oder lénks, fir méi Neiegkeeten ze entdecken →';

OBJECT_TRANSLATIONS.en=Object.assign(OBJECT_TRANSLATIONS.en, {"Pâte à pizza classique": "Classic pizza dough", "Pâte à pizza fine": "Thin pizza crust", "Pâte à pizza épaisse": "Thick pizza crust", "Sauce tomate": "Tomato sauce", "Crème fraîche": "Crème fraîche", "Mozzarella di bufala": "Buffalo mozzarella", "Emmental râpé": "Grated Emmental", "Parmesan": "Parmesan", "Chèvre": "Goat cheese", "Gorgonzola": "Gorgonzola", "Jambon": "Ham", "Pepperoni": "Pepperoni", "Chorizo": "Chorizo", "Lardons": "Bacon bits", "Poulet grillé": "Grilled chicken", "Viande hachée": "Ground beef", "Thon": "Tuna", "Olives noires": "Black olives", "Olives vertes": "Green olives", "Champignons": "Mushrooms", "Oignons rouges": "Red onions", "Poivrons": "Bell peppers", "Tomates cerises": "Cherry tomatoes", "Ananas": "Pineapple", "Roquette": "Arugula", "Basilic frais": "Fresh basil", "Maïs": "Sweetcorn", "Œuf": "Egg", "Ail": "Garlic", "Huile pimentée": "Chili oil"});

OBJECT_TRANSLATIONS.de=Object.assign(OBJECT_TRANSLATIONS.de, {"Pâte à pizza classique": "Klassischer Pizzateig", "Pâte à pizza fine": "Dünner Pizzateig", "Pâte à pizza épaisse": "Dicker Pizzateig", "Sauce tomate": "Tomatensauce", "Crème fraîche": "Crème fraîche", "Mozzarella": "Mozzarella", "Mozzarella di bufala": "Büffelmozzarella", "Emmental râpé": "Geriebener Emmentaler", "Parmesan": "Parmesan", "Chèvre": "Ziegenkäse", "Gorgonzola": "Gorgonzola", "Jambon": "Schinken", "Pepperoni": "Peperoni-Salami", "Chorizo": "Chorizo", "Lardons": "Speckwürfel", "Poulet grillé": "Gegrilltes Hähnchen", "Viande hachée": "Hackfleisch", "Thon": "Thunfisch", "Olives noires": "Schwarze Oliven", "Olives vertes": "Grüne Oliven", "Champignons": "Champignons", "Oignons rouges": "Rote Zwiebeln", "Poivrons": "Paprika", "Tomates cerises": "Kirschtomaten", "Jalapeños": "Jalapeños", "Ananas": "Ananas", "Cornichons": "Gewürzgurken", "Roquette": "Rucola", "Basilic frais": "Frisches Basilikum", "Maïs": "Mais", "Œuf": "Ei", "Ail": "Knoblauch", "Huile pimentée": "Chiliöl"});

OBJECT_TRANSLATIONS.es=Object.assign(OBJECT_TRANSLATIONS.es, {"Pâte à pizza classique": "Masa de pizza clásica", "Pâte à pizza fine": "Masa fina de pizza", "Pâte à pizza épaisse": "Masa gruesa de pizza", "Sauce tomate": "Salsa de tomate", "Crème fraîche": "Crema fresca", "Mozzarella": "Mozzarella", "Mozzarella di bufala": "Mozzarella de búfala", "Emmental râpé": "Emmental rallado", "Parmesan": "Parmesano", "Chèvre": "Queso de cabra", "Gorgonzola": "Gorgonzola", "Jambon": "Jamón", "Pepperoni": "Pepperoni", "Chorizo": "Chorizo", "Lardons": "Taquitos de beicon", "Poulet grillé": "Pollo a la parrilla", "Viande hachée": "Carne picada", "Thon": "Atún", "Olives noires": "Aceitunas negras", "Olives vertes": "Aceitunas verdes", "Champignons": "Champiñones", "Oignons rouges": "Cebolla morada", "Poivrons": "Pimientos", "Tomates cerises": "Tomates cherry", "Jalapeños": "Jalapeños", "Ananas": "Piña", "Cornichons": "Pepinillos", "Roquette": "Rúcula", "Basilic frais": "Albahaca fresca", "Maïs": "Maíz", "Œuf": "Huevo", "Ail": "Ajo", "Huile pimentée": "Aceite picante"});

OBJECT_TRANSLATIONS.lb=Object.assign(OBJECT_TRANSLATIONS.lb, {"Pâte à pizza classique": "Klassesche Pizzadeeg", "Pâte à pizza fine": "Dënne Pizzadeeg", "Pâte à pizza épaisse": "Décke Pizzadeeg", "Sauce tomate": "Tomatenzooss", "Crème fraîche": "Crème fraîche", "Mozzarella": "Mozzarella", "Mozzarella di bufala": "Büffelmozzarella", "Emmental râpé": "Geriwwenen Emmentaler", "Parmesan": "Parmesan", "Chèvre": "Geessekéis", "Gorgonzola": "Gorgonzola", "Jambon": "Ham", "Pepperoni": "Pepperoni", "Chorizo": "Chorizo", "Lardons": "Speckstécker", "Poulet grillé": "Gegrillte Poulet", "Viande hachée": "Gehacktes Fleesch", "Thon": "Thon", "Olives noires": "Schwaarz Oliven", "Olives vertes": "Gréng Oliven", "Champignons": "Champignonen", "Oignons rouges": "Rout Ënnen", "Poivrons": "Paprika", "Tomates cerises": "Kiischtentomaten", "Jalapeños": "Jalapeños", "Ananas": "Ananas", "Cornichons": "Cornichonen", "Roquette": "Rucola", "Basilic frais": "Frësche Basilikum", "Maïs": "Mais", "Œuf": "Ee", "Ail": "Knuewelek", "Huile pimentée": "Chiliueleg"});
OBJECT_TRANSLATIONS.en=Object.assign(OBJECT_TRANSLATIONS.en||{},{"Crêpe au froment": "Wheat crêpe", "Crêpe au sarrasin": "Buckwheat crêpe", "Pâte à tartiner au chocolat": "Chocolate spread", "Chocolat noir fondu": "Melted dark chocolate", "Chocolat blanc fondu": "Melted white chocolate", "Caramel au beurre salé": "Salted butter caramel", "Chantilly": "Whipped cream", "Fraises fraîches": "Fresh strawberries", "Rondelles de banane": "Banana slices", "Myrtilles": "Blueberries", "Framboises": "Raspberries", "Pommes caramélisées": "Caramelised apples", "Boule de glace vanille": "Scoop of vanilla ice cream", "Boule de glace chocolat": "Scoop of chocolate ice cream", "Miel": "Honey", "Sirop d’érable": "Maple syrup", "Sucre": "Sugar", "Jus de citron": "Lemon juice", "Beurre fondu": "Melted butter", "Confiture de fraises": "Strawberry jam", "Crème de marrons": "Chestnut spread", "Beurre de cacahuète": "Peanut butter", "Noisettes concassées": "Crushed hazelnuts", "Amandes effilées": "Flaked almonds", "Noix de coco râpée": "Shredded coconut", "Éclats de biscuits": "Biscuit crumbs", "Guimauves": "Marshmallows", "Vermicelles colorés": "Rainbow sprinkles", "Cannelle": "Cinnamon", "Lait concentré sucré": "Sweetened condensed milk", "Yaourt nature": "Plain yoghurt", "Feuilles de menthe": "Mint leaves", "Marmelade d’orange amère": "Bitter orange marmalade", "Gingembre confit": "Candied ginger", "Piment doux": "Mild chilli", "Pincée de sel": "Pinch of salt"});
OBJECT_TRANSLATIONS.de=Object.assign(OBJECT_TRANSLATIONS.de||{},{"Crêpe au froment": "Weizencrêpe", "Crêpe au sarrasin": "Buchweizencrêpe", "Pâte à tartiner au chocolat": "Schokoaufstrich", "Chocolat noir fondu": "Geschmolzene Zartbitterschokolade", "Chocolat blanc fondu": "Geschmolzene weiße Schokolade", "Caramel au beurre salé": "Salzkaramell", "Chantilly": "Schlagsahne", "Fraises fraîches": "Frische Erdbeeren", "Rondelles de banane": "Bananenscheiben", "Myrtilles": "Heidelbeeren", "Framboises": "Himbeeren", "Pommes caramélisées": "Karamellisierte Äpfel", "Boule de glace vanille": "Kugel Vanilleeis", "Boule de glace chocolat": "Kugel Schokoladeneis", "Miel": "Honig", "Sirop d’érable": "Ahornsirup", "Sucre": "Zucker", "Jus de citron": "Zitronensaft", "Beurre fondu": "Geschmolzene Butter", "Confiture de fraises": "Erdbeermarmelade", "Crème de marrons": "Maronencreme", "Beurre de cacahuète": "Erdnussbutter", "Noisettes concassées": "Gehackte Haselnüsse", "Amandes effilées": "Mandelblättchen", "Noix de coco râpée": "Kokosraspeln", "Éclats de biscuits": "Keksstückchen", "Guimauves": "Marshmallows", "Vermicelles colorés": "Bunte Streusel", "Cannelle": "Zimt", "Lait concentré sucré": "Gezuckerte Kondensmilch", "Yaourt nature": "Naturjoghurt", "Feuilles de menthe": "Minzblätter", "Marmelade d’orange amère": "Bitterorangenmarmelade", "Gingembre confit": "Kandierter Ingwer", "Piment doux": "Milder Chili", "Pincée de sel": "Prise Salz"});
OBJECT_TRANSLATIONS.es=Object.assign(OBJECT_TRANSLATIONS.es||{},{"Crêpe au froment": "Crepe de trigo", "Crêpe au sarrasin": "Crepe de trigo sarraceno", "Pâte à tartiner au chocolat": "Crema de chocolate", "Chocolat noir fondu": "Chocolate negro fundido", "Chocolat blanc fondu": "Chocolate blanco fundido", "Caramel au beurre salé": "Caramelo con mantequilla salada", "Chantilly": "Nata montada", "Fraises fraîches": "Fresas frescas", "Rondelles de banane": "Rodajas de plátano", "Myrtilles": "Arándanos", "Framboises": "Frambuesas", "Pommes caramélisées": "Manzanas caramelizadas", "Boule de glace vanille": "Bola de helado de vainilla", "Boule de glace chocolat": "Bola de helado de chocolate", "Miel": "Miel", "Sirop d’érable": "Sirope de arce", "Sucre": "Azúcar", "Jus de citron": "Zumo de limón", "Beurre fondu": "Mantequilla derretida", "Confiture de fraises": "Mermelada de fresa", "Crème de marrons": "Crema de castañas", "Beurre de cacahuète": "Mantequilla de cacahuete", "Noisettes concassées": "Avellanas troceadas", "Amandes effilées": "Almendras laminadas", "Noix de coco râpée": "Coco rallado", "Éclats de biscuits": "Trocitos de galleta", "Guimauves": "Malvaviscos", "Vermicelles colorés": "Fideos de colores", "Cannelle": "Canela", "Lait concentré sucré": "Leche condensada", "Yaourt nature": "Yogur natural", "Feuilles de menthe": "Hojas de menta", "Marmelade d’orange amère": "Mermelada de naranja amarga", "Gingembre confit": "Jengibre confitado", "Piment doux": "Guindilla suave", "Pincée de sel": "Pizca de sal"});
OBJECT_TRANSLATIONS.lb=Object.assign(OBJECT_TRANSLATIONS.lb||{},{"Crêpe au froment": "Weess-Crêpe", "Crêpe au sarrasin": "Buchweess-Crêpe", "Pâte à tartiner au chocolat": "Schockelasopstrach", "Chocolat noir fondu": "Geschmolte schwaarze Schockela", "Chocolat blanc fondu": "Geschmolte wäisse Schockela", "Caramel au beurre salé": "Gesalzene Karamell", "Chantilly": "Schlagsan", "Fraises fraîches": "Frësch Äerdbieren", "Rondelles de banane": "Bananescheiwen", "Myrtilles": "Molbieren", "Framboises": "Hambieren", "Pommes caramélisées": "Karamelliséiert Äppel", "Boule de glace vanille": "Kugel Vanillsglace", "Boule de glace chocolat": "Kugel Schockelasglace", "Miel": "Hunneg", "Sirop d’érable": "Ahornsirop", "Sucre": "Zocker", "Jus de citron": "Zitrounejus", "Beurre fondu": "Geschmolte Botter", "Confiture de fraises": "Äerdbiergebeess", "Crème de marrons": "Käschtecrème", "Beurre de cacahuète": "Erdnossbotter", "Noisettes concassées": "Gehackt Hieselnëss", "Amandes effilées": "Mandelblieder", "Noix de coco râpée": "Geraspelt Kokosnoss", "Éclats de biscuits": "Kichelcherstécker", "Guimauves": "Marshmallows", "Vermicelles colorés": "Faarweg Sträisel", "Cannelle": "Kaneel", "Lait concentré sucré": "Gezockert Kondensmëllech", "Yaourt nature": "Natur-Joghurt", "Feuilles de menthe": "Mënzeblieder", "Marmelade d’orange amère": "Batter Orangëgebeess", "Gingembre confit": "Kandéierten Ingwer", "Piment doux": "Mëlle Chili", "Pincée de sel": "Präis Salz"});


// Modes de jeu : local, contre bots IA et multijoueur en ligne.
Object.assign(LANG.fr,{choosePlayMode:'Comment voulez-vous jouer ?',localModeTitle:'Sur le même téléphone',localModeDesc:'Jouez à tour de rôle sur un seul appareil, en local.',localModeReady:'DISPONIBLE',friendsModeTitle:'Avec des amis',friendsModeDesc:'Créez un salon ou rejoignez vos amis avec un code d’invitation.',friendsModeSoon:'EN CONFIGURATION',friendsModeNote:'Le mode en ligne nécessitera un système de salons et de codes d’invitation. Il n’est pas encore activé.'});
Object.assign(LANG.en,{choosePlayMode:'How would you like to play?',localModeTitle:'On the same phone',localModeDesc:'Take turns playing locally on one device.',localModeReady:'AVAILABLE',friendsModeTitle:'With friends',friendsModeDesc:'Create a room or join friends using an invitation code.',friendsModeSoon:'COMING SOON',friendsModeNote:'Online play will require rooms and invitation codes. It is not enabled yet.'});
Object.assign(LANG.de,{choosePlayMode:'Wie möchtet ihr spielen?',localModeTitle:'Auf demselben Smartphone',localModeDesc:'Spielt abwechselnd lokal auf einem Gerät.',localModeReady:'VERFÜGBAR',friendsModeTitle:'Mit Freunden',friendsModeDesc:'Erstellt einen Raum oder tretet Freunden mit einem Einladungscode bei.',friendsModeSoon:'DEMNÄCHST',friendsModeNote:'Für den Online-Modus werden Räume und Einladungscodes benötigt. Er ist noch nicht aktiviert.'});
Object.assign(LANG.es,{choosePlayMode:'¿Cómo queréis jugar?',localModeTitle:'En el mismo teléfono',localModeDesc:'Jugad por turnos en un solo dispositivo.',localModeReady:'DISPONIBLE',friendsModeTitle:'Con amigos',friendsModeDesc:'Crea una sala o únete a tus amigos con un código de invitación.',friendsModeSoon:'PRÓXIMAMENTE',friendsModeNote:'El modo en línea necesitará salas y códigos de invitación. Todavía no está activado.'});
Object.assign(LANG.lb,{choosePlayMode:'Wéi wëllt dir spillen?',localModeTitle:'Um selwechten Telefon',localModeDesc:'Spillt ofwiesselnd lokal op engem Apparat.',localModeReady:'VERFÜGBAR',friendsModeTitle:'Mat Frënn',friendsModeDesc:'Erstellt e Raum oder maacht mat Äre Frënn mat engem Invitatiounscode mat.',friendsModeSoon:'KËNNT GESCHWËNN',friendsModeNote:'Fir den Online-Modus brauche mir Raim an Invitatiounscoden. E ass nach net aktivéiert.'});


/* =====================================
   DUELIT ONLINE — AUTH, SALONS, ENCHÈRES
   Supabase Auth + RPC + Realtime
===================================== */
const DUELIT_SUPABASE_URL="https://viwtkhtpyfqraanqvmyu.supabase.co";
const DUELIT_SUPABASE_ANON_KEY="sb_publishable_xTsVgQUFw45O5QaDaLA8zg_CvW5Z6ur";
let duelSupabase=null,onlineRoom=null,onlinePlayer=null,onlineChannel=null,onlineRefreshBusy=false,onlineRefreshAgain=false,onlineTimerHandle=null,onlinePlayed='';
let duelSupabaseLoadPromise=null,onlineAuthRefreshPromise=null;
function initializeDuelSupabase(){
  if(duelSupabase)return Promise.resolve(duelSupabase);
  if(window.supabase?.createClient){
    try{
      duelSupabase=window.supabase.createClient(DUELIT_SUPABASE_URL,DUELIT_SUPABASE_ANON_KEY,{auth:DUELIT_AUTH_OPTIONS});
      duelSupabase.auth.onAuthStateChange((_event,session)=>{if(_event==='PASSWORD_RECOVERY'){authRecovery=true;if(!document.querySelector('#online.active,#profile.active'))navigateTo('profile')}window.setTimeout(()=>onlineRefreshAuth(session),0)});
      onlineRefreshAuth().catch(e=>console.warn("DUELIT auth refresh:",e));
      return Promise.resolve(duelSupabase);
    }catch(e){console.error("DUELIT Supabase init:",e)}
  }
  if(duelSupabaseLoadPromise)return duelSupabaseLoadPromise;
  duelSupabaseLoadPromise=new Promise((resolve,reject)=>{
    const urls=[
      "bibliotheques/supabase.js",
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
      "https://unpkg.com/@supabase/supabase-js@2"
    ];
    let index=0;
    const tryNext=()=>{
      if(window.supabase?.createClient){
        try{
          duelSupabase=window.supabase.createClient(DUELIT_SUPABASE_URL,DUELIT_SUPABASE_ANON_KEY,{auth:DUELIT_AUTH_OPTIONS});
          duelSupabase.auth.onAuthStateChange((_event,session)=>{if(_event==='PASSWORD_RECOVERY'){authRecovery=true;if(!document.querySelector('#online.active,#profile.active'))navigateTo('profile')}window.setTimeout(()=>onlineRefreshAuth(session),0)});
          onlineRefreshAuth().catch(e=>console.warn("DUELIT auth refresh:",e));
          resolve(duelSupabase);
        }catch(e){reject(e)}
        return;
      }
      if(index>=urls.length){duelSupabaseLoadPromise=null;reject(new Error("La bibliothèque Supabase n’a pas pu être téléchargée."));return}
      const script=document.createElement("script");
      script.src=urls[index++];
      script.async=true;
      script.onload=()=>{
        if(window.supabase?.createClient)tryNext();
        else {script.remove();tryNext()}
      };
      script.onerror=()=>{script.remove();tryNext()};
      document.head.appendChild(script);
    };
    tryNext();
  });
  return duelSupabaseLoadPromise;
}

let onlineProfile=null,usernameCheckTimer=null,usernameAvailable=false;
let authTab='login';
function setAuthMode(mode){
  const signup=mode==='signup';authTab=signup?'signup':'login';
  document.getElementById('authConfirmWrap').style.display=signup?'block':'none';
  document.getElementById('authSubmitButton').textContent=signup?'CRÉER MON COMPTE':'SE CONNECTER';
  document.getElementById('authSubmitButton').onclick=signup?onlineSignUp:onlineSignIn;
  const loginTab=document.getElementById('authLoginTab');
  const signupTab=document.getElementById('authSignupTab');
  loginTab.classList.toggle('is-active',!signup);
  signupTab.classList.toggle('is-active',signup);
  loginTab.setAttribute('aria-pressed',String(!signup));
  signupTab.setAttribute('aria-pressed',String(signup));
  document.getElementById('authForgotButton').hidden=signup;
  document.getElementById('onlineEmailLabel').textContent=signup?'Adresse e-mail':'E-mail ou pseudo';
  document.getElementById('onlineEmail').placeholder=signup?'ton@email.com':'E-mail ou @pseudo';
  document.getElementById('onlinePassword').placeholder=signup?'8 caractères minimum':'Ton mot de passe';
  document.getElementById('onlinePassword').autocomplete=signup?'new-password':'current-password';
  /* les boutons du haut disent la même chose que l'onglet choisi */
  const b=document.querySelectorAll('#authSocialMethods button'),L=signup?['S’inscrire avec Google','S’inscrire avec Apple','S’inscrire avec un e-mail']:['Continuer avec Google','Continuer avec Apple','Continuer avec un e-mail'];b.forEach((x,i)=>{if(L[i])x.textContent=L[i]});
  const h=document.getElementById('authSocialHint');if(h)h.textContent=signup?'Le plus rapide : rien à écrire, touche juste un bouton.':'Première visite ? Ton compte est créé automatiquement.';
  onlineMessage('onlineAuthMessage','');
}
/* Dans l’application (Capacitor), DuelitNative ouvre la connexion dans une fenêtre sécurisée puis revient au jeu. */
const DUELIT_AUTH_OPTIONS={persistSession:true,autoRefreshToken:true,detectSessionInUrl:!window.DuelitNative,flowType:window.DuelitNative?'pkce':'implicit',storage:window.localStorage};
function authRedirectUrl(){return window.DuelitNative?window.DuelitNative.redirectUrl:window.location.origin+window.location.pathname}
async function onlineOAuth(provider){
  try{
    onlineMessage('onlineAuthMessage','');await initializeDuelSupabase();
    const native=window.DuelitNative;
    const {data,error}=await duelSupabase.auth.signInWithOAuth({provider,options:{...(provider==='google'?{queryParams:{prompt:'select_account'}}:{}),redirectTo:authRedirectUrl(),skipBrowserRedirect:true}});if(error)throw error;
    /* on remplace la page : revenir en arrière ne montre plus l’ancienne */
    if(!native){window.location.replace(data.url);return}
    if(native){const code=await native.openLogin(data.url);if(!code)return;const {error:e2}=await duelSupabase.auth.exchangeCodeForSession(code);if(e2)throw e2;await onlineRefreshAuth();}
  }catch(e){onlineMessage('onlineAuthMessage',onlineError(e));}
}
/* Connexion par e-mail : un code reçu dans la boîte mail, sans mot de passe */
let authSentKind='',authMailAddress='',authResendAt=0,authResendTimer=null,authBusy=false,authKind='email',authRecovery=false;
function authShow(what,quiet){
  const $=id=>document.getElementById(id),mail=what!=='password';
  $('authMailPanel').hidden=!mail;$('authPasswordPanel').hidden=mail;
  $('authMailForm').hidden=what!=='mail';$('authCodeForm').hidden=what!=='code';
  $('authMailButton').setAttribute('aria-expanded',String(mail));
  /* Connexion et Inscription restent toujours visibles, même pendant la connexion par e-mail */
  for(const [id,m] of [['authLoginTab','login'],['authSignupTab','signup']]){const on=!mail&&authTab===m;$(id).classList.toggle('is-active',on);$(id).setAttribute('aria-pressed',String(on))}
  if(!mail)authKind='email';
  const sep=document.querySelector('#onlineAuthCard .auth-divider');sep.style.display=mail?'flex':'';sep.style.margin=mail?'20px 0 10px':'';
  $('authForgotHint').hidden=!(what==='mail'&&authKind==='recovery');
  onlineMessage('onlineAuthMessage','');
  if(!quiet)$(what==='mail'?'authMail':what==='code'?'authCode':'onlineEmail').focus();
}
function authMailError(e){
  const c=e?.code||'';
  if(c==='otp_expired')return 'Code incorrect ou expiré. Vérifie-le ou demande un nouveau code.';
  if(/rate_limit/.test(c)||e?.status===429)return 'Trop de demandes. Attends un peu avant de réessayer.';
  if(c==='email_address_invalid'||c==='validation_failed')return 'Entre une adresse e-mail valide.';
  if(c==='same_password')return 'Choisis un mot de passe différent de l’ancien.';
  if(c==='weak_password')return 'Ce mot de passe est trop simple. Choisis-en un plus long, avec des lettres et des chiffres.';
  if(c==='email_address_not_authorized'||e?.status>=500)return 'L’e-mail n’a pas pu être envoyé. Réessaie plus tard ou utilise Google ou Apple.';
  return onlineError(e);
}
function authResendTick(){
  clearTimeout(authResendTimer);const b=document.getElementById('authResend'),left=Math.ceil((authResendAt-Date.now())/1000);
  b.disabled=left>0;b.textContent=left>0?'Renvoyer le code ('+left+' s)':'Renvoyer le code';
  if(left>0)authResendTimer=setTimeout(authResendTick,1000);
}
async function authMailRequest(button,run){
  if(authBusy)return;authBusy=true;const b=document.getElementById(button);b.disabled=true;
  try{await initializeDuelSupabase();await run()}catch(e){console.warn('DUELIT e-mail:',e);onlineMessage('onlineAuthMessage',authMailError(e))}
  finally{authBusy=false;b.disabled=false;authResendTick()}
}
async function authSendCode(again=false){
  const email=again?authMailAddress:document.getElementById('authMail').value.trim();
  if(!/^\S+@\S+\.\S+$/.test(email)){onlineMessage('onlineAuthMessage','Entre une adresse e-mail valide.');return}
  if(!again&&email===authMailAddress&&authSentKind===authKind&&Date.now()<authResendAt){authShow('code');return}
  onlineMessage('onlineAuthMessage','Envoi du code…');
  await authMailRequest(again?'authResend':'authMailSend',async()=>{
    const {error}=authKind==='recovery'?await duelSupabase.auth.resetPasswordForEmail(email,{redirectTo:authRedirectUrl()}):await duelSupabase.auth.signInWithOtp({email,options:{shouldCreateUser:true,emailRedirectTo:authRedirectUrl(),data:{lang:authLang()}}});if(error)throw error;
    authSentKind=authKind;authMailAddress=email;authResendAt=Date.now()+60000;
    document.getElementById('authCodeTo').textContent=email;document.getElementById('authCode').value='';
    authShow('code');onlineMessage('onlineAuthMessage',authKind==='recovery'?'Si un compte existe avec cette adresse, le code arrive. Regarde aussi les spams.':'Regarde ta boîte mail, et aussi les spams.');
  });
}
/* Mot de passe oublié : un code par e-mail, puis un nouveau mot de passe */
function authForgot(){
  const typed=document.getElementById('onlineEmail').value.trim();authKind='recovery';
  if(typed.includes('@')&&!typed.startsWith('@'))document.getElementById('authMail').value=typed;
  authShow('mail');
}
async function authSavePassword(){
  const $=id=>document.getElementById(id),pass=$('authNewPass').value,say=t=>onlineMessage('authNewPassMessage',t);
  if(pass.length<8)return say('Ton mot de passe doit contenir au moins 8 caractères.');
  if(pass!==$('authNewPass2').value)return say('Les deux mots de passe ne correspondent pas.');
  const b=$('authNewPassSend');b.disabled=true;say('');
  try{
    const {error}=await duelSupabase.auth.updateUser({password:pass});if(error)throw error;
    authRecovery=false;$('authNewPass').value=$('authNewPass2').value='';$('authNewPassword').hidden=true;
    await onlineRefreshAuth();await onlineRefreshAuth();window.alert('Ton mot de passe a été changé.');
  }catch(e){console.warn('DUELIT password:',e);say(authMailError(e))}
  finally{b.disabled=false}
}
function authResendCode(){return authSendCode(true)}
async function authCheckCode(){
  const token=document.getElementById('authCode').value.replace(/\D/g,'');
  if(token.length<6){onlineMessage('onlineAuthMessage','Entre le code complet reçu par e-mail.');return}
  onlineMessage('onlineAuthMessage','Vérification du code…');
  await authMailRequest('authCodeSend',async()=>{
    const recovery=authKind==='recovery';authRecovery=recovery;
    const {error}=await duelSupabase.auth.verifyOtp({email:authMailAddress,token,type:recovery?'recovery':'email'});if(error){authRecovery=false;throw error}
    authKind='email';
    authMailAddress='';authResendAt=0;document.getElementById('authMail').value='';authShow('mail');
    await onlineRefreshAuth();authShow('password',true);
  });
}
/* Suppression définitive du compte (obligatoire sur l’App Store et le Play Store) */
async function deleteDuelitAccount(){
  if(!window.confirm('Supprimer définitivement ton compte DUELIT ? Ton profil et tes parties en ligne seront effacés. Cette action est irréversible.'))return;
  const b=document.getElementById('settingsDeleteButton');b.disabled=true;
  try{
    await initializeDuelSupabase();
    const {error}=await duelSupabase.rpc('duelit_delete_account');if(error)throw error;
    if(onlineChannel){try{await duelSupabase.removeChannel(onlineChannel)}catch(e){}onlineChannel=null}
    onlineRoom=null;onlinePlayer=null;onlineProfile=null;duelProfileAuthenticated=false;
    await duelSupabase.auth.signOut({scope:'local'}).catch(()=>{});
    await onlineRefreshAuth();updateSettingsAccount();window.alert('Ton compte a été supprimé.');
  }catch(e){console.error('DUELIT delete account:',e);window.alert('Ton compte n’a pas pu être supprimé. Vérifie ta connexion internet et réessaie.')}
  finally{b.disabled=false}
}
function checkOnlineUsernameSoon(){
  clearTimeout(usernameCheckTimer);usernameAvailable=false;
  const input=document.getElementById('onlineUsername'),status=document.getElementById('onlineUsernameStatus');
  const value=(input.value||'').trim().toLowerCase();
  if(!/^[a-z0-9_]{3,20}$/.test(value)){status.textContent='3 à 20 caractères : lettres, chiffres ou _';status.style.color='';return;}
  status.textContent='Vérification de la disponibilité…';
  usernameCheckTimer=setTimeout(async()=>{try{await initializeDuelSupabase();const {data,error}=await duelSupabase.rpc('duelit_check_username',{p_username:value});if(error)throw error;usernameAvailable=!!data;status.textContent=usernameAvailable?'✓ Ce pseudo est disponible.':'Ce pseudo est déjà utilisé.';status.style.color=usernameAvailable?'#07e057':'#ff3434';}catch(e){status.textContent='Impossible de vérifier pour le moment. Réessaie.';status.style.color='#ff3434';}},350);
}
async function onlineSaveProfile(){
  try{const displayName=document.getElementById('onlineDisplayName').value.trim(),username=document.getElementById('onlineUsername').value.trim().toLowerCase();
    if(displayName.length<2||displayName.length>30)throw new Error('Ton nom affiché doit contenir entre 2 et 30 caractères.');
    if(!/^[a-z0-9_]{3,20}$/.test(username))throw new Error('Le pseudo doit contenir 3 à 20 caractères : lettres, chiffres ou _.');
    await initializeDuelSupabase();const {data:available,error:checkError}=await duelSupabase.rpc('duelit_check_username',{p_username:username});if(checkError)throw checkError;if(!available)throw new Error('Ce pseudo est déjà utilisé. Choisis-en un autre.');
    const {data,error}=await duelSupabase.rpc('duelit_save_profile',{p_display_name:displayName,p_username:username,p_avatar_url:null});if(error)throw error;onlineProfile=data;document.getElementById('onlineProfileSetup').style.display='none';await onlineRefreshAuth();onlineMessage('onlineSignedAs','Connecté : '+displayName+' (@'+username+')');
  }catch(e){onlineMessage('onlineProfileMessage',onlineError(e));}
}
function onlineMessage(id,message){const el=document.getElementById(id);if(el)el.textContent=message}
function onlineError(error){const raw=error?.message||String(error||"Erreur inconnue");const map={AUTH_REQUIRED:"Connecte-toi d’abord.",INVALID_ROOM_CODE:"Le code doit contenir exactement 6 chiffres.",ROOM_CODE_AMBIGUOUS:"Ce code est associé à plusieurs salons. Demande à l’hôte de créer un nouveau salon.",INVALID_LOGIN_CREDENTIALS:"E-mail ou mot de passe incorrect.",EMAIL_NOT_CONFIRMED:"Confirme ton adresse e-mail avant de te connecter.",ROOM_NOT_FOUND:"Aucun salon ne correspond à ce code.",ROOM_CODE_EXPIRED:"Ce code a expiré. Demande à l’hôte de créer un nouveau salon.",ROOM_ALREADY_STARTED:"Cette partie a déjà commencé.",ROOM_FULL:"Ce salon contient déjà 20 joueurs.",AT_LEAST_TWO_PLAYERS_REQUIRED:"Il faut au moins deux joueurs pour commencer.",HOST_ONLY:"Seul l’hôte peut lancer la partie.",NOT_YOUR_TURN:"Ce n’est pas ton tour.",INSUFFICIENT_BUDGET:"Ton budget est insuffisant.",PLAYER_ALREADY_PASSED:"Tu as déjà passé ton tour pour cet objet."};return map[raw]||raw}
/* la langue choisie est notée sur le compte : les e-mails (codes) arrivent dans cette langue */
const authLang=()=>['fr','lb','de','en','es'].includes(currentLanguage)?currentLanguage:'fr';
let authLangSaved='';
async function authSaveLang(user){
  const lang=authLang();if(!user||user.user_metadata?.lang===lang||authLangSaved===user.id+lang)return;
  authLangSaved=user.id+lang;
  try{const {error}=await duelSupabase.auth.updateUser({data:{lang}});if(error)throw error}catch(e){authLangSaved='';console.warn('DUELIT langue:',e)}
}
async function authLangChanged(){try{if(!duelSupabase||!duelProfileAuthenticated)return;const {data}=await duelSupabase.auth.getSession();if(data.session)authSaveLang(data.session.user)}catch(e){}}
async function onlineRefreshAuth(eventSession=null){
  if(onlineAuthRefreshPromise)return onlineAuthRefreshPromise;
  onlineAuthRefreshPromise=(async()=>{
  await initializeDuelSupabase();
  let session=eventSession;
  if(!session){const {data,error:sessionError}=await duelSupabase.auth.getSession();if(sessionError)throw sessionError;session=data.session;}

  const authCard=document.getElementById('onlineAuthCard'),actions=document.getElementById('onlineRoomActions'),setup=document.getElementById('onlineProfileSetup');
  duelProfileAuthenticated=!!session;
  document.getElementById('authNewPassword').hidden=!(session&&authRecovery);
  if(session&&authRecovery){authCard.style.display='none';actions.style.display='none';setup.style.display='none';updateSettingsAccount();return;}
  if(!session){authCard.style.display='block';actions.style.display='none';setup.style.display='none';onlineProfile=null;updateSettingsAccount();return;}
  authCard.style.display='none';window.setTimeout(()=>authSaveLang(session.user),0);
  const {data:profile,error}=await duelSupabase.from('duelit_profiles').select('display_name,username,avatar_url').eq('user_id',session.user.id).maybeSingle();
  if(error)throw error;
  onlineProfile=profile;
  updateSettingsAccount();
  if(!profile||!profile.username){actions.style.display='none';setup.style.display='block';const meta=session.user.user_metadata||{};const dn=document.getElementById('onlineDisplayName');if(dn&&!dn.value)dn.value=meta.display_name||meta.full_name||'';return;}
  setup.style.display='none';actions.style.display='block';
  onlineMessage('onlineSignedAs','Connecté : '+profile.display_name+' (@'+profile.username+')');
  const nick=document.getElementById('onlineNickname');if(nick)nick.value=profile.display_name;
  if(onlineRoom)await onlineLoadRoom();
  })();
  try{return await onlineAuthRefreshPromise}finally{onlineAuthRefreshPromise=null}
}
async function onlineSignUp(){
  try{
    const email=document.getElementById('onlineEmail').value.trim(),password=document.getElementById('onlinePassword').value,password2=document.getElementById('onlinePasswordConfirm').value;
    if(!email||!/^\S+@\S+\.\S+$/.test(email))throw new Error('Entre une adresse e-mail valide.');
    if(password.length<8)throw new Error('Ton mot de passe doit contenir au moins 8 caractères.');
    if(password!==password2)throw new Error('Les deux mots de passe ne correspondent pas.');
    onlineMessage('onlineAuthMessage','Création de ton compte…');await initializeDuelSupabase();
    const redirectTo=authRedirectUrl();
    const {data,error}=await duelSupabase.auth.signUp({email,password,options:{emailRedirectTo:redirectTo,data:{lang:authLang()}}});if(error)throw error;
    if(data.session){await onlineRefreshAuth();}else{authMailAddress=email;authResendAt=Date.now()+60000;document.getElementById('authCodeTo').textContent=email;document.getElementById('authCode').value='';authKind=authSentKind='email';authShow('code');authResendTick();onlineMessage('onlineAuthMessage','Compte créé ! Entre le code reçu par e-mail pour confirmer ton adresse.');}
  }catch(e){console.error('DUELIT signup error:',e);onlineMessage('onlineAuthMessage',onlineError(e));}
}
async function onlineSignIn(){
  try{const identifier=document.getElementById('onlineEmail').value.trim(),password=document.getElementById('onlinePassword').value;if(!identifier||!password)throw new Error('Entre ton e-mail ou ton pseudo et ton mot de passe.');await initializeDuelSupabase();
    if(identifier.includes('@')){const {error}=await duelSupabase.auth.signInWithPassword({email:identifier,password});if(error)throw error;}
    else{const {data,error}=await duelSupabase.functions.invoke('duelit-login-username',{body:{username:identifier.replace(/^@/,''),password}});if(error)throw error;if(!data?.access_token||!data?.refresh_token)throw new Error(data?.error||'Connexion par pseudo indisponible.');const {error:sessionError}=await duelSupabase.auth.setSession({access_token:data.access_token,refresh_token:data.refresh_token});if(sessionError)throw sessionError;}
    await onlineRefreshAuth();
  }catch(e){console.error('DUELIT signin error:',e);onlineMessage('onlineAuthMessage',onlineError(e));}
}
async function onlineSignOut(alreadyConfirmed=false){try{if(!alreadyConfirmed&&!window.confirm(accountText('confirm')))return;await initializeDuelSupabase();if(onlineChannel){await duelSupabase.removeChannel(onlineChannel);onlineChannel=null}onlineRoom=null;onlinePlayer=null;const {error}=await duelSupabase.auth.signOut({scope:"local"});if(error)throw error;duelProfileAuthenticated=false;onlineProfile=null;await onlineRefreshAuth();updateSettingsAccount();onlineMessage("onlineAuthMessage",accountText('done'));navigateTo('home');try{dlVolts.toast('👋',accountText('done'))}catch(e2){}}catch(e){onlineMessage("onlineAuthMessage",onlineError(e));console.error("DUELIT signout:",e)}}
function onlineNickname(){return (onlineProfile?.display_name||document.getElementById('onlineNickname')?.value||'Joueur').trim().slice(0,30)||'Joueur'}
function onlineSelectedItems(few){const catalog=itemCatalog[selectedTheme]||[];return (window.dlDraw?(c,n)=>dlDraw(selectedTheme,catalog,n,2):(c,n)=>shuffleArray(catalog).slice(0,n))(catalog,few||Math.min(30,Number(document.getElementById("itemCount").value)||10)).map(x=>({icon:x[0],name:x[1]}))}
function onlineSettings(){const budget=Number(document.getElementById("budget").value),manual=limitMode==="manual",duration=Number(document.getElementById("gameDuration").value);return {starting_budget:budget,item_limit_mode:manual?"manual":"unlimited",...(manual?{item_limit:Number(document.getElementById("itemLimit").value)}:{}),game_timer_enabled:!!timerEnabled,...(timerEnabled?{game_duration_minutes:duration}:{}),turn_timer_seconds:30}}
async function onlineCreateRoom(classic,memes){
  const button=document.querySelector('#onlineRoomActions [data-cree]');
  onlineMessage("onlineRoomMessage","");
  try{
    await initializeDuelSupabase();
    const {data:{session},error:sessionError}=await duelSupabase.auth.getSession();if(sessionError)throw sessionError;if(!session)throw new Error('Connecte-toi avant de créer un salon.');
    if(!onlineProfile?.username)throw new Error('Termine d’abord la création de ton profil de joueur.');
    if(onlineRoom)await onlineLeaveLobby();
    if(button){button.disabled=true;button.dataset.originalText=button.textContent;button.textContent='Création du salon…'}
    const quick=classic===true,settings=quick?{starting_budget:50,item_limit_mode:'manual',item_limit:5,game_timer_enabled:true,game_duration_minutes:10,turn_timer_seconds:30}:memes||onlineSettings(),items=onlineSelectedItems(quick?10:memes&&memes.n||0);if(memes)delete settings.n;
    if(!Number.isInteger(settings.starting_budget)||settings.starting_budget<1)throw new Error("Choisis un budget supérieur à 0 €.");
    if(!items.length)throw new Error("Aucun objet disponible pour cet univers.");
    const {data,error}=await duelSupabase.rpc("duelit_online_create_room",{p_game_key:selectedTheme,p_nickname:onlineNickname(),p_settings:settings,p_items:items});
    if(error)throw error;if(!data?.room_id||!data?.room_code||!data?.player_id)throw new Error('Le serveur n’a pas renvoyé les informations du salon. Vérifie la configuration du multijoueur.');
    onlineRoom={id:data.room_id,code:String(data.room_code).toUpperCase(),regles:{...settings,n:items.length}};onlinePlayer={id:data.player_id};await onlineOpenLobby();
  }catch(e){const message=onlineError(e);onlineMessage("onlineRoomMessage",message);console.error('DUELIT create room:',e);}
  finally{if(button){button.disabled=false;button.textContent=button.dataset.originalText||'CRÉER UN SALON'}}
}
async function onlineJoinRoom(){
  const button=document.querySelector('#onlineRoomActions [data-rejoint]');
  try{
    await initializeDuelSupabase();
    const {data:{session},error:sessionError}=await duelSupabase.auth.getSession();if(sessionError)throw sessionError;if(!session)throw new Error('Connecte-toi avant de rejoindre un salon.');
    if(!onlineProfile?.username)throw new Error('Termine d’abord la création de ton profil de joueur.');
    const input=document.getElementById("onlineRoomCode"),code=(input?.value||'').replace(/[^a-z0-9]/gi,'').toUpperCase();
    if(code.length<6||code.length>8)throw new Error("Entre un code d’invitation valide (6 à 8 caractères).");
    if(onlineRoom)await onlineLeaveLobby();
    if(button){button.disabled=true;button.dataset.originalText=button.textContent;button.textContent='Connexion au salon…'}
    const {data,error}=await duelSupabase.rpc("duelit_online_join_room",{p_code:code,p_nickname:onlineNickname()});
    if(error)throw error;if(!data?.room_id||!data?.room_code||!data?.player_id)throw new Error('Le serveur n’a pas renvoyé les informations du salon. Vérifie la configuration du multijoueur.');
    onlineRoom={id:data.room_id,code:String(data.room_code).toUpperCase()};onlinePlayer={id:data.player_id};try{await duelSupabase.rpc("duelit_online_retour",{p_room:String(data.room_id)})}catch(x){}await onlineOpenLobby();
  }catch(e){onlineMessage("onlineAuthMessage",onlineError(e));console.error('DUELIT join room:',e)}
  finally{if(button){button.disabled=false;button.textContent=button.dataset.originalText||'REJOINDRE UN SALON'}}
}
async function onlineOpenLobby(){document.getElementById("onlineRoomActions").style.display="none";document.getElementById("onlineLobby").style.display="block";document.getElementById("onlineLobbyCode").textContent=onlineRoom.code;await onlineLoadRoom();if(onlineChannel)await duelSupabase.removeChannel(onlineChannel);onlineChannel=onlineVisages(duelSupabase.channel("duelit-room-"+onlineRoom.id)).on("postgres_changes",{event:"*",schema:"public",table:"duelit_online_rooms",filter:"id=eq."+onlineRoom.id},()=>onlineLoadRoom()).on("postgres_changes",{event:"*",schema:"public",table:"duelit_online_players",filter:"room_id=eq."+onlineRoom.id},()=>onlineLoadRoom()).subscribe(s=>{if(s==='SUBSCRIBED')onlineVisage(true)})}
/* chacun annonce son personnage : tout le monde voit le même visage que lui */
const onlineAv=new Map();
function onlineVisage(q){try{if(onlineChannel&&onlinePlayer&&onlinePlayer.id&&window.dlMoi)onlineChannel.send({type:'broadcast',event:'av',payload:{id:String(onlinePlayer.id),av:dlMoi.av,q:q?1:0}})}catch(e){}}
function onlineVisages(c){return c.on('broadcast',{event:'av'},({payload:m})=>{if(!m||typeof m.id!=='string'||!Number.isInteger(m.av)||m.av<0||m.av>999)return;const neuf=onlineAv.get(m.id)!==m.av;onlineAv.set(m.id,m.av);if(m.q)onlineVisage(false);if(neuf)onlineLoadRoom()})}
async function onlineLoadRoom(){
  if(!onlineRoom)return;const rid=onlineRoom.id;if(onlineRefreshBusy){onlineRefreshAgain=true;return}onlineRefreshBusy=true;onlineRefreshAgain=false;
  try{const [{data:room,error:re},{data:players,error:pe},{data:items,error:ie},{data:{user}}]=await Promise.all([duelSupabase.from("duelit_online_rooms").select("*").eq("id",onlineRoom.id).single(),duelSupabase.from("duelit_online_players").select("*").eq("room_id",onlineRoom.id).order("turn_order"),duelSupabase.from("duelit_online_items").select("*").eq("room_id",onlineRoom.id).order("item_index"),duelSupabase.auth.getUser()]);/* le salon a été quitté pendant la réponse : on ne montre plus l’ancienne partie */if(!onlineRoom||onlineRoom.id!==rid)return;if(re)throw re;if(pe)throw pe;if(ie)throw ie;await onlinePartis(rid,players);if(!onlineRoom||onlineRoom.id!==rid)return;onlinePlayer=players.find(p=>p.user_id===user.id)||onlinePlayer;const lobby=document.getElementById("onlineLobby");if(room.status==="playing"){lobby.style.display="none";onlinePlayed=room.id;if(!document.getElementById("onlineGame").classList.contains("active"))showScreen("onlineGame");document.getElementById("bottomNav").style.display="none";onlineRenderGame(room,players,items);return}if(room.status==="finished"){if(onlinePlayed===room.id){onlineRenderGame(room,players,items);return}onlineMessage("onlineLobbyStatus","Cette partie est terminée.");return}lobby.style.display="block";onlineRangs(room,players,user);onlineRoom.code=room.code;const expiry=document.getElementById("onlineRoomExpiry");if(expiry)expiry.textContent=room.expires_at?"Code valable jusqu’au "+new Date(room.expires_at).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}):"Code valable 15 minutes après la création."}catch(e){if(onlineRoom&&onlineRoom.id===rid)onlineMessage("onlineLobbyStatus",onlineError(e))}finally{onlineRefreshBusy=false;if(onlineRefreshAgain)setTimeout(onlineLoadRoom,60)}
}
function escapeOnline(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function onlineCopyCode(b){const c=onlineRoom.code;try{await navigator.clipboard.writeText(c)}catch(e){const t=document.createElement('textarea');t.value=c;document.body.append(t);t.select();document.execCommand('copy');t.remove()}if(b){b.textContent='Copié ✓';setTimeout(()=>{b.textContent='Copier'},1800)}}
async function onlineShareCode(b){const text='Rejoins ma partie d’enchères sur DUELIT avec le code '+onlineRoom.code;try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);b.textContent='Message copié ✓';setTimeout(()=>{b.textContent='Envoyer'},1800)}}catch(e){}}
/* le même salon mauve que tous les autres jeux */
function onlineRangs(room,players,user){
  const AV=[1,2,3,4,5,6,7,8].map(i=>'images/personnages/petit-0'+i+'.webp').concat(window.dlPersos||[]),hote=room.host_user_id===user.id,n=players.length;
  const html=players.map((p,i)=>`<div class="pl"><span>${(a=>a===undefined?`<i translate="no" style="display:grid;place-items:center;width:100%;height:100%;font:900 22px system-ui,sans-serif;background:#6b2bff;color:#fff">${escapeOnline(String(p.nickname).slice(0,1).toUpperCase())}</i>`:`<img alt="" src="${AV[a%AV.length]}">`)(p.user_id===user.id&&window.dlMoi?dlMoi.av:onlineAv.get(String(p.id)))}</span><b translate="no">${escapeOnline(p.nickname)}</b><em>${p.user_id===room.host_user_id?'hôte':'prêt'}</em></div>`).join('');
  const l=document.getElementById('onlineLobbyPlayers');if(l.dataset.h!==html){l.dataset.h=html;l.innerHTML=html}
  document.getElementById('onlineLobbyCount').innerHTML=`<span>Joueurs</span> <span translate="no">${n}/${n<2?2:20}</span>`;
  const b=document.getElementById('onlineStartButton');b.style.display=hote?'block':'none';b.disabled=n<2;b.textContent=n<2?'En attente de joueurs (2 minimum)':'Lancer la partie';
  onlineMessage('onlineLobbyStatus',hote?(n<2?'Donne le code à tes amis : ils entrent dès qu’ils l’ont tapé.':'Lance la partie quand tout le monde est là.'):'En attente que l’hôte lance la partie…');
}
async function onlineStartGame(){try{const {error}=await duelSupabase.rpc("duelit_online_start_room",{p_room_id:onlineRoom.id});if(error)throw error;await onlineLoadRoom()}catch(e){onlineMessage("onlineLobbyStatus",onlineError(e))}}
/* tout le monde voit le thème choisi par l'hôte */
function onlineUseTheme(room,items){
  let theme=itemCatalog[room.game_key]?room.game_key:'';
  if(!theme&&items&&items.length)theme=Object.keys(itemCatalog).find(k=>items.every(i=>itemCatalog[k].some(x=>x[1]===i.item_name)))||'';
  if(theme&&theme!==selectedTheme){selectedTheme=theme;selectedThemeArt=themeIcons[theme]||selectedThemeArt}
}
function onlineRenderGame(room,players,items){
  onlineUseTheme(room,items);
  const item=items.find(i=>i.item_index===room.current_item_index);document.getElementById("onlineGameTitle").textContent=selectedTheme||"DUELIT";{const ic=document.getElementById("onlineItemIcon"),cl=room.id+"|"+(item?item.item_index:"");/* même objet : on ne touche pas à l’image, sinon elle clignote */if(ic.dataset.objet!==cl){ic.dataset.objet=cl;delete ic.dataset.solo;ic.textContent=item?.icon||"🎁"}}document.getElementById("onlineItemName").textContent=item?tObject(item.item_name):"Fin de la partie";document.getElementById("onlineCurrentPrice").textContent=(room.current_price||0)+" €";const turn=players.find(p=>p.id===room.turn_player_id),leader=players.find(p=>p.id===room.leader_player_id);document.getElementById("onlineCurrentTurn").textContent=turn?("C’est au tour de "+turn.nickname):"Enchère terminée";document.getElementById("onlineGamePlayers").innerHTML=players.map(p=>`<div class="player-chip ${p.id===turn?.id?"current-player":""} ${p.id===leader?.id?"leading-player":""}"><strong>${escapeOnline(p.nickname)}</strong><small>💰 ${p.budget} € · ${p.items_won} objet(s)${p.passed?" · Passé":""}</small></div>`).join("");const myTurn=turn&&onlinePlayer&&turn.id===onlinePlayer.id;document.getElementById("onlinePassButton").disabled=!myTurn;document.querySelectorAll("#onlineGame .custom-bid button").forEach(b=>b.disabled=!myTurn);onlineRoom.live=room;onlineRoom.status=room.status;onlineRoom.myTurn=!!myTurn&&room.status!=="finished";onlineTick();if(room.status==="finished")onlineMessage("onlineGameMessage","Partie terminée.")
}
async function onlineRefreshGame(){if(!onlineRoom)return;const rid=onlineRoom.id;try{const [{data:room,error},{data:players},{data:items}]=await Promise.all([duelSupabase.from("duelit_online_rooms").select("*").eq("id",onlineRoom.id).single(),duelSupabase.from("duelit_online_players").select("*").eq("room_id",onlineRoom.id).order("turn_order"),duelSupabase.from("duelit_online_items").select("*").eq("room_id",onlineRoom.id).order("item_index")]);if(!onlineRoom||onlineRoom.id!==rid)return;if(error)throw error;await onlinePartis(rid,players);if(!onlineRoom||onlineRoom.id!==rid)return;onlineRenderGame(room,players,items)}catch(e){if(onlineRoom&&onlineRoom.id===rid)onlineMessage("onlineGameMessage",onlineError(e))}}
/* ceux qui sont partis s’appellent « Bot » : un robot joue pour eux */
async function onlinePartis(rid,players){try{const {data}=await duelSupabase.from("duelit_online_partis").select("player_id,quitte").eq("room_id",String(rid));const s=new Set((data||[]).filter(x=>x.quitte).map(x=>String(x.player_id)));if(onlineRoom&&onlineRoom.id===rid)onlineRoom.partis=s;let n=0;players.forEach(p=>{if(s.has(String(p.id)))p.nickname=n++?"Bot "+n:"Bot"})}catch(e){}}
async function onlineBid(increment){try{const {error}=await duelSupabase.rpc("duelit_online_bid",{p_room_id:onlineRoom.id,p_increment:Math.max(1,Math.floor(Number(increment)))});if(error)throw error;onlineBidAt=Date.now();onlineMessage("onlineGameMessage","Enchère envoyée.");await onlineRefreshGame()}catch(e){onlineMessage("onlineGameMessage",onlineError(e))}}
function onlineBidFromInput(){const n=Number(document.getElementById("onlineCustomBid").value);if(!Number.isInteger(n)||n<1){onlineMessage("onlineGameMessage","Entre une augmentation entière d’au moins 1 €.");return}window.dlMise1&&dlMise1();onlineBid(n)}
/* le temps qui reste pour jouer, et un filet de sécurité si le téléphone rate une nouvelle du serveur */
let onlineBidAt=0,onlineAutoKey='',onlineSyncAt=0;
function onlineTick(){
  const el=document.getElementById("onlineTurnTimer"),room=onlineRoom&&onlineRoom.live;if(!el||!room)return;
  if(!room.turn_deadline_at||room.status==="finished"){el.textContent="∞";el.classList.remove("chaud");return}
  const s=Math.ceil((new Date(room.turn_deadline_at)-Date.now())/1000),t=Math.max(0,s);
  el.textContent=t>=60?Math.floor(t/60)+":"+String(t%60).padStart(2,"0"):t+" s";el.classList.toggle("chaud",t<=5);
  const key=[room.id,room.current_item_index,room.current_price,room.turn_player_id].join();
  if(s<0&&onlineRoom.myTurn&&onlineAutoKey!==key){onlineAutoKey=key;onlinePass(true)}
}
setInterval(()=>{
  if(!onlineRoom)return;
  /* dans le salon, on vérifie aussi si la partie a commencé */
  if(onlinePlayed!==onlineRoom.id){const l=document.getElementById("onlineLobby");if(!document.hidden&&l&&l.getClientRects().length&&Date.now()-onlineSyncAt>3000){onlineSyncAt=Date.now();onlineLoadRoom()}return}
  const room=onlineRoom.live;
  const visible=document.getElementById("onlineGame").classList.contains("active");if(!visible||!room||room.status==="finished")return;
  onlineTick();const late=room.turn_deadline_at&&Date.now()>new Date(room.turn_deadline_at).getTime()+1500;
  if(!document.hidden&&Date.now()-onlineSyncAt>(late?2000:onlineRoom.myTurn?9000:3500)){onlineSyncAt=Date.now();onlineLoadRoom()}
},500);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&onlineRoom&&onlinePlayed===onlineRoom.id)onlineLoadRoom()});
async function onlinePass(auto){
  /* un doigt qui vient d'enchérir ne passe pas son tour par erreur */
  if(auto!==true&&Date.now()-onlineBidAt<1200)return;
  try{const {error}=await duelSupabase.rpc("duelit_online_pass",{p_room_id:onlineRoom.id});if(error)throw error;onlineMessage("onlineGameMessage",auto===true?"Temps écoulé : ton tour est passé.":"Tu as passé ton tour pour cet objet.");await onlineRefreshGame()}catch(e){if(auto===true)return onlineLoadRoom();onlineMessage("onlineGameMessage",onlineError(e))}}
/* quitter, c'est quitter pour de vrai : plus rien de l'ancien salon ne reste sur ce téléphone, et le serveur est prévenu */
async function onlineLeaveLobby(){
  const r=onlineRoom,c=onlineChannel;onlineChannel=null;onlineRoom=null;onlinePlayer=null;onlinePlayed='';onlineAutoKey='';
  document.getElementById("onlineLobby").style.display="none";document.getElementById("onlineRoomActions").style.display="block";
  const ic=document.getElementById("onlineItemIcon");delete ic.dataset.objet;delete ic.dataset.solo;ic.textContent="🎁";onlineMessage("onlineGameMessage","");onlineMessage("onlineLobbyStatus","");
  document.querySelectorAll("#onlineGame .dl-build").forEach(e=>{e.innerHTML="";e.sig=""});const code=document.getElementById("onlineRoomCode");if(code)code.value="";
  try{r&&window.dlParti&&dlParti(r)}catch(e){}
  try{if(c)await duelSupabase.removeChannel(c)}catch(e){}
  if(r)try{const {error}=await duelSupabase.rpc("duelit_online_quitter",{p_room:String(r.id)});if(error)throw error}catch(e){console.warn("DUELIT quitter:",e)}
}
/* « Rejouer » en ligne : un salon neuf se crée tout seul, les autres y entrent sans rien taper et la partie démarre.
   Les téléphones encore sur l'écran de fin se parlent par un canal à part. */
let onlineRev=null;
function onlineRevFermer(){const r=onlineRev;onlineRev=null;if(!r)return;r.t.forEach(clearInterval);try{duelSupabase.removeChannel(r.ch)}catch(e){}}
function onlineRevBouton(t,off){const b=document.querySelector('#onlineResults [data-rejouer]');if(b){b.disabled=!!off;b.textContent=t}}
function onlineRevOuvrir(){
  if(!onlineRoom||onlineRev&&onlineRev.id===onlineRoom.id)return;onlineRevFermer();onlineRevBouton('REJOUER',false);
  const live=onlineRoom.live||{},moi=String(onlinePlayer&&onlinePlayer.id||Math.random()),r=onlineRev={id:onlineRoom.id,moi,hote:!!(onlinePlayer&&live.host_user_id&&onlinePlayer.user_id===live.host_user_id),regles:onlineRoom.regles||null,la:new Map(),etat:'',t:[]};
  const dire=(k,x)=>r.ch.send({type:'broadcast',event:'m',payload:{k,u:moi,h:r.hote,...x}});r.dire=dire;
  r.ch=duelSupabase.channel('duelit-revanche:'+onlineRoom.id,{config:{broadcast:{self:false}}}).on('broadcast',{event:'m'},async({payload:m})=>{
    if(onlineRev!==r||!m||typeof m.u!=='string')return;
    if(m.k==='la'){r.la.set(m.u,{t:Date.now(),h:!!m.h});return}
    if(m.k==='part'){r.la.delete(m.u);return}
    if(m.k==='veux'){if(!r.etat&&r.hote)onlineRevCreer(r);return}
    if(m.k==='prep'&&m.u!==moi){if(r.etat==='cree'&&!(m.h&&!r.hote||m.h===r.hote&&m.u<moi))return;r.etat='attend';onlineRevBouton('Un instant…',true);return}
    if(m.k==='code'&&r.etat!=='entre'&&r.etat!=='cree'&&/^[A-Z0-9]{6,8}$/.test(m.c||'')){r.etat='entre';onlineRevBouton('Un instant…',true);
      document.getElementById('onlineRoomCode').value=m.c;const g=m.g;onlinePlayed='';await onlineJoinRoom();if(onlineRoom&&onlineRoom.code===m.c)onlineRoom.regles=g||null;else{r.etat='';onlineRevBouton('REJOUER',false)}}
  });r.ch.subscribe(s=>{if(s==='SUBSCRIBED')dire('la')});
  r.t.push(setInterval(()=>{const n=Date.now();for(const [k,v] of r.la)if(n-v.t>7000)r.la.delete(k);if(r.etat!=='entre')dire('la')},2000));
}
async function onlineRevCreer(r){
  if(r.etat)return;r.etat='cree';onlineRevBouton('Un instant…',true);r.dire('prep');
  await new Promise(f=>setTimeout(f,500));if(onlineRev!==r||r.etat!=='cree')return;
  const autres=Math.max(1,r.la.size),g=r.regles;onlinePlayed='';
  await onlineCreateRoom(!g,g?{...g}:null);
  if(!onlineRoom||onlineRoom.id===r.id||!onlineRoom.code){r.etat='';onlineRevBouton('REJOUER',false);onlineRevFermer();showScreen('online');return}
  const R=onlineRoom,t0=Date.now(),dit=()=>r.dire('code',{c:R.code,g:R.regles});dit();
  r.t.push(setInterval(async()=>{
    if(onlineRoom!==R)return onlineRevFermer();
    if(document.getElementById('onlineGame').classList.contains('active'))return onlineRevFermer();
    dit();if(r.go)return;let n=0;try{const {data}=await duelSupabase.from('duelit_online_players').select('id').eq('room_id',R.id);n=(data||[]).length}catch(e){}
    if(n>autres||n>1&&Date.now()-t0>7000){r.go=true;await onlineStartGame();r.go=false}
    /* plus personne en face : on montre le salon, avec son code */
    else if(n<2&&Date.now()-t0>14000){onlineRevFermer();showScreen('online')}
  },900));
}
async function onlineRejouer(){
  const r=onlineRev;if(!r)return onlineFinish(true);if(r.etat)return;
  const hoteLa=[...r.la.values()].some(v=>v.h);
  if(r.hote||!hoteLa)return onlineRevCreer(r);
  onlineRevBouton('Un instant…',true);r.dire('veux');
  /* l'hôte ne répond pas : je crée le salon moi-même */
  setTimeout(()=>{if(onlineRev===r&&!r.etat)onlineRevCreer(r)},3000);
}
async function onlineFinish(again){if(onlineRev){try{onlineRev.dire('part')}catch(e){}onlineRevFermer()}await onlineLeaveLobby();onlinePlayed='';showScreen(again?"online":"home")}
function onlineLeaveGame(){if(onlineRoom&&onlineRoom.live&&onlineRoom.live.status==="finished")return onlineFinish(false);onlineLeaveLobby();navigateTo("discover")}
/* changer d’écran par n’importe quel bouton quitte aussi le salon */
{const f=window.showScreen;window.showScreen=function(id){const p=document.querySelector(".screen.active")?.id,S=["online","onlineGame","onlineResults"];const r=f.apply(this,arguments);if(id==='onlineResults')onlineRevOuvrir();else if(id==='onlineGame'||!S.includes(id))onlineRevFermer();if(onlineRoom&&S.includes(p)&&!S.includes(id))onlineLeaveLobby();return r}}
// L’écouteur Auth est installé après le chargement asynchrone de Supabase.


document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDuelitParty()});

/* NAVIGATION PAR GLISSEMENT ENTRE LES ONGLETS PRINCIPAUX */
(function enableSwipeNavigation(){
  const pages = ["home","discover","ideas","profile"];
  let startX = 0, startY = 0, startTarget = null, tracking = false;

  function activePageIndex(){
    const active = document.querySelector(".screen.active");
    return active ? pages.indexOf(active.id) : -1;
  }
  function changeBySwipe(direction){
    const index = activePageIndex();
    if(index < 0) return;
    const next = Math.max(0, Math.min(pages.length - 1, index + direction));
    if(next !== index) navigateTo(pages[next]);
  }
  function ignoredTarget(target){
    return !!target.closest(
      "button,a,input,textarea,select,label,[contenteditable='true']," +
      "#dlHero,.news-track,.news-card,.news-expanded,.bottom-nav,.modal,.dialog"
    );
  }
  document.addEventListener("dl-off", event=>{
    if(event.touches.length !== 1) { tracking = false; return; }
    const target = event.target;
    if(ignoredTarget(target)) { tracking = false; return; }
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
    startTarget = target;
    tracking = activePageIndex() >= 0;
  }, {passive:true});
  document.addEventListener("touchend", event=>{
    if(!tracking || !event.changedTouches.length) return;
    tracking = false;
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if(Math.abs(dx) < 65 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    changeBySwipe(dx < 0 ? 1 : -1);
  }, {passive:true});
  document.addEventListener("touchcancel",()=>{tracking=false},{passive:true});

  // Sur ordinateur, permettre aussi un glissement à la souris.
  let mouseStartX = 0, mouseStartY = 0, mouseTracking = false;
  document.addEventListener("dl-off", event=>{
    if(event.pointerType !== "mouse" || event.button !== 0 || ignoredTarget(event.target)) {
      mouseTracking = false; return;
    }
    mouseStartX = event.clientX;
    mouseStartY = event.clientY;
    mouseTracking = activePageIndex() >= 0;
  });
  document.addEventListener("pointerup", event=>{
    if(!mouseTracking || event.pointerType !== "mouse") return;
    mouseTracking = false;
    const dx = event.clientX - mouseStartX;
    const dy = event.clientY - mouseStartY;
    if(Math.abs(dx) < 85 || Math.abs(dx) < Math.abs(dy)*1.25) return;
    changeBySwipe(dx < 0 ? 1 : -1);
  });

  // Sur ordinateur, les trackpads peuvent aussi naviguer avec un balayage horizontal.
  document.addEventListener("wheel", event=>{
    if(Math.abs(event.deltaX) < 55 || Math.abs(event.deltaX) < Math.abs(event.deltaY)*1.3) return;
    if(ignoredTarget(event.target)) return;
    const active = document.querySelector(".screen.active");
    if(!active || pages.indexOf(active.id) < 0) return;
    changeBySwipe(event.deltaX > 0 ? 1 : -1);
  }, {passive:true});
})();

/* Aperçu des actualités : rotation automatique toutes les 5 secondes.
   Un clic ouvre la galerie complète ; le défilement horizontal y est activé. */
(function setupNewsPreview(){
  const track = document.querySelector('.news-track');
  if (!track || track.dataset.previewReady) return;
  track.dataset.previewReady = '1';
  const cards = Array.from(track.querySelectorAll('.news-card'));
  if (!cards.length) return;

  let active = 0;
  let timer = null;
  const close = document.createElement('button');
  close.className = 'news-close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Fermer les actualités');
  close.textContent = 'FERMER';
  track.appendChild(close);
  const originalParent = track.parentNode;
  const originalNext = track.nextSibling;

  function showPreview(index){
    active = (index + cards.length) % cards.length;
    cards.forEach((card, i) => card.classList.toggle('news-preview-active', i === active));
  }
  function stopRotation(){
    if (timer) { clearInterval(timer); timer = null; }
  }
  function startRotation(){
    stopRotation();
    if (track.classList.contains('news-expanded')) return;
    timer = setInterval(() => {
      if (!track.isConnected || track.classList.contains('news-expanded')) return;
      showPreview(active + 1);
    }, 5000);
  }
  function openGallery(){
    stopRotation();
    // Place la galerie directement sous body : aucun parent transformé ne
    // peut alors réduire sa largeur ni créer les bandes latérales.
    document.body.appendChild(track);
    track.classList.add('news-expanded');
    track.setAttribute('aria-label', 'Actualités agrandies. Faites défiler horizontalement.');
    cards.forEach(card => card.classList.add('news-preview-active'));
    close.style.display = 'grid';
    track.scrollLeft = 0;
    document.body.style.overflow = 'hidden';
  }
  function closeGallery(options={}){
    const resume = options.resume !== false;
    track.classList.remove('news-expanded');
    track.removeAttribute('aria-modal');
    track.style.removeProperty('position');
    track.style.removeProperty('inset');
    if (originalParent && originalParent.isConnected && track.parentNode !== originalParent) {
      if (originalNext && originalNext.parentNode === originalParent) originalParent.insertBefore(track, originalNext);
      else originalParent.appendChild(track);
    }
    track.setAttribute('aria-label', 'Aperçu des nouveautés DUELIT. Cliquez pour agrandir.');
    close.style.display = '';
    document.body.style.removeProperty('overflow');
    document.documentElement.style.removeProperty('overflow');
    showPreview(active);
    if(resume) startRotation();
    else stopRotation();
  }
  window.closeNewsGallery = closeGallery;

  showPreview(0);
  track.setAttribute('aria-label', 'Aperçu des nouveautés DUELIT. Cliquez pour agrandir.');
  track.addEventListener('click', event => {
    if (event.target.closest('.news-close')) {
      event.stopPropagation();
      closeGallery();
      return;
    }
    if (track.classList.contains('news-expanded')) return;
    openGallery();
  });
  close.addEventListener('click', event => {
    event.stopPropagation();
    closeGallery();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && track.classList.contains('news-expanded')) closeGallery();
  });
  startRotation();
})();



const DUELIT_EXTRA_I18N={
fr:{strategyTag:"JEU DE STRATÉGIE",connectTitle:"Duel 4",available:"DISPONIBLE",cardStrategyTag:"JEU DE CARTES & STRATÉGIE",backDiscover:"← Retour à Découvrir",connectSubtitle:"Aligne quatre jetons pour gagner.",modeLabel:"Mode de jeu",localMode:"Deux joueurs · même téléphone",botMode:"Jouer contre le bot",difficultyLabel:"Difficulté du bot",playAgain:"REJOUER",localOnlyNote:"Partie locale sur le même téléphone. Le bot fonctionne hors ligne.",skipSubtitle:"Débarrasse-toi de ta pile personnelle en construisant les suites de 1 à 12.",stockPile:"Ta pile personnelle",yourHand:"Tes cartes",discardPiles:"Tes défausses",drawCards:"Piocher jusqu’à 5 cartes",endTurn:"Terminer le tour",newGame:"Nouvelle partie",skipRules:"Pose une carte de ta main, de ta pile personnelle ou de tes défausses sur une pile centrale dans l’ordre 1 à 12. Le joker est un joker."},
en:{strategyTag:"STRATEGY GAME",connectTitle:"Duel 4",available:"AVAILABLE",cardStrategyTag:"CARD & STRATEGY GAME",backDiscover:"← Back to Discover",connectSubtitle:"Connect four discs to win.",modeLabel:"Game mode",localMode:"Two players · same phone",botMode:"Play against the bot",difficultyLabel:"Bot difficulty",playAgain:"PLAY AGAIN",localOnlyNote:"Local game on the same phone. The bot works offline.",skipSubtitle:"Empty your stock pile by building sequences from 1 to 12.",stockPile:"Your stock pile",yourHand:"Your cards",discardPiles:"Your discard piles",drawCards:"Draw up to 5 cards",endTurn:"End turn",newGame:"New game",skipRules:"Play a card from your hand, stock pile or discard piles onto a central building pile in order from 1 to 12. Jokers are wild."},
de:{strategyTag:"STRATEGIESPIEL",connectTitle:"Duel 4",available:"VERFÜGBAR",cardStrategyTag:"KARTEN- & STRATEGIESPIEL",backDiscover:"← Zurück zu Entdecken",connectSubtitle:"Verbinde vier Spielsteine und gewinne.",modeLabel:"Spielmodus",localMode:"Zwei Spieler · ein Telefon",botMode:"Gegen den Bot spielen",difficultyLabel:"Bot-Schwierigkeit",playAgain:"NOCHMAL SPIELEN",localOnlyNote:"Lokales Spiel auf demselben Telefon. Der Bot funktioniert offline.",skipSubtitle:"Leere deinen persönlichen Stapel, indem du Reihen von 1 bis 12 bildest.",stockPile:"Dein persönlicher Stapel",yourHand:"Deine Karten",discardPiles:"Deine Ablagestapel",drawCards:"Bis zu 5 Karten ziehen",endTurn:"Zug beenden",newGame:"Neues Spiel",skipRules:"Lege Karten aus deiner Hand, deinem Vorratsstapel oder deinen Ablagestapeln in aufsteigender Reihenfolge von 1 bis 12 auf die Baustapel. Die Sternkarten sind Joker."},
es:{strategyTag:"JUEGO DE ESTRATEGIA",connectTitle:"Duel 4",available:"DISPONIBLE",cardStrategyTag:"JUEGO DE CARTAS Y ESTRATEGIA",backDiscover:"← Volver a Descubrir",connectSubtitle:"Conecta cuatro fichas para ganar.",modeLabel:"Modo de juego",localMode:"Dos jugadores · mismo teléfono",botMode:"Jugar contra el bot",difficultyLabel:"Dificultad del bot",playAgain:"VOLVER A JUGAR",localOnlyNote:"Partida local en el mismo teléfono. El bot funciona sin conexión.",skipSubtitle:"Vacía tu montón personal formando secuencias del 1 al 12.",stockPile:"Tu montón personal",yourHand:"Tus cartas",discardPiles:"Tus descartes",drawCards:"Robar hasta 5 cartas",endTurn:"Terminar turno",newGame:"Nueva partida",skipRules:"Juega una carta de tu mano, montón personal o descartes en una pila central en orden del 1 al 12. Las estrellas son comodines."},
lb:{strategyTag:"STRATEGIESPILL",connectTitle:"Duel 4",available:"VERFÜGBAR",cardStrategyTag:"KAARTEN- A STRATEGIESPILL",backDiscover:"← Zréck op Entdecken",connectSubtitle:"Bréng véier Spillsteng an eng Rei fir ze gewannen.",modeLabel:"Spillmodus",localMode:"Zwee Spiller · een Telefon",botMode:"Géint de Bot spillen",difficultyLabel:"Schwieregkeet vum Bot",playAgain:"NACH ENG KÉIER SPILLEN",localOnlyNote:"Lokalt Spill um selwechten Telefon. De Bot funktionéiert offline.",skipSubtitle:"Maach däi perséinleche Koup eidel, andeems s du Reie vun 1 bis 12 opbaus.",stockPile:"Däi perséinleche Koup",yourHand:"Deng Kaarten",discardPiles:"Deng Ofleeëkaarten",drawCards:"Bis zu 5 Kaarte zéien",endTurn:"Tour ofschléissen",newGame:"Neit Spill",skipRules:"Leet eng Kaart aus denger Hand, dengem Koup oder den Ofleeëkaarten op eng zentral Bautrupp an der Reiefolleg vun 1 bis 12. D’Stäerekaarte si Joker."}
};
function applyDuelitExtraLanguage(){
 const d=DUELIT_EXTRA_I18N[currentLanguage]||DUELIT_EXTRA_I18N.fr;
 const onlineWords={fr:{ready:'DISPONIBLE',note:'Crée un salon pour obtenir automatiquement un code unique, ou rejoins tes amis avec leur code. Jusqu’à 20 joueurs.'},lb:{ready:'VERFÜGBAR',note:'Erstell e Salon a kréi automatesch en eenzegaartege Code, oder maach mat engem Code bei. Bis zu 20 Spiller.'},de:{ready:'VERFÜGBAR',note:'Erstelle einen Raum mit automatisch generiertem, einmaligem Code oder tritt mit einem Code bei. Bis zu 20 Spieler.'},en:{ready:'AVAILABLE',note:'Create a room to get a unique code automatically, or join friends with their code. Up to 20 players.'},es:{ready:'DISPONIBLE',note:'Crea una sala para obtener un código único automáticamente o únete con el código de tus amigos. Hasta 20 jugadores.'}};
 const ow=onlineWords[currentLanguage]||onlineWords.fr;document.querySelectorAll('[data-online-i18n]').forEach(el=>{const k=el.dataset.onlineI18n;if(ow[k])el.textContent=ow[k]});
 document.querySelectorAll("[data-duelit-i18n]").forEach(el=>{const k=el.dataset.duelitI18n;if(d[k])el.textContent=d[k]});
}

/* DUELIT — PUISSANCE 4/5/6 : plateau adaptatif */
let c4Grid=[],c4Turn=1,c4Done=false,c4Scores=[0,0],c4BotTimer=null,c4RoundTimer=null,c4NextStarter=1,c4Colors={1:'#ff3e7e',2:'#ffcd3f'},c4Rows=6,c4Cols=7,c4Target=4,c4Names={1:'Joueur 1',2:'Joueur 2'};
function requestGameLandscape(){document.body.classList.add('duelit-landscape-game');try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});}catch(e){}}
function releaseGameOrientation(){document.body.classList.remove('duelit-landscape-game');try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}}
function hideC4Result(){const overlay=document.getElementById('c4ResultOverlay');if(overlay){overlay.classList.remove('show');overlay.setAttribute('aria-hidden','true')}}
function showC4Result(title,icon='🏆'){const overlay=document.getElementById('c4ResultOverlay');if(!overlay)return;document.getElementById('c4ResultTitle').textContent=title;document.getElementById('c4ResultIcon').textContent=icon;document.getElementById('c4ResultSub').textContent='Nouvelle manche dans 3 secondes…';overlay.classList.add('show');overlay.setAttribute('aria-hidden','false')}
function openConnectFour(){showScreen("connectFour");releaseGameOrientation();changeConnectFourMode()}
function chooseConnectFourMode(mode){const select=document.getElementById('c4Mode');if(!select)return;select.value=mode;changeConnectFourMode();document.querySelectorAll('#connectFour [data-c4-mode]').forEach(card=>{const active=card.dataset.c4Mode===mode;card.classList.toggle('active',active);card.setAttribute('aria-pressed',active?'true':'false')})}
function changeConnectFourMode(){const mode=document.getElementById('c4Mode').value;document.querySelectorAll('#connectFour [data-c4-mode]').forEach(card=>{const active=card.dataset.c4Mode===mode;card.classList.toggle('active',active);card.setAttribute('aria-pressed',active?'true':'false')});document.getElementById('c4DifficultyWrap').hidden=mode!=='bot';document.getElementById('c4LocalNames').style.display=mode==='local'?'block':'none';const online=document.getElementById('c4OnlinePanel');if(online)online.style.display=mode==='online'?'block':'none';const start=document.getElementById('c4StartButton');if(start)start.style.display=mode==='online'?'none':'';const colors=document.querySelector('#connectFour .c4-colors');if(colors)colors.style.display=mode==='online'?'none':'';const target=document.getElementById('c4Target');if(target)target.disabled=mode==='online'&&!!c4OnlineRoom}
function startConnectFour(){if(document.getElementById('c4Mode').value==='online'){c4OnlineMessage('Choisis « Créer un salon » ou saisis le code de ton ami pour le rejoindre.');document.getElementById('c4OnlinePanel')?.scrollIntoView({behavior:'smooth',block:'nearest'});return}c4Names={1:(document.getElementById('c4Player1Name')?.value||'Joueur 1').trim()||'Joueur 1',2:(document.getElementById('c4Player2Name')?.value||'Joueur 2').trim()||'Joueur 2'};if(c4RoundTimer)clearTimeout(c4RoundTimer);if(c4BotTimer)clearTimeout(c4BotTimer);hideC4Result();c4Scores=[0,0];c4NextStarter=Math.random()<.5?1:2;c4Target=Number(document.getElementById('c4Target')?.value||4);c4Cols=(2*c4Target)-1;c4Rows=c4Target+2;showScreen('connectFourGame');releaseGameOrientation();resetConnectFour()}
function returnToConnectFourSetup(){if(c4OnlineRoom)leaveC4OnlineGame();if(c4BotTimer)clearTimeout(c4BotTimer);if(c4RoundTimer)clearTimeout(c4RoundTimer);hideC4Result();releaseGameOrientation();showScreen('connectFour')}
function resetConnectFour(){if(c4BotTimer)clearTimeout(c4BotTimer);if(c4RoundTimer)clearTimeout(c4RoundTimer);hideC4Result();c4Target=Number(document.getElementById('c4Target')?.value||c4Target||4);c4Cols=(2*c4Target)-1;c4Rows=c4Target+2;c4Grid=Array.from({length:c4Rows},()=>Array(c4Cols).fill(0));c4Turn=c4NextStarter;c4NextStarter=3-c4NextStarter;c4Done=false;c4WinningCells=[];renderConnectFour();if(document.getElementById('c4Mode').value==='bot'&&c4Turn===2)c4BotTimer=setTimeout(playConnectFourBot,280)}
function scheduleC4NextRound(){if(c4RoundTimer)clearTimeout(c4RoundTimer);c4RoundTimer=setTimeout(()=>{if(document.getElementById('connectFourGame')?.classList.contains('active'))resetConnectFour();else hideC4Result()},7000)}
function finishConnectFour(winner,lastMove){c4Done=true;try{const bot=document.getElementById('c4Mode').value==='bot',n=[c4Names[1],bot?'Bot DUELIT':c4Names[2]];window.dlRank&&dlRank('connect',bot?[n[0]]:n,winner?[n[winner-1]]:[])}catch(e){}if(winner){c4Scores[winner-1]++;c4WinningCells=c4FindWinningCells(winner);renderConnectFour(lastMove);const name=winner===1?c4Names[1]:(document.getElementById('c4Mode').value==='bot'?'Bot DUELIT':c4Names[2]);const color=winner===1?'🔴':'🟡';document.getElementById('c4Status').textContent='Combinaison gagnante : observe les jetons entourés !';setTimeout(()=>{if(c4Done)showC4Result(name+' gagne !','🏆')},2200)}else{c4WinningCells=[];renderConnectFour(lastMove);document.getElementById('c4Status').textContent='Match nul !';setTimeout(()=>{if(c4Done)showC4Result('Match nul !','🤝')},1200)}scheduleC4NextRound()}
function c4CanPreview(){const mode=document.getElementById('c4Mode').value;return !c4Done&&!(mode==='bot'&&c4Turn===2)&&!(mode==='online'&&(!c4OnlineRoom||c4OnlineSymbol!==c4Turn||c4OnlineWaiting))}
let c4PreviewCol=null,c4PointerDown=false,c4SuppressClick=false,c4WinningCells=[];
function c4LandingRow(col){for(let r=c4Rows-1;r>=0;r--)if(!c4Grid[r][col])return r;return -1}
function c4ColumnFromX(x){const cells=[...document.querySelectorAll('#c4Board .c4-cell')];let best=-1,dist=Infinity;for(let c=0;c<c4Cols;c++){const cell=cells[c];if(!cell)continue;const rect=cell.getBoundingClientRect(),d=Math.abs(x-(rect.left+rect.width/2));if(d<dist){dist=d;best=c}}return best}
function c4ShowPreview(col){const b=document.getElementById('c4Board');if(!b)return;c4PreviewCol=Number.isInteger(col)&&col>=0&&col<c4Cols&&c4CanPreview()&&c4LandingRow(col)>=0?col:null;b.querySelectorAll('.c4-cell.preview').forEach(el=>el.classList.remove('preview'));const old=b.querySelector('.c4-hover-disc');if(old)old.remove();if(c4PreviewCol===null)return;const row=c4LandingRow(c4PreviewCol),cell=b.querySelectorAll('.c4-cell')[row*c4Cols+c4PreviewCol];if(cell)cell.classList.add('preview');const disc=document.createElement('div');disc.className='c4-hover-disc';disc.classList.add('dsc');disc.style.backgroundColor=c4Colors[c4Turn];const boardRect=b.getBoundingClientRect(),cellRect=b.querySelectorAll('.c4-cell')[c4PreviewCol].getBoundingClientRect();disc.style.left=(cellRect.left+cellRect.width/2-boardRect.left)+'px';b.appendChild(disc)}
function c4BindPointerPreview(){const b=document.getElementById('c4Board');if(!b||b.dataset.previewBound)return;b.dataset.previewBound='1';b.addEventListener('pointerdown',e=>{if(!c4CanPreview())return;c4PointerDown=true;b.setPointerCapture?.(e.pointerId);c4ShowPreview(c4ColumnFromX(e.clientX));e.preventDefault()});b.addEventListener('pointermove',e=>{if(c4PointerDown||e.pointerType==='mouse')c4ShowPreview(c4ColumnFromX(e.clientX))});b.addEventListener('pointerup',e=>{if(!c4PointerDown)return;c4PointerDown=false;const col=c4ColumnFromX(e.clientX);c4ShowPreview(null);if(col>=0){c4SuppressClick=true;playConnectFour(col);setTimeout(()=>c4SuppressClick=false,0)}e.preventDefault()});b.addEventListener('pointercancel',()=>{c4PointerDown=false;c4ShowPreview(null)});b.addEventListener('pointerleave',()=>{if(!c4PointerDown&&c4PreviewCol!==null)c4ShowPreview(null)});}
function renderConnectFour(lastMove=null){const b=document.getElementById('c4Board');if(!b)return;b.style.setProperty('--c4-cols',c4Cols);{const g=document.getElementById('connectFourGame'),q=g.style;g.dataset.n=c4Target;g.dataset.turn=c4Done?'':c4Turn;q.setProperty('--C',c4Cols);q.setProperty('--R',c4Rows);q.setProperty('--c1',c4Colors[1]);q.setProperty('--c2',c4Colors[2])}b.innerHTML='';for(let r=0;r<c4Rows;r++)for(let c=0;c<c4Cols;c++){const v=c4Grid[r][c],x=document.createElement('button');x.className='c4-cell'+(lastMove&&lastMove.r===r&&lastMove.c===c?' falling':'')+(c4WinningCells.some(q=>q.r===r&&q.c===c)?' c4-winning-disc':'');x.type='button';x.setAttribute('aria-label',`Colonne ${c+1}, ligne ${r+1}`);x.innerHTML='<span></span>';if(v){const q=x.querySelector('span');q.className='dsc';q.style.backgroundColor=c4Colors[v]}x.style.setProperty('--r',r+1);x.disabled=c4Done||!!c4Grid[0][c]||(document.getElementById('c4Mode').value==='bot'&&c4Turn===2)||(document.getElementById('c4Mode').value==='online'&&(!c4OnlineRoom||c4OnlineSymbol!==c4Turn||c4OnlineWaiting));x.onclick=()=>{if(!c4SuppressClick)playConnectFour(c)};b.appendChild(x)}c4BindPointerPreview();c4ShowPreview(null);document.getElementById('c4S1').textContent=c4Scores[0];document.getElementById('c4S2').textContent=c4Scores[1];document.getElementById('c4P1').textContent=c4Names[1];document.getElementById('c4P2').textContent=document.getElementById('c4Mode').value==='bot'?'Bot DUELIT':c4Names[2];document.getElementById('c4P1Symbol').textContent='●';document.getElementById('c4P2Symbol').textContent='●';document.getElementById('c4P1Symbol').style.color=c4Colors[1];document.getElementById('c4P2Symbol').style.color=c4Colors[2];document.getElementById('c4Status').textContent=c4Done?'Partie terminée':(document.getElementById('c4Mode').value==='online'?(c4OnlineWaiting?'En attente du deuxième joueur…':(c4Turn===c4OnlineSymbol?'À toi de jouer':'En attente de ton ami…')):`Au tour de ${c4Turn===1?'🔴':'🟡'}`)}
function c4FindWinningCells(winner){for(let r=0;r<c4Rows;r++)for(let c=0;c<c4Cols;c++){const v=c4Grid[r][c];if(v!==winner)continue;for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){let cells=[{r,c}],ok=true;for(let k=1;k<c4Target;k++){const rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>=c4Rows||cc<0||cc>=c4Cols||c4Grid[rr][cc]!==v){ok=false;break}cells.push({r:rr,c:cc})}if(ok)return cells}}return []}
function c4Winner(){for(let r=0;r<c4Rows;r++)for(let c=0;c<c4Cols;c++){const v=c4Grid[r][c];if(!v)continue;for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){let ok=true;for(let k=1;k<c4Target;k++){const rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>=c4Rows||cc<0||cc>=c4Cols||c4Grid[rr][cc]!==v){ok=false;break}}if(ok)return v}}return 0}
/* PUISSANCE 4 EN LIGNE — mêmes salons privés à code de 6 chiffres que le morpion */
let c4OnlineRoom=null,c4OnlineSymbol=null,c4OnlineChannel=null,c4OnlinePoll=null,c4OnlineBusy=false,c4OnlineWaiting=false;
function c4OnlineMessage(message){const el=document.getElementById('c4OnlineFeedback');if(el){el.textContent=message||'';el.style.display=message?'block':'none'}const auth=document.getElementById('c4OnlineAuth');if(auth&&message&&/connecte|connexion|compte/i.test(message))auth.textContent=message;}
function c4OnlineCodeUi(code){const el=document.getElementById('c4OnlineCode'),copy=document.getElementById('c4OnlineCopy');if(el){el.hidden=!code;el.textContent=code?'CODE : '+code:''}if(copy)copy.hidden=!code}
async function createC4OnlineRoom(){const b=document.getElementById('c4CreateRoomBtn');try{if(b)b.disabled=true;c4OnlineMessage('Connexion au serveur…');await tttOnlineReady();c4Target=Number(document.getElementById('c4Target')?.value||4);const {data,error}=await duelSupabase.rpc('duelit_c4_create_room',{p_target:c4Target});if(error)throw error;if(!data?.room_id||!data?.room_code)throw new Error('Le serveur n’a pas renvoyé le code. Vérifie la migration Duel 4 dans Supabase.');c4OnlineMessage('Salon créé ! Code : '+data.room_code+' — partage-le avec ton ami.');c4OnlineEnterGame({id:data.room_id,code:String(data.room_code)},1)}catch(e){c4OnlineMessage(onlineError(e));console.error('C4 create room',e)}finally{if(b)b.disabled=false}}
async function joinC4OnlineRoom(code){const b=document.getElementById('c4JoinRoomBtn');try{if(b)b.disabled=true;c4OnlineMessage('Recherche du salon…');await tttOnlineReady();const clean=String(code||'').replace(/\D/g,'');if(!/^\d{6}$/.test(clean))throw new Error('Entre un code à 6 chiffres.');const {data,error}=await duelSupabase.rpc('duelit_c4_join_room',{p_code:clean});if(error)throw error;if(!data?.room_id)throw new Error('Salon introuvable, expiré ou déjà complet.');c4OnlineMessage('Salon rejoint !');c4OnlineEnterGame({id:data.room_id,code:String(data.room_code||clean)},Number(data.symbol||2))}catch(e){c4OnlineMessage(onlineError(e));console.error('C4 join room',e)}finally{if(b)b.disabled=false}}
function c4OnlineEnterGame(room,symbol){c4OnlineMessage('');if(c4OnlinePoll)clearInterval(c4OnlinePoll);if(c4OnlineChannel&&duelSupabase)duelSupabase.removeChannel(c4OnlineChannel);c4OnlineRoom=room;c4OnlineSymbol=Number(symbol);c4OnlineWaiting=true;document.getElementById('c4Mode').value='online';c4Target=Number(document.getElementById('c4Target')?.value||4);c4Cols=2*c4Target-1;c4Rows=c4Target+2;c4Names={1:'Hôte',2:'Invité'};c4Scores=[0,0];c4OnlineCodeUi(room.code);showScreen('connectFourGame');releaseGameOrientation();c4OnlineRefresh();c4OnlineChannel=duelSupabase.channel('duelit-c4-'+room.id).on('postgres_changes',{event:'UPDATE',schema:'public',table:'duelit_c4_rooms',filter:'id=eq.'+room.id},()=>c4OnlineRefresh()).subscribe();c4OnlinePoll=setInterval(c4OnlineRefresh,8000)}
async function c4OnlineRefresh(){if(!c4OnlineRoom||c4OnlineRoom.dn||c4OnlineBusy)return;c4OnlineBusy=true;try{const {data,error}=await duelSupabase.from('duelit_c4_rooms').select('id,code,host_user_id,guest_user_id,board,turn,status,winner,rows,cols,target,expires_at').eq('id',c4OnlineRoom.id).single();if(error)throw error;c4Target=Number(data.target);c4Rows=Number(data.rows);c4Cols=Number(data.cols);const flat=Array.isArray(data.board)?data.board:[];c4Grid=Array.from({length:c4Rows},(_,r)=>Array.from({length:c4Cols},(_,c)=>Number(flat[r*c4Cols+c]||0)));c4WinningCells=Number(data.winner||0)?c4FindWinningCells(Number(data.winner)):[];c4Turn=Number(data.turn||1);c4OnlineWaiting=data.status==='waiting';c4Done=data.status==='finished';c4Names={1:'Hôte · 🔴',2:data.guest_user_id?'Invité · 🟡':'En attente…'};c4OnlineCodeUi(data.code);renderConnectFour();if(c4Done){const w=Number(data.winner||0);document.getElementById('c4Status').textContent=w?'Joueur '+w+' gagne la partie !':'Match nul !'}else if(c4OnlineWaiting){document.getElementById('c4Status').textContent='En attente du deuxième joueur… Partage le code '+data.code+'.'}else{document.getElementById('c4Status').textContent=c4Turn===c4OnlineSymbol?'À toi de jouer !':'En attente du coup de ton ami…'}}catch(e){c4OnlineMessage(onlineError(e));console.error('C4 refresh',e)}finally{c4OnlineBusy=false}}
async function makeC4OnlineMove(col){if(!c4OnlineRoom||c4OnlineWaiting||c4Done||c4OnlineSymbol!==c4Turn)return;const legal=c4Grid[0]?.[col]===0;if(!legal)return;const cells=document.querySelectorAll('#c4Board .c4-cell');cells.forEach(x=>x.disabled=true);try{const {error}=await duelSupabase.rpc('duelit_c4_make_move',{p_room_id:c4OnlineRoom.id,p_col:col});if(error)throw error;await c4OnlineRefresh()}catch(e){c4OnlineMessage(onlineError(e));await c4OnlineRefresh();console.error('C4 move',e)}}
function copyC4OnlineCode(){if(!c4OnlineRoom)return;const code=String(c4OnlineRoom.code);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(code).then(()=>c4OnlineMessage('Code copié : '+code)).catch(()=>c4OnlineMessage('Code : '+code));else c4OnlineMessage('Code : '+code)}
function leaveC4OnlineGame(){if(c4OnlinePoll)clearInterval(c4OnlinePoll);c4OnlinePoll=null;if(c4OnlineChannel&&duelSupabase)duelSupabase.removeChannel(c4OnlineChannel);c4OnlineChannel=null;c4OnlineRoom=null;c4OnlineSymbol=null;c4OnlineWaiting=false;c4OnlineCodeUi('')}

function playConnectFour(col){if(c4Done)return;if(document.getElementById('c4Mode').value==='online'){makeC4OnlineMove(col);return}let row=-1;for(let r=c4Rows-1;r>=0;r--)if(!c4Grid[r][col]){row=r;break}if(row<0)return;const player=c4Turn;c4Grid[row][col]=player;const w=c4Winner();if(w){finishConnectFour(w,{r:row,c:col});return}if(c4Grid[0].every(Boolean)){finishConnectFour(0,{r:row,c:col});return}c4Turn=3-c4Turn;renderConnectFour({r:row,c:col});if(document.getElementById('c4Mode').value==='bot'&&c4Turn===2)c4BotTimer=setTimeout(playConnectFourBot,280)}
function playConnectFourBot(){
 if(c4Done||c4Turn!==2)return;
 const diff=document.getElementById('c4Difficulty').value;
 const legal=()=>{const a=[];for(let c=0;c<c4Cols;c++)if(!c4Grid[0][c])a.push(c);return a};
 const drop=(col,player)=>{for(let r=c4Rows-1;r>=0;r--)if(!c4Grid[r][col]){c4Grid[r][col]=player;return r}return -1};
 const undo=(row,col)=>{c4Grid[row][col]=0};
 const ordered=()=>legal().sort((a,b)=>Math.abs(a-(c4Cols-1)/2)-Math.abs(b-(c4Cols-1)/2));
 const moves=ordered();if(!moves.length)return;
 if(diff==='easy'){playConnectFour(moves[Math.floor(Math.random()*moves.length)]);return;}
 // Les niveaux supérieurs utilisent une recherche progressive limitée dans le temps.
 // Le bot joue dès qu'il a terminé la meilleure profondeur calculée avant l'échéance.
 const limits={medium:55,hard:105,extreme:180};
 const maxDepth=diff==='extreme'?(c4Target===4?13:c4Target===5?10:8):diff==='hard'?(c4Target===4?9:7):5;
 const deadline=performance.now()+(limits[diff]||55);let nodes=0,timedOut=false;
 const terminalScore=(winner,ply)=>winner===2?100000-ply:winner===1?-100000+ply:0;
 function evaluate(){let score=0;const center=(c4Cols-1)/2;for(let r=0;r<c4Rows;r++)for(let c=0;c<c4Cols;c++)if(c4Grid[r][c]===2)score+=(c4Cols-Math.abs(c-center))*2;
  for(let r=0;r<c4Rows;r++)for(let c=0;c<c4Cols;c++)for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){const er=r+(c4Target-1)*dr,ec=c+(c4Target-1)*dc;if(er<0||er>=c4Rows||ec<0||ec>=c4Cols)continue;let bot=0,human=0;for(let k=0;k<c4Target;k++){const v=c4Grid[r+k*dr][c+k*dc];if(v===2)bot++;else if(v===1)human++;}if(bot&&human)continue;if(bot)score+=[0,3,18,110,900,7000,50000][bot]||50000;if(human)score-=([0,4,24,150,1200,9000,60000][human]||60000);}
  return score;
 }
 function search(d,alpha,beta,player,ply){
  if((++nodes&255)===0&&performance.now()>=deadline){timedOut=true;return evaluate();}
  const w=c4Winner();if(w)return terminalScore(w,ply);const opts=ordered();if(!opts.length)return 0;if(d===0)return evaluate();
  let best=player===2?-Infinity:Infinity;
  for(const col of opts){const row=drop(col,player);const val=search(d-1,alpha,beta,3-player,ply+1);undo(row,col);
   if(player===2){if(val>best)best=val;if(best>alpha)alpha=best;}else{if(val<best)best=val;if(best<beta)beta=best;}
   if(beta<=alpha||timedOut)break;
  }return best;
 }
 // Priorité absolue : gagner immédiatement ou empêcher une victoire immédiate adverse.
 for(const col of moves){const row=drop(col,2);const win=c4Winner()===2;undo(row,col);if(win){playConnectFour(col);return;}}
 for(const col of moves){const row=drop(col,1);const threat=c4Winner()===1;undo(row,col);if(threat){playConnectFour(col);return;}}
 let chosen=moves[0];
 for(let depth=1;depth<=maxDepth;depth++){
  let best=-Infinity,depthChoice=chosen;timedOut=false;
  for(const col of moves){const row=drop(col,2);const score=search(depth-1,-Infinity,Infinity,1,1);undo(row,col);if(score>best){best=score;depthChoice=col;}if(timedOut)break;}
  if(!timedOut)chosen=depthChoice;else break;
 }
 playConnectFour(chosen);
}

/* DUELIT — SKIPOLIT (jeu isolé dans son propre cadre) */
function openSkipBo(){releaseGameOrientation();showScreen("skipBo");const f=document.getElementById("skipolitFrame");dlJeu("skipolitFrame","skipolit")}
window.addEventListener("message",e=>{const f=document.getElementById("skipolitFrame");if(e.data==="skipolit:exit"&&e.source===f.contentWindow){f.removeAttribute("srcdoc");navigateTo("discover")}});

/* DUELIT — DUNO local (amis ou bots) */
let unoPlayers=[],unoDeck=[],unoDiscard=[],unoTurn=0,unoDirection=1,unoColor='red',unoFinished=false,unoBotTimer=null,unoMustSay=false,unoDrawnThisTurn=false;
const UNO_COLORS=['red','yellow','green','blue'];
function unoMakeDeck(){const d=[];for(const color of UNO_COLORS){d.push({color,value:'0'});for(let n=1;n<=9;n++){d.push({color,value:String(n)},{color,value:String(n)})}for(const value of ['+2','⏭','↔'])d.push({color,value},{color,value})}for(let i=0;i<4;i++)d.push({color:'wild',value:'🌈'},{color:'wild',value:'+4'});return d}
function unoShuffle(d){for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
function openUnoSetup(){releaseGameOrientation();showScreen('unoSetup');changeUnoMode()}
function changeUnoMode(){const mode=document.getElementById('unoMode').value;const isBot=mode==='bot';document.getElementById('unoDifficultyWrap').style.display=isBot?'block':'none';document.getElementById('unoLocalNames').style.display='none';const notice=document.getElementById('unoFriendsNotice');if(notice)notice.style.display=mode==='friends'?'block':'none';const start=document.getElementById('unoStartButton');if(start){start.disabled=mode==='friends';start.textContent=isBot?'JOUER →':'SALON PRIVÉ BIENTÔT DISPONIBLE'};renderUnoNameFields()}
function renderUnoNameFields(){const box=document.getElementById('unoNameFields');if(!box)return;const count=Number(document.getElementById('unoPlayers').value)||2;const old=Array.from(box.querySelectorAll('input')).map(x=>x.value);box.innerHTML='';for(let i=1;i<=count;i++){const label=document.createElement('label');label.className='field-label';label.htmlFor='unoPlayerName'+i;label.textContent='Nom du joueur '+i;label.style.marginTop=i>1?'10px':'0';const input=document.createElement('input');input.id='unoPlayerName'+i;input.className='money-input';input.type='text';input.maxLength=18;input.placeholder='Joueur '+i;input.value=old[i-1]||'Joueur '+i;box.append(label,input)}}
function startUno(){const mode=document.getElementById('unoMode').value;if(mode!=='bot'){changeUnoMode();return}if(unoBotTimer)clearTimeout(unoBotTimer);const count=Number(document.getElementById('unoPlayers').value);unoDeck=unoShuffle(unoMakeDeck());unoPlayers=Array.from({length:count},(_,i)=>({name:mode==='bot'?(i===0?((document.getElementById('unoPlayerName1')?.value||'Joueur 1').trim()||'Joueur 1'):`Bot DUELIT ${i}`):((document.getElementById('unoPlayerName'+(i+1))?.value||'Joueur '+(i+1)).trim()||'Joueur '+(i+1)),bot:mode==='bot'&&i>0,hand:unoDeck.splice(0,7)}));unoDiscard=[];let first=unoDeck.pop();while(first.color==='wild'){unoDeck.unshift(first);first=unoDeck.pop()}unoDiscard.push(first);unoColor=first.color;unoTurn=0;unoDirection=1;unoFinished=false;unoMustSay=false;unoDrawnThisTurn=false;showScreen('unoGame');requestGameLandscape();renderUno();}
function unoCurrent(){return unoPlayers[unoTurn]}
function unoPlayable(card){const top=unoDiscard[unoDiscard.length-1];return card.color==='wild'||card.color===unoColor||card.value===top.value}
function unoDrawCard(){if(!unoDeck.length){const top=unoDiscard.pop();unoDeck=unoShuffle(unoDiscard);unoDiscard=[top]}return unoDeck.pop()}
function unoDraw(){if(unoFinished||unoCurrent()?.bot||unoDrawnThisTurn)return;const p=unoCurrent();p.hand.push(unoDrawCard());unoDrawnThisTurn=true;renderUno();const playable=p.hand.some(unoPlayable);if(!playable)unoNextTurn();else document.getElementById('unoStatus').textContent='Tu as pioché. Tu peux jouer une carte compatible ou passer ton tour.'}
function unoPass(){if(unoFinished||unoCurrent()?.bot)return;if(!unoDrawnThisTurn){document.getElementById('unoStatus').textContent='Tu dois d’abord piocher une carte.';return}unoDrawnThisTurn=false;unoNextTurn()}
function unoPlay(index){if(unoFinished||unoCurrent()?.bot)return;const p=unoCurrent(),card=p.hand[index];if(!card||!unoPlayable(card))return;if(card.color==='wild'&&!unoPickedColor){unoPickColor(index,card);return}p.hand.splice(index,1);unoDiscard.push(card);unoDrawnThisTurn=false;if(card.color==='wild'){unoColor=unoPickedColor;unoPickedColor=null}if(p.hand.length===1){unoMustSay=true;document.getElementById('unoStatus').textContent='Il te reste une carte : appuie sur DIRE DUNO !'}if(card.color!=='wild')unoColor=card.color;if(!p.hand.length){unoFinished=true;document.getElementById('unoStatus').textContent=`${p.name} gagne la partie !`;renderUno();return}if(card.value==='+2'){const n=unoNextIndex();unoPlayers[n].hand.push(unoDrawCard(),unoDrawCard());unoTurn=n;unoNextTurn()}else if(card.value==='+4'){const n=unoNextIndex();for(let i=0;i<4;i++)unoPlayers[n].hand.push(unoDrawCard());unoTurn=n;unoNextTurn()}else if(card.value==='⏭'){unoTurn=unoNextIndex();unoNextTurn()}else if(card.value==='↔'){unoDirection*=-1;unoNextTurn()}else unoNextTurn();}
let unoPickedColor=null;
function unoPickColor(index,card){if(document.getElementById('unoColorPicker'))return;const box=document.createElement('div');box.id='unoColorPicker';box.setAttribute('role','dialog');box.style.cssText='position:fixed;inset:0;z-index:6000;background:#110626d9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff;font-weight:900';box.innerHTML='<div>Choisis une couleur</div><div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px"></div>';[['red','Rouge','#ff2e35'],['yellow','Jaune','#d99a00'],['green','Vert','#0ab25a'],['blue','Bleu','#1368f2']].forEach(([key,label,hex])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText=`width:92px;height:92px;border:3px solid #fff;border-radius:22px;background:${hex};color:#fff;font-weight:900`;b.onclick=()=>{box.remove();if(unoPlayers[unoTurn]?.hand[index]!==card)return;unoPickedColor=key;unoPlay(index)};box.lastChild.appendChild(b)});document.body.appendChild(box)}
function unoNextIndex(){return (unoTurn+unoDirection+unoPlayers.length)%unoPlayers.length}
function unoNextTurn(){if(unoFinished)return;unoDrawnThisTurn=false;unoTurn=unoNextIndex();renderUno();if(unoCurrent().bot)unoBotTimer=setTimeout(unoBotPlay,700)}
function unoBotPlay(){if(unoFinished)return;const p=unoCurrent();let ix=p.hand.findIndex(unoPlayable);if(ix<0){p.hand.push(unoDrawCard());ix=p.hand.findIndex(unoPlayable)}if(ix>=0){const card=p.hand[ix];p.hand.splice(ix,1);unoDiscard.push(card);if(card.color!=='wild')unoColor=card.color;if(!p.hand.length){unoFinished=true;renderUno();document.getElementById('unoStatus').textContent=`${p.name} gagne la partie !`;return}if(card.value==='+2'){const n=unoNextIndex();unoPlayers[n].hand.push(unoDrawCard(),unoDrawCard());unoTurn=n}else if(card.value==='+4'){const n=unoNextIndex();for(let i=0;i<4;i++)unoPlayers[n].hand.push(unoDrawCard());unoColor=UNO_COLORS[Math.floor(Math.random()*4)];unoTurn=n}else if(card.value==='⏭')unoTurn=unoNextIndex();else if(card.value==='↔'){unoDirection*=-1;unoTurn=unoNextIndex()}}unoNextTurn()}
function unoSayUno(){if(unoCurrent()?.hand.length===1){unoMustSay=false;document.getElementById('unoStatus').textContent='DUNO ! Bien joué.'}else document.getElementById('unoStatus').textContent='Tu peux dire DUNO quand il te reste une seule carte.'}
function renderUno(){const bar=document.getElementById('unoPlayersBar');bar.innerHTML=unoPlayers.map((p,i)=>`<div class="uno-player-chip ${i===unoTurn?'active':''}">${p.name} · ${p.hand.length} cartes</div>`).join('');const top=unoDiscard[unoDiscard.length-1];const topEl=document.getElementById('unoTopCard');topEl.className=`uno-card uno-top-card ${top.color}`;topEl.textContent=top.value;document.getElementById('unoDirection').textContent=unoDirection===1?'Sens horaire':'Sens antihoraire';document.getElementById('unoStatus').textContent=unoFinished?'Partie terminée':`${unoCurrent().name} — à toi de jouer`;const hand=document.getElementById('unoHand');hand.innerHTML=unoCurrent().bot?'<span class="ttt-turn">Le bot réfléchit…</span>':unoCurrent().hand.map((c,i)=>`<button type="button" class="uno-card ${c.color}" onclick="unoPlay(${i})" aria-label="${c.color} ${c.value}">${c.value}</button>`).join('');}

const DUELIT_CATALOGUE_I18N={
fr:{intEyebrow:"✦ RÉFLEXION & STRATÉGIE",intTitle:"Jeux d’intelligence",intDesc:"Anticipe les coups et mets ta stratégie à l’épreuve.",auctionEyebrow:"✦ CRÉATION & ENCHÈRES",auctionTitle:"Jeux d’enchères",auctionDesc:"Remporte les objets et construis ton univers.",friendsEyebrow:"✦ AMBIANCE & DÉDUCTION",friendsTitle:"Jeux entre amis",friendsDesc:"Bluffe, observe et découvre qui se cache derrière chaque rôle.",cardsEyebrow:"✦ CARTES & RAPIDITÉ",cardsTitle:"Jeux de cartes",cardsDesc:"Enchaîne les cartes, anticipe et amuse-toi entre amis.",connectName:"Duel 4",tttName:"Morpion",chess:"Échecs",checkers:"Dames",dots:"Points et carrés",pizza:"Pizza délicieuse",garden:"Jardin de rêve",bedroom:"Chambre ultime",burger:"Burger parfait",house:"Maison de rêve",crepe:"Crêpe gourmande",werewolf:"Loup-Garou",impostor:"Imposteur",undercover:"Undercover",uno:"DUNO"},
en:{intEyebrow:"✦ THINKING & STRATEGY",intTitle:"Mind games",intDesc:"Plan your moves and put your strategy to the test.",auctionEyebrow:"✦ CREATIVITY & AUCTIONS",auctionTitle:"Auction games",auctionDesc:"Win items and build your own world.",friendsEyebrow:"✦ PARTY & DEDUCTION",friendsTitle:"Party games",friendsDesc:"Bluff, observe and discover who is hiding behind each role.",cardsEyebrow:"✦ CARDS & SPEED",cardsTitle:"Card games",cardsDesc:"Play your cards, think ahead and have fun with friends.",connectName:"Duel 4",tttName:"Tic-Tac-Toe",chess:"Chess",checkers:"Checkers",dots:"Dots and Boxes",pizza:"Delicious Pizza",garden:"Dream Garden",bedroom:"Ultimate Bedroom",burger:"Perfect Burger",house:"Dream House",crepe:"Gourmet Crêpes",werewolf:"Werewolf",impostor:"Impostor",undercover:"Undercover",uno:"DUNO"},
de:{intEyebrow:"✦ DENKEN & STRATEGIE",intTitle:"Denkspiele",intDesc:"Plane deine Züge und stelle deine Strategie auf die Probe.",auctionEyebrow:"✦ KREATIVITÄT & AUKTIONEN",auctionTitle:"Auktionsspiele",auctionDesc:"Gewinne Gegenstände und gestalte deine eigene Welt.",friendsEyebrow:"✦ PARTY & DEDUKTION",friendsTitle:"Spiele mit Freunden",friendsDesc:"Täusche, beobachte und finde heraus, wer sich hinter jeder Rolle verbirgt.",cardsEyebrow:"✦ KARTEN & SCHNELLIGKEIT",cardsTitle:"Kartenspiele",cardsDesc:"Spiele deine Karten, denke voraus und hab Spaß mit Freunden.",connectName:"Duel 4",tttName:"Tic-Tac-Toe",chess:"Schach",checkers:"Dame",dots:"Käsekästchen",pizza:"Leckere Pizza",garden:"Traumgarten",bedroom:"Traumschlafzimmer",burger:"Perfekter Burger",house:"Traumhaus",crepe:"Köstliche Crêpes",werewolf:"Werwolf",impostor:"Impostor",undercover:"Undercover",uno:"DUNO"},
es:{intEyebrow:"✦ LÓGICA Y ESTRATEGIA",intTitle:"Juegos de inteligencia",intDesc:"Anticipa tus movimientos y pon a prueba tu estrategia.",auctionEyebrow:"✦ CREATIVIDAD Y SUBASTAS",auctionTitle:"Juegos de subastas",auctionDesc:"Gana objetos y construye tu propio universo.",friendsEyebrow:"✦ AMBIENTE Y DEDUCCIÓN",friendsTitle:"Juegos entre amigos",friendsDesc:"Engaña, observa y descubre quién se esconde detrás de cada papel.",cardsEyebrow:"✦ CARTAS Y RAPIDEZ",cardsTitle:"Juegos de cartas",cardsDesc:"Juega tus cartas, piensa con antelación y diviértete con amigos.",connectName:"Duel 4",tttName:"Tres en raya",chess:"Ajedrez",checkers:"Damas",dots:"Puntos y cuadrados",pizza:"Pizza deliciosa",garden:"Jardín de ensueño",bedroom:"Dormitorio definitivo",burger:"Hamburguesa perfecta",house:"Casa de ensueño",crepe:"Crepes deliciosos",werewolf:"Hombre lobo",impostor:"Impostor",undercover:"Undercover",uno:"DUNO"},
lb:{intEyebrow:"✦ DENKEN & STRATEGIE",intTitle:"Spiller fir de Kapp",intDesc:"Denkt deng Zich viraus a probéier deng Strategie aus.",auctionEyebrow:"✦ KREATIVITÉIT & VERSTEIGERUNGEN",auctionTitle:"Versteigerungsspiller",auctionDesc:"Gewann Objeten a bau deng eege Welt.",friendsEyebrow:"✦ PARTY & DEDUKTIOUN",friendsTitle:"Spiller mat Frënn",friendsDesc:"Täusch, observéier a fënn eraus, wien sech hannert all Roll verstoppt.",cardsEyebrow:"✦ KAARTEN & SCHNELLIGKEET",cardsTitle:"Kaartespiller",cardsDesc:"Spill deng Kaarten, denk viraus a verbréng eng flott Zäit mat Frënn.",connectName:"Duel 4",tttName:"Dräi gewënnt",chess:"Schach",checkers:"Dammen",dots:"Punkten a Këschten",pizza:"Lecker Pizza",garden:"Dramgaart",bedroom:"Dram-Schlofkummer",burger:"Perfekte Burger",house:"Dramhaus",crepe:"Lecker Crêpen",werewolf:"Werwollef",impostor:"Imposter",undercover:"Undercover",uno:"DUNO"}
};
function applyDuelitCatalogueLanguage(){
 const d=DUELIT_CATALOGUE_I18N[currentLanguage]||DUELIT_CATALOGUE_I18N.fr;
 const sections=[...document.querySelectorAll("#discover .discover-category")];
 const byType={intelligence:0,auction:1,friends:2,cards:3};
 for(const [type,i] of Object.entries(byType)){const sec=sections[i];if(!sec)continue;const h=sec.querySelector(".discover-category-heading");if(!h)continue;const e=h.querySelector(".eyebrow"),title=h.querySelector("h3"),desc=h.querySelector("p");if(e)e.textContent=d[type==="intelligence"?"intEyebrow":type==="auction"?"auctionEyebrow":type==="friends"?"friendsEyebrow":"cardsEyebrow"];if(title)title.textContent=d[type==="intelligence"?"intTitle":type==="auction"?"auctionTitle":type==="friends"?"friendsTitle":"cardsTitle"];if(desc)desc.textContent=d[type==="intelligence"?"intDesc":type==="auction"?"auctionDesc":type==="friends"?"friendsDesc":"cardsDesc"]}
 const names={".game-connect strong":"connectName",".game-tictactoe strong":"tttName",".game-chess strong":"chess",".game-checkers strong":"checkers",".game-dots strong":"dots",".pizza strong":"pizza",".garden strong":"garden",".bed strong":"bedroom",".burger strong":"burger",".house strong":"house",".crepe strong":"crepe",".game-werewolf strong":"werewolf",".game-impostor strong":"impostor",".game-undercover strong":"undercover",".game-cards-uno strong":"uno"};
 for(const [sel,key] of Object.entries(names)){const el=document.querySelector("#discover "+sel);if(el&&d[key])el.textContent=d[key]}
}

applyDuelitExtraLanguage();
applyDuelitCatalogueLanguage();

setAuthMode('login');
// Le menu et les jeux locaux démarrent immédiatement. Supabase se charge en arrière-plan.
initializeApp();
window.setTimeout(()=>{
  initializeDuelitSupabaseSafely();
},0);
