const manifest = {"name":"X-style Launcher"};
const API_VERSION = 2;
const internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
if (!internalAPIConnection) {
    throw new Error('[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.');
}
let api;
try {
    api = internalAPIConnection.connect(API_VERSION, manifest.name);
}
catch {
    api = internalAPIConnection.connect(1, manifest.name);
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
const callable = api.callable;
const routerHook = api.routerHook;
const toaster = api.toaster;
const definePlugin = (fn) => {
    return (...args) => {
        return fn(...args);
    };
};

var DefaultContext = {
  color: undefined,
  size: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var IconContext = SP_REACT.createContext && /*#__PURE__*/SP_REACT.createContext(DefaultContext);

var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), true).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /*#__PURE__*/SP_REACT.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return props => /*#__PURE__*/SP_REACT.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = conf => {
    var attr = props.attr,
      size = props.size,
      title = props.title,
      svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /*#__PURE__*/SP_REACT.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className: className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /*#__PURE__*/SP_REACT.createElement("title", null, title), props.children);
  };
  return IconContext !== undefined ? /*#__PURE__*/SP_REACT.createElement(IconContext.Consumer, null, conf => elem(conf)) : elem(DefaultContext);
}

// THIS FILE IS AUTO GENERATED
function FaXbox (props) {
  return GenIcon({"attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M369.9 318.2c44.3 54.3 64.7 98.8 54.4 118.7-7.9 15.1-56.7 44.6-92.6 55.9-29.6 9.3-68.4 13.3-100.4 10.2-38.2-3.7-76.9-17.4-110.1-39C93.3 445.8 87 438.3 87 423.4c0-29.9 32.9-82.3 89.2-142.1 32-33.9 76.5-73.7 81.4-72.6 9.4 2.1 84.3 75.1 112.3 109.5zM188.6 143.8c-29.7-26.9-58.1-53.9-86.4-63.4-15.2-5.1-16.3-4.8-28.7 8.1-29.2 30.4-53.5 79.7-60.3 122.4-5.4 34.2-6.1 43.8-4.2 60.5 5.6 50.5 17.3 85.4 40.5 120.9 9.5 14.6 12.1 17.3 9.3 9.9-4.2-11-.3-37.5 9.5-64 14.3-39 53.9-112.9 120.3-194.4zm311.6 63.5C483.3 127.3 432.7 77 425.6 77c-7.3 0-24.2 6.5-36 13.9-23.3 14.5-41 31.4-64.3 52.8C367.7 197 427.5 283.1 448.2 346c6.8 20.7 9.7 41.1 7.4 52.3-1.7 8.5-1.7 8.5 1.4 4.6 6.1-7.7 19.9-31.3 25.4-43.5 7.4-16.2 15-40.2 18.6-58.7 4.3-22.5 3.9-70.8-.8-93.4zM141.3 43C189 40.5 251 77.5 255.6 78.4c.7.1 10.4-4.2 21.6-9.7 63.9-31.1 94-25.8 107.4-25.2-63.9-39.3-152.7-50-233.9-11.7-23.4 11.1-24 11.9-9.4 11.2z"},"child":[]}]})(props);
}function FaSteam (props) {
  return GenIcon({"attr":{"viewBox":"0 0 496 512"},"child":[{"tag":"path","attr":{"d":"M496 256c0 137-111.2 248-248.4 248-113.8 0-209.6-76.3-239-180.4l95.2 39.3c6.4 32.1 34.9 56.4 68.9 56.4 39.2 0 71.9-32.4 70.2-73.5l84.5-60.2c52.1 1.3 95.8-40.9 95.8-93.5 0-51.6-42-93.5-93.7-93.5s-93.7 42-93.7 93.5v1.2L176.6 279c-15.5-.9-30.7 3.4-43.5 12.1L0 236.1C10.2 108.4 117.1 8 247.6 8 384.8 8 496 119 496 256zM155.7 384.3l-30.5-12.6a52.79 52.79 0 0 0 27.2 25.8c26.9 11.2 57.8-1.6 69-28.4 5.4-13 5.5-27.3.1-40.3-5.4-13-15.5-23.2-28.5-28.6-12.9-5.4-26.7-5.2-38.9-.6l31.5 13c19.8 8.2 29.2 30.9 20.9 50.7-8.3 19.9-31 29.2-50.8 21zm173.8-129.9c-34.4 0-62.4-28-62.4-62.3s28-62.3 62.4-62.3 62.4 28 62.4 62.3-27.9 62.3-62.4 62.3zm.1-15.6c25.9 0 46.9-21 46.9-46.8 0-25.9-21-46.8-46.9-46.8s-46.9 21-46.9 46.8c.1 25.8 21.1 46.8 46.9 46.8z"},"child":[]}]})(props);
}function FaCoffee (props) {
  return GenIcon({"attr":{"viewBox":"0 0 640 512"},"child":[{"tag":"path","attr":{"d":"M192 384h192c53 0 96-43 96-96h32c70.6 0 128-57.4 128-128S582.6 32 512 32H120c-13.3 0-24 10.7-24 24v232c0 53 43 96 96 96zM512 96c35.3 0 64 28.7 64 64s-28.7 64-64 64h-32V96h32zm47.7 384H48.3c-47.6 0-61-64-36-64h583.3c25 0 11.8 64-35.9 64z"},"child":[]}]})(props);
}

/**
 * Steam's CSS class names are hashed and change between client updates, so each module
 * is found at runtime by a few of its (stable) key names instead of hard-coding hashes.
 * When several modules share those keys (Steam has more than one build of some menus), a
 * selector matches all of them.
 */
const MODULE_KEYS = {
    ui: ["BasicUiRoot", "MainNavMenuAnchor"],
    home: ["RecentSection", "BackstackRootTest"],
    recent: ["RecentGamesContainer", "RecentGamesInnerContainer", "RecentGamesBackground"],
    carousel: ["BasicGameCarousel", "BasicGameCarouselItem", "CarouselGameLabel"],
    portrait: ["LibraryItemBox", "PortraitImage", "InRecentGames"],
    asset: ["LandscapeImage", "PortraitImage", "GreyBackground"],
    header: ["DashboardBar", "HeaderItem", "CurrentUserAvatar", "Clock"],
    // Steam ships several builds of its main menu (normal, game running, dashboard); all get styled.
    mainMenu: ["ItemOuter", "ActiveDot", "Item"],
    tabs: ["GamepadTabbedPage", "TabRowTabs", "TabTitle"],
    focusRing: ["FocusRing", "FocusRingOnHiddenItem", "growOutline"],
    whatsNew: ["LibraryHomeWhatsNew"],
    friends: ["LibraryHomeFriends", "FavoritesCarousel"],
    playNext: ["PlayNextCarousel", "PlayNextCarouselTitle"],
    qam: ["QuickAccessMenu", "TabsWithFooter", "TabGroupPanel"],
    footer: ["BasicFooter", "FooterLegend"],
    dialog: ["GamepadDialogContent", "ToggleRail", "ToggleSwitch"],
    slider: ["SliderTrack", "SliderHandle", "SliderControl"],
    appAction: ["PlayButton", "PlayButtonContainer", "ShutdownAppButton", "ButtonText", "ButtonChild"],
    // Context menus: the power menu (Suspend / Restart / Shut down) and every "…" menu.
    ctx: ["contextMenu", "contextMenuItem", "MenuSectionHeader"],
    qamControls: ["PanelSection", "PanelSectionTitle", "PanelSectionRow"],
};
/** A selector that matches nothing, used when a class can't be resolved so the rule is inert. */
const MISSING = ".xbd-missing-class";
function resolveClasses() {
    const sel = {};
    const missing = [];
    for (const [name, keys] of Object.entries(MODULE_KEYS)) {
        let mods = [];
        try {
            mods = DFL.classMap.filter((m) => keys.every((k) => typeof m?.[k] === "string"));
        }
        catch {
            mods = [];
        }
        if (!mods.length)
            missing.push(name);
        // `sel.carousel.IsFocused` -> ".hash" (or ":is(.a, .b)" across builds), or an inert selector.
        sel[name] = new Proxy({}, {
            get: (_t, key) => {
                const hashes = [...new Set(mods.map((m) => m[key]).filter((h) => typeof h === "string"))];
                if (!hashes.length)
                    return MISSING;
                const classes = hashes.map((h) => `.${CSS.escape(h)}`);
                return classes.length === 1 ? classes[0] : `:is(${classes.join(", ")})`;
            },
        });
    }
    return { sel, missing };
}

/**
 * The plugin's text in English and Portuguese, picked from Steam's own UI language.
 * Steam reloads its whole UI (and this plugin) when the language changes, so it's read once.
 */
const pt = {
    // Quick Access panel
    enableLabel: "Ativar visual Xbox",
    enableDesc: "Aplica o layout do dashboard do Xbox Series X|S no Modo Jogo.",
    screensSection: "Telas Xbox",
    homeLabel: "Tela inicial Xbox",
    homeDesc: "Troca a tela inicial da Steam por uma igual à do Xbox: arte do jogo, Recentes, Fixados e Instalados.",
    newsLabel: "Novidades da Steam",
    newsDesc: "Busca novidades oficiais da Steam para seus jogos e mostra cartões abaixo dos Atalhos.",
    newsTitle: "Novidades",
    newsLoading: "Carregando novidades da Steam…",
    newsEmpty: "Nenhuma novidade recente encontrada.",
    newsOpen: "Abrir novidade",
    appsInGamesLabel: "Mostrar apps no Início e em Jogos",
    appsInGamesDesc: "Inclui jogos marcados como Apps na fileira Jogados recentemente do Início e em Meus jogos e apps > Jogos.",
    openMyGames: "Abrir Meus jogos e apps",
    lookSection: "Aparência",
    paletteLabel: "Cores do Xbox em tudo",
    paletteDesc: "Troca o azul da Steam pela cor de destaque e os cinzas azulados pelos cinzas neutros do Xbox, em menus, botões e páginas.",
    accentLabel: "Cor de destaque",
    backgroundLabel: "Fundo da tela inicial",
    bgArt: "Arte do jogo (Series X|S)",
    bgGradient: "Gradiente na cor de destaque",
    bgDark: "Escuro",
    focusLabel: "Foco",
    focusWhite: "Borda branca (Series X|S)",
    focusAccent: "Borda na cor de destaque",
    layoutSection: "Layout",
    guideLabel: "Menus estilo Guia Xbox",
    guideDesc: "Menu Steam e Acesso Rápido com painel escuro e destaque colorido.",
    cleanHomeLabel: "Tela inicial limpa",
    cleanHomeDesc: "Esconde Novidades, Amigos e Recomendados abaixo dos jogos recentes.",
    resetDefaults: "Restaurar padrões",
    // Accent colors
    accentXbox: "Verde Xbox",
    accentSeries: "Verde Series X|S",
    accentLime: "Verde-limão",
    accentBlue: "Azul",
    accentRed: "Vermelho",
    accentPurple: "Roxo",
    accentOrange: "Laranja",
    accentPink: "Rosa",
    accentWhite: "Branco",
    // Tabs and buttons
    tabHome: "Início",
    tabGames: "Meus jogos e apps",
    tabStore: "Loja",
    tabCommunity: "Comunidade",
    tabSystem: "Sistema",
    play: "Jogar",
    resume: "Voltar ao jogo",
    open: "Abrir",
    details: "Detalhes",
    select: "Selecionar",
    running: "Em execução",
    // Home rows and shortcuts
    rowPinned: "Fixados",
    rowInstalled: "Instalados",
    rowShortcuts: "Atalhos",
    steamLibrary: "Biblioteca Steam",
    downloads: "Downloads",
    media: "Capturas e mídia",
    search: "Pesquisar",
    settings: "Configurações",
    // My games & apps
    viewGames: "Jogos",
    viewApps: "Apps",
    addToApps: "Adicionar aos apps",
    removeFromApps: "Remover dos apps",
    viewInstalled: "Instalados",
    viewFavorites: "Favoritos",
    viewNonSteam: "Fora da Steam",
    sortRecent: "Ordenar: Recentes",
    sortName: "Ordenar: A–Z",
    empty: "Nada por aqui ainda.",
    // Store, Community and System cards
    storeTitle: "Loja Steam",
    storeDesc: "Destaques, lançamentos e recomendações",
    specialsTitle: "Ofertas",
    specialsDesc: "Jogos em promoção agora",
    wishlistTitle: "Lista de desejos",
    wishlistDesc: "O que você está de olho",
    searchDesc: "Jogos, apps e amigos",
    downloadsDesc: "Fila e atualizações",
    chatTitle: "Amigos e chat",
    chatDesc: "Conversas e quem está on-line",
    invitesTitle: "Convites",
    invitesDesc: "Convites de amizade e de grupos",
    communityTitle: "Comunidade Steam",
    communityDesc: "Atividade, guias e discussões",
    profileTitle: "Meu perfil",
    profileDesc: "Seu perfil na Steam",
    settingsDesc: "Sistema, tela, áudio e controles",
    mediaDesc: "Capturas de tela e gravações",
    libraryDesc: "A biblioteca original da Steam",
    quickAccessTitle: "Acesso rápido",
    quickAccessDesc: "Desempenho, brilho, plugins",
    powerTitle: "Energia",
    powerDesc: "Suspender, reiniciar ou desligar",
    homeFallbackError: "A tela inicial da Steam não pôde ser restaurada. Desative outros plugins ou a tela inicial Xbox.",
    // Game info
    installed: "Instalado",
    notInstalled: "Não instalado",
    playedToday: "Jogado hoje",
    playedYesterday: "Jogado ontem",
    playedDaysAgo: (n) => `Jogado há ${n} dias`,
    playedMonthsAgo: (n) => (n === 1 ? "Jogado há 1 mês" : `Jogado há ${n} meses`),
    playedOverAYear: "Jogado há mais de um ano",
    minutesPlayed: (n) => `${n} min jogados`,
    hoursPlayed: (n) => `${n} h jogadas`,
    // Game page
    install: "Instalar",
    steamPage: "Página da Steam",
    steamPageDesc: "Tudo da página original",
    achievements: "Conquistas",
    achievementsCount: (got, total) => `${got} de ${total}`,
    achievementsNone: "Veja seu progresso",
    manageGame: "Gerenciar jogo",
    manageGameDesc: "Propriedades, versões e arquivos",
    controller: "Controle",
    controllerDesc: "Layout e botões",
    storePage: "Página na loja",
    storePageDesc: "Avaliações, DLCs e novidades",
    about: "Sobre",
    developer: "Desenvolvedora",
    deckVerified: "Verificado",
    deckPlayable: "Jogável",
    deckUnsupported: "Não suportado",
    onDisk: (size) => `${size} no disco`,
    // Pins and home rows
    effectsLabel: "Efeitos visuais nos menus",
    effectsDesc: "Animações leves no menu Steam, no Acesso Rápido e no menu de energia.",
    pin: "Fixar no Início",
    unpin: "Desafixar",
    pinnedToast: "Fixado no Início",
    unpinnedToast: "Removido do Início",
    homeRowsSection: "Fileiras do Início",
    topRowLabel: "Fileira principal",
    topRowRecent: "Jogados recentemente",
    customizeHome: "Personalizar jogos do Início",
    customizeHint: "A mostra ou oculta o jogo no Início. X fixa ou desafixa. B volta.",
    restoreHidden: (n) => (n === 1 ? "Mostrar 1 jogo oculto" : `Mostrar ${n} jogos ocultos`),
    hide: "Ocultar do Início",
    show: "Mostrar no Início",
    hiddenBadge: "Oculto",
    options: "Opções",
    guideTitle: "Guia",
    gameInfo: "Informações do jogo",
    changeArt: "Alterar capa e arte",
    needsSgdb: "Instale o plugin SteamGridDB (loja do Decky) para alterar capas.",
    addFavorite: "Adicionar aos favoritos",
    removeFavorite: "Remover dos favoritos",
    properties: "Propriedades",
    pinnedBadge: "Fixado",
    extraCollection: "Coleção extra",
    none: "Nenhuma",
};
const en = {
    enableLabel: "Enable Xbox look",
    enableDesc: "Applies the Xbox Series X|S dashboard layout to Game Mode.",
    screensSection: "Xbox screens",
    homeLabel: "Xbox home screen",
    homeDesc: "Replaces Steam's home with one just like the Xbox: game art, Recent, Pinned and Installed.",
    newsLabel: "Steam What's new",
    newsDesc: "Fetches official Steam news for your games and shows cards below Shortcuts.",
    newsTitle: "What's new",
    newsLoading: "Loading Steam news…",
    newsEmpty: "No recent news found.",
    newsOpen: "Open news",
    appsInGamesLabel: "Show Apps in Home and Games",
    appsInGamesDesc: "Include games marked as Apps in Home's Recently played row and My games & apps > Games.",
    openMyGames: "Open My games & apps",
    lookSection: "Appearance",
    paletteLabel: "Xbox colors everywhere",
    paletteDesc: "Swaps Steam's blue for the accent color and its bluish greys for Xbox's neutral greys, in menus, buttons and pages.",
    accentLabel: "Accent color",
    backgroundLabel: "Home background",
    bgArt: "Game art (Series X|S)",
    bgGradient: "Accent color gradient",
    bgDark: "Dark",
    focusLabel: "Focus",
    focusWhite: "White ring (Series X|S)",
    focusAccent: "Accent color ring",
    layoutSection: "Layout",
    guideLabel: "Xbox Guide-style menus",
    guideDesc: "Steam menu and Quick Access with a dark panel and colored highlight.",
    cleanHomeLabel: "Clean home screen",
    cleanHomeDesc: "Hides What's New, Friends and Recommended below the recent games.",
    resetDefaults: "Reset to defaults",
    accentXbox: "Xbox green",
    accentSeries: "Series X|S green",
    accentLime: "Lime",
    accentBlue: "Blue",
    accentRed: "Red",
    accentPurple: "Purple",
    accentOrange: "Orange",
    accentPink: "Pink",
    accentWhite: "White",
    tabHome: "Home",
    tabGames: "My games & apps",
    tabStore: "Store",
    tabCommunity: "Community",
    tabSystem: "System",
    play: "Play",
    resume: "Resume",
    open: "Open",
    details: "Details",
    select: "Select",
    running: "Running",
    rowPinned: "Pinned",
    rowInstalled: "Installed",
    rowShortcuts: "Shortcuts",
    steamLibrary: "Steam Library",
    downloads: "Downloads",
    media: "Captures & media",
    search: "Search",
    settings: "Settings",
    viewGames: "Games",
    viewApps: "Apps",
    addToApps: "Add to apps",
    removeFromApps: "Remove from apps",
    viewInstalled: "Installed",
    viewFavorites: "Favorites",
    viewNonSteam: "Non-Steam",
    sortRecent: "Sort: Recent",
    sortName: "Sort: A–Z",
    empty: "Nothing here yet.",
    storeTitle: "Steam Store",
    storeDesc: "Featured, new releases and recommendations",
    specialsTitle: "Specials",
    specialsDesc: "Games on sale right now",
    wishlistTitle: "Wishlist",
    wishlistDesc: "What you've got your eye on",
    searchDesc: "Games, apps and friends",
    downloadsDesc: "Queue and updates",
    chatTitle: "Friends & chat",
    chatDesc: "Conversations and who's online",
    invitesTitle: "Invites",
    invitesDesc: "Friend and group invites",
    communityTitle: "Steam Community",
    communityDesc: "Activity, guides and discussions",
    profileTitle: "My profile",
    profileDesc: "Your Steam profile",
    settingsDesc: "System, display, audio and controllers",
    mediaDesc: "Screenshots and recordings",
    libraryDesc: "Steam's original library",
    quickAccessTitle: "Quick Access",
    quickAccessDesc: "Performance, brightness, plugins",
    powerTitle: "Power",
    powerDesc: "Sleep, restart or shut down",
    homeFallbackError: "Steam Home could not be restored. Disable other plugins or the Xbox home screen.",
    installed: "Installed",
    notInstalled: "Not installed",
    playedToday: "Played today",
    playedYesterday: "Played yesterday",
    playedDaysAgo: (n) => `Played ${n} days ago`,
    playedMonthsAgo: (n) => (n === 1 ? "Played 1 month ago" : `Played ${n} months ago`),
    playedOverAYear: "Played over a year ago",
    minutesPlayed: (n) => `${n} min played`,
    hoursPlayed: (n) => `${n} h played`,
    install: "Install",
    steamPage: "Steam page",
    steamPageDesc: "Everything from the original page",
    achievements: "Achievements",
    achievementsCount: (got, total) => `${got} of ${total}`,
    achievementsNone: "See your progress",
    manageGame: "Manage game",
    manageGameDesc: "Properties, betas and files",
    controller: "Controller",
    controllerDesc: "Layout and buttons",
    storePage: "Store page",
    storePageDesc: "Reviews, DLC and news",
    about: "About",
    developer: "Developer",
    deckVerified: "Verified",
    deckPlayable: "Playable",
    deckUnsupported: "Unsupported",
    onDisk: (size) => `${size} on disk`,
    effectsLabel: "Menu effects",
    effectsDesc: "Light animations in the Steam menu, Quick Access and power menu.",
    pin: "Pin to Home",
    unpin: "Unpin",
    pinnedToast: "Pinned to Home",
    unpinnedToast: "Removed from Home",
    homeRowsSection: "Home rows",
    topRowLabel: "Main row",
    topRowRecent: "Recently played",
    customizeHome: "Customize Home games",
    customizeHint: "A shows or hides a game on Home. X pins or unpins it. B goes back.",
    restoreHidden: (n) => (n === 1 ? "Unhide 1 game" : `Unhide ${n} games`),
    hide: "Hide from Home",
    show: "Show on Home",
    hiddenBadge: "Hidden",
    options: "Options",
    guideTitle: "Guide",
    gameInfo: "Game info",
    changeArt: "Change cover & artwork",
    needsSgdb: "Install the SteamGridDB plugin (Decky store) to change covers.",
    addFavorite: "Add to favorites",
    removeFavorite: "Remove from favorites",
    properties: "Properties",
    pinnedBadge: "Pinned",
    extraCollection: "Extra collection",
    none: "None",
};
/** Steam's UI language, e.g. "pt-br" or "en"; falls back to the browser's. */
function steamLocale() {
    try {
        const locales = window.LocalizationManager?.GetPreferredLocales?.();
        if (locales?.[0])
            return locales[0].toLowerCase();
    }
    catch {
        // fall through
    }
    try {
        // Steam passes its language name ("brazilian", "portuguese", "english"...) to the UI page.
        const lang = new URLSearchParams(window.location.search).get("LANGUAGE");
        if (lang)
            return lang === "brazilian" || lang === "portuguese" ? "pt" : lang;
    }
    catch {
        // fall through
    }
    return (navigator.language || "en").toLowerCase();
}
/** Portuguese for Portuguese-language Steam, English for everything else. */
const t = steamLocale().startsWith("pt") ? pt : en;

const LAUNCH_CONTEXT_WINDOW_MS = 60000;
const LAUNCH_RETURN_WINDOW_MS = 6 * 60 * 60 * 1000;
const PLUGIN_LAUNCH_SOURCE = 100;
let activeLaunch;
let expiryTimer;
let steamPageRequest;
const listeners$1 = new Set();
function notify$1() {
    for (const listener of listeners$1)
        listener();
}
function subscribeLaunchContext(listener) {
    listeners$1.add(listener);
    return () => {
        listeners$1.delete(listener);
    };
}
function clearLaunchContext(appid) {
    if (!activeLaunch)
        return;
    activeLaunch = undefined;
    if (expiryTimer !== undefined) {
        window.clearTimeout(expiryTimer);
        expiryTimer = undefined;
    }
    notify$1();
}
function beginLaunchContext(appid) {
    clearLaunchContext();
    steamPageRequest = undefined;
    const context = { appid, expiresAt: Date.now() + LAUNCH_CONTEXT_WINDOW_MS };
    activeLaunch = context;
    scheduleExpiry(context, LAUNCH_CONTEXT_WINDOW_MS);
    notify$1();
}
function scheduleExpiry(context, delay) {
    expiryTimer = window.setTimeout(() => {
        if (activeLaunch === context)
            clearLaunchContext();
    }, delay);
}
function trackLaunchActionStart(gameActionId, appid, launchSource) {
    const context = activeLaunch;
    if (!context ||
        Date.now() > context.expiresAt ||
        context.appid !== Number(appid) ||
        launchSource !== PLUGIN_LAUNCH_SOURCE)
        return;
    context.gameActionId = gameActionId;
    context.expiresAt = Date.now() + LAUNCH_RETURN_WINDOW_MS;
    if (expiryTimer !== undefined)
        window.clearTimeout(expiryTimer);
    scheduleExpiry(context, LAUNCH_RETURN_WINDOW_MS);
    notify$1();
}
function trackLaunchActionEnd(gameActionId) {
    const context = activeLaunch;
    if (!context || context.gameActionId !== gameActionId)
        return;
    context.expiresAt = Date.now() + LAUNCH_RETURN_WINDOW_MS;
    if (expiryTimer !== undefined)
        window.clearTimeout(expiryTimer);
    scheduleExpiry(context, LAUNCH_RETURN_WINDOW_MS);
    notify$1();
}
function matchesLaunchContext(appid) {
    return !!activeLaunch && Date.now() <= activeLaunch.expiresAt && activeLaunch.appid === appid;
}
function getLaunchContextAppId() {
    return activeLaunch && Date.now() <= activeLaunch.expiresAt ? activeLaunch.appid : undefined;
}
function requestSteamPage(appid) {
    clearLaunchContext();
    steamPageRequest = appid;
    notify$1();
}
function getSteamPageRequestAppId() {
    return steamPageRequest;
}
function isSteamPageRequested(appid) {
    return steamPageRequest === appid;
}
function clearSteamPageRequest(appid) {
    if (appid !== undefined && steamPageRequest !== appid)
        return;
    if (steamPageRequest === undefined)
        return;
    steamPageRequest = undefined;
    notify$1();
}

const APP_TYPE_GAME = 1;
const APP_TYPE_SOFTWARE = 2;
const APP_TYPE_SHORTCUT = 1073741824;
const LISTED_TYPES = new Set([APP_TYPE_GAME, APP_TYPE_SOFTWARE, APP_TYPE_SHORTCUT]);
const CDN = "https://shared.steamstatic.com/store_item_assets/steam/apps";
/** Steam's ELaunchSource for a launch started from the library. */
const LAUNCH_SOURCE = PLUGIN_LAUNCH_SOURCE;
const MY_GAMES_ROUTE = "/x-style-launcher/games";
const GAME_ROUTE = "/x-style-launcher/game/:appid";
const CUSTOMIZE_ROUTE = "/x-style-launcher/customize";
/** Game Mode routes, as Steam's own menus open them ("/media" alone renders an empty page). */
const ROUTES = {
    library: "/library",
    downloads: "/library/downloads",
    media: "/media/grid",
    search: "/search",
    settings: "/settings",
};
const STORE_URL = "https://store.steampowered.com/";
/** The Store in Game Mode is a Steam web page, not a route of its own. */
function openStore(path = "") {
    DFL.Navigation.NavigateToSteamWeb(STORE_URL + path);
}
function apps(collectionId) {
    try {
        return [...(collectionStore.GetCollection(collectionId)?.visibleApps ?? [])];
    }
    catch {
        return [];
    }
}
const byRecent = (a, b) => (b.rt_last_time_played ?? 0) - (a.rt_last_time_played ?? 0);
const byName = (a, b) => a.display_name.localeCompare(b.display_name, undefined, { sensitivity: "base" });
function recentApps(limit, excludeFlagged = false) {
    let list = [];
    try {
        list = [...(collectionStore.recentAppsCollection?.visibleApps ?? [])].filter((a) => LISTED_TYPES.has(a.app_type));
    }
    catch {
        // fall through to the library sorted by last played
    }
    if (list.length === 0)
        list = allGameApps().sort(byRecent).filter((a) => a.rt_last_time_played);
    return (excludeFlagged ? withoutFlaggedApps(list) : list).slice(0, limit);
}
const allGameApps = () => apps("type-games");
const withoutFlaggedApps = (list) => list.filter((a) => !isAppFlagged(a.appid));
const filterGamesForView = (list) => current.showAppsInGames ? list : withoutFlaggedApps(list);
const gameApps = () => filterGamesForView(allGameApps());
const softwareApps = () => apps("type-software");
function appsView() {
    const seen = new Set();
    const out = [];
    for (const app of [...softwareApps(), ...(current.apps ?? []).map(appById)]) {
        if (app && !seen.has(app.appid)) {
            seen.add(app.appid);
            out.push(app);
        }
    }
    return out;
}
const favoriteApps = () => apps("favorite");
const nonSteamApps = () => gameApps().filter((a) => a.app_type === APP_TYPE_SHORTCUT);
const installedApps = () => [...allGameApps(), ...softwareApps()].filter((a) => a.installed);
/** Collections the user made themselves (system ones like Favorites are listed separately). */
function userCollections() {
    try {
        return [...(collectionStore.userCollections ?? [])]
            .filter((c) => !["favorite", "uncategorized", "hidden"].includes(c.id) && !c.id.startsWith("type-"))
            .map((c) => ({ id: c.id, name: c.displayName, apps: () => [...(c.visibleApps ?? [])] }));
    }
    catch {
        return [];
    }
}
function custom(fn, app) {
    try {
        const urls = appStore[fn]?.(app);
        return Array.isArray(urls) ? urls : [];
    }
    catch {
        return [];
    }
}
function steamAsset(app, file) {
    if (app.app_type === APP_TYPE_SHORTCUT)
        return [];
    return [`/assets/${app.appid}/${file}`, `${CDN}/${app.appid}/${file}`];
}
const heroUrls = (app) => [...custom("GetCustomHeroImageURLs", app), ...steamAsset(app, "library_hero.jpg")];
const logoUrls = (app) => [...custom("GetCustomLogoImageURLs", app), ...steamAsset(app, "logo.png")];
const portraitUrls = (app) => [
    ...custom("GetCustomVerticalCapsuleURLs", app),
    ...custom("GetCachedVerticalCapsuleURL", app),
    ...steamAsset(app, "library_600x900.jpg"),
];
function runningAppId() {
    try {
        return DFL.Router.MainRunningAppID;
    }
    catch {
        return undefined;
    }
}
/** Steam's own game page. */
function openSteamPage(app) {
    requestSteamPage(app.appid);
    DFL.Navigation.Navigate(`/library/app/${app.appid}`);
}
/** The plugin's Xbox-style game page. */
function openDetails(app) {
    clearLaunchContext();
    clearSteamPageRequest();
    DFL.Navigation.Navigate(GAME_ROUTE.replace(":appid", String(app.appid)));
}
function registerLaunchActionTracking() {
    const apps = SteamClient.Apps;
    const start = typeof apps.RegisterForGameActionStart === "function"
        ? apps.RegisterForGameActionStart((gameActionId, appid, _action, launchSource) => trackLaunchActionStart(gameActionId, appid, launchSource))
        : undefined;
    const end = typeof apps.RegisterForGameActionEnd === "function"
        ? apps.RegisterForGameActionEnd((gameActionId) => trackLaunchActionEnd(gameActionId))
        : undefined;
    if (!start || !end) {
        console.warn("[x-style-launcher] game-action tracking unavailable; launch page marker will expire");
    }
    return () => {
        start?.unregister();
        end?.unregister();
        clearLaunchContext();
        clearSteamPageRequest();
    };
}
function appById(appid) {
    try {
        return appStore.GetAppOverviewByAppID(appid) ?? undefined;
    }
    catch {
        return undefined;
    }
}
/** Steam's id for this device when installing (other ids are remote PCs). */
const LOCAL_CLIENT_ID = "0";
let installStore;
/** The store behind Steam's own Install button: it opens the "Install" dialog when the wizard starts. */
function steamInstallStore() {
    if (installStore === undefined) {
        try {
            installStore =
                DFL.findModuleChild((m) => {
                    if (typeof m !== "object" || !m)
                        return undefined;
                    for (const k in m) {
                        const v = m[k];
                        if (v && typeof v === "object" && "m_unAppIDExpectedInstall" in v && typeof v.InstallApp === "function")
                            return v;
                    }
                    return undefined;
                }) ?? null;
        }
        catch {
            installStore = null;
        }
    }
    return installStore;
}
/** Opens Steam's "Install" dialog (drive, size, Deck compatibility) for a game in the library. */
function installApp(app) {
    try {
        // Without the client id Steam ignores the request, so nothing would happen.
        const store = steamInstallStore();
        if (store)
            store.InstallApp(app.appid, LOCAL_CLIENT_ID);
        else
            SteamClient.Installs.OpenInstallWizard([app.appid], LOCAL_CLIENT_ID);
    }
    catch (e) {
        console.error("[x-style-launcher] install wizard failed", e);
        openSteamPage(app);
    }
}
function resumeRunningApp() {
    try {
        clearLaunchContext();
        DFL.Router.NavigateToRunningApp(false);
    }
    catch (e) {
        console.error("[x-style-launcher] resume failed", e);
    }
}
/** Waits for a Steam request, but never longer than `ms`. */
const settle = (p, ms) => Promise.race([Promise.resolve(p).catch(() => undefined), new Promise((r) => setTimeout(r, ms))]);
const DETAILS_TIMEOUT_MS = 4000;
/** Developer, description and achievement progress, loaded on demand from Steam's details store. */
async function loadGameDetails(appid) {
    try {
        await Promise.all([
            settle(appDetailsStore.RequestAppDetails?.(appid), DETAILS_TIMEOUT_MS),
            settle(appDetailsStore.RequestDescriptionsData?.(appid), DETAILS_TIMEOUT_MS),
            settle(appDetailsStore.RequestAchievements?.(appid), DETAILS_TIMEOUT_MS),
        ]);
    }
    catch {
        // Show whatever is already there.
    }
    const details = appDetailsStore.GetAppDetails?.(appid);
    const descriptions = appDetailsStore.GetDescriptions?.(appid);
    const achievements = details?.achievements;
    // Store descriptions can carry HTML; the page shows plain text.
    const text = (descriptions?.strSnippet || descriptions?.strFullDescription || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return {
        developer: details?.strDeveloperName || undefined,
        description: text || undefined,
        achieved: achievements?.nAchieved ?? 0,
        totalAchievements: achievements?.nTotal ?? 0,
    };
}
function formatSize(bytes) {
    const n = Number(bytes ?? 0);
    if (!n)
        return undefined;
    const gb = n / 1024 ** 3;
    return gb >= 1 ? `${gb.toFixed(1)} GB` : `${Math.max(1, Math.round(n / 1024 ** 2))} MB`;
}
const RUNNING_APP_POLL_MS = 100;
const RUNNING_APP_POLL_LIMIT = 100;
/** Once Steam reports the process as running, switch from the library to the game window. */
function navigateToRunningAppWhenReady(appid) {
    let attempts = 0;
    const check = () => {
        if (runningAppId() === appid) {
            resumeRunningApp();
            return;
        }
        if (++attempts < RUNNING_APP_POLL_LIMIT)
            window.setTimeout(check, RUNNING_APP_POLL_MS);
    };
    window.setTimeout(check, RUNNING_APP_POLL_MS);
}
/** A on a tile: start the game like on Xbox; open its page when it can't start right away. */
function launch(app, options = {}) {
    const playable = app.installed || app.app_type === APP_TYPE_SHORTCUT;
    if (runningAppId() === app.appid) {
        resumeRunningApp();
        return;
    }
    if (!playable) {
        openDetails(app);
        return;
    }
    try {
        beginLaunchContext(app.appid);
        SteamClient.Apps.RunGame(app.gameid ?? String(app.appid), "", -1, LAUNCH_SOURCE);
        if (options.navigateToRunningApp)
            navigateToRunningAppWhenReady(app.appid);
    }
    catch (e) {
        clearLaunchContext();
        console.error("[x-style-launcher] RunGame failed", e);
        openDetails(app);
    }
}
function lastPlayedText(app) {
    const last = app.rt_last_time_played ?? 0;
    if (!last)
        return app.installed ? t.installed : t.notInstalled;
    const days = Math.floor((Date.now() / 1000 - last) / 86400);
    if (days <= 0)
        return t.playedToday;
    if (days === 1)
        return t.playedYesterday;
    if (days < 30)
        return t.playedDaysAgo(days);
    const months = Math.floor(days / 30);
    if (months < 12)
        return t.playedMonthsAgo(months);
    return t.playedOverAYear;
}
function playtimeText(app) {
    const m = app.minutes_playtime_forever ?? 0;
    if (m < 60)
        return m > 0 ? t.minutesPlayed(m) : "";
    return t.hoursPlayed(Math.round(m / 60));
}
/** The games for Home's big first row, before hidden ones are taken out. */
function topRowApps(source, pins, excludeFlagged = false) {
    const recent = () => recentApps(40, excludeFlagged);
    if (source === "pinned") {
        const pinned = pins.map(appById).filter((a) => !!a);
        return pinned.length ? pinned : recent();
    }
    if (source === "installed")
        return installedApps().sort(byRecent);
    if (source === "favorites")
        return favoriteApps().sort(byRecent);
    if (source.startsWith("c:")) {
        const c = userCollections().find((col) => col.id === source.slice(2));
        if (c)
            return (excludeFlagged ? withoutFlaggedApps(c.apps()) : c.apps()).sort(byRecent);
    }
    return recent();
}
function isFavorite(appid) {
    try {
        return !!collectionStore.GetCollection("favorite")?.apps?.has(appid);
    }
    catch {
        return false;
    }
}
function setFavorite(appid, favorite) {
    try {
        collectionStore.SetAppsAsFavorite([appid], favorite);
        notifyCatalogChange();
    }
    catch (e) {
        console.error("[x-style-launcher] favorite failed", e);
    }
}
/** Whether another Decky plugin (by its display name) is loaded, e.g. "SteamGridDB". */
function hasDeckyPlugin(name) {
    try {
        return !!window.DeckyPluginLoader?.plugins?.some((p) => p.name === name);
    }
    catch {
        return false;
    }
}

const ACCENTS = [
    { id: "xbox", label: t.accentXbox, color: "#107C10" },
    { id: "series", label: t.accentSeries, color: "#3DB83D" },
    { id: "lime", label: t.accentLime, color: "#9BF00B" },
    { id: "blue", label: t.accentBlue, color: "#0078D4" },
    { id: "red", label: t.accentRed, color: "#E81123" },
    { id: "purple", label: t.accentPurple, color: "#8764B8" },
    { id: "orange", label: t.accentOrange, color: "#F7630C" },
    { id: "pink", label: t.accentPink, color: "#E3008C" },
    { id: "white", label: t.accentWhite, color: "#E6E6E6" },
];
const DEFAULT_SETTINGS = {
    enabled: true,
    xboxHome: true,
    palette: true,
    accent: "xbox",
    background: "art",
    heroSpace: 18,
    radius: 6,
    focus: "white",
    guide: true,
    hideShelves: false,
    font: true,
    effects: true,
    pins: [],
    rowPinned: true,
    rowInstalled: true,
    rowShortcuts: true,
    rowCollection: "",
    topRow: "recent",
    hiddenHome: [],
    apps: [],
    showNews: true,
    showAppsInGames: false,
};
function accentColor(id) {
    return (ACCENTS.find((a) => a.id === id) ?? ACCENTS[0]).color;
}
/** Fill in any keys missing from stored settings (e.g. after an update adds a new option). */
function withDefaults(stored) {
    const source = stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
    const ids = (value) => Array.isArray(value)
        ? [...new Set(value.map(Number).filter((id) => Number.isSafeInteger(id) && id > 0))]
        : [];
    const bool = (key) => typeof source[key] === "boolean" ? source[key] : DEFAULT_SETTINGS[key];
    const choice = (key, values) => values.includes(source[key]) ? source[key] : DEFAULT_SETTINGS[key];
    return {
        ...DEFAULT_SETTINGS,
        ...source,
        enabled: bool("enabled"),
        xboxHome: bool("xboxHome"),
        palette: bool("palette"),
        guide: bool("guide"),
        hideShelves: bool("hideShelves"),
        effects: bool("effects"),
        rowPinned: bool("rowPinned"),
        rowInstalled: bool("rowInstalled"),
        rowShortcuts: bool("rowShortcuts"),
        showNews: bool("showNews"),
        showAppsInGames: bool("showAppsInGames"),
        accent: choice("accent", ACCENTS.map((accent) => accent.id)),
        background: choice("background", ["art", "gradient", "dark"]),
        focus: choice("focus", ["white", "accent"]),
        topRow: typeof source.topRow === "string" && (["recent", "pinned", "installed", "favorites"].includes(source.topRow) || source.topRow.startsWith("c:"))
            ? source.topRow
            : DEFAULT_SETTINGS.topRow,
        rowCollection: typeof source.rowCollection === "string" ? source.rowCollection : DEFAULT_SETTINGS.rowCollection,
        pins: ids(source.pins),
        hiddenHome: ids(source.hiddenHome),
        apps: ids(source.apps),
        heroSpace: 18,
        radius: 6,
        font: true,
    };
}

const loadSettings = callable("get_settings");
const saveSettings = callable("set_settings");
const fetchSteamNews = callable("steam_news");
let current = DEFAULT_SETTINGS;
const listeners = new Set();
let catalogRevision = 0;
const catalogListeners = new Set();
function notify() {
    for (const fn of listeners)
        fn(current);
}
function notifyCatalogChange() {
    catalogRevision++;
    for (const fn of catalogListeners)
        fn(catalogRevision);
}
const getSettings = () => current;
/** Loads the saved settings once at plugin start. */
async function initSettings() {
    try {
        current = withDefaults(await loadSettings());
    }
    catch (e) {
        console.error("[x-style-launcher] load failed", e);
    }
    notify();
}
function updateSettings(patch) {
    current = { ...current, ...patch };
    notify();
    saveSettings(current).catch((e) => console.error("[x-style-launcher] save failed", e));
}
function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function useCatalogRevision() {
    const [revision, setRevision] = SP_REACT.useState(catalogRevision);
    SP_REACT.useEffect(() => {
        catalogListeners.add(setRevision);
        return () => catalogListeners.delete(setRevision);
    }, []);
    return revision;
}
/** The current settings, re-rendering the component when they change. */
function useSettings() {
    const [s, setS] = SP_REACT.useState(current);
    SP_REACT.useEffect(() => subscribe(setS), []);
    return s;
}
/**
 * CSS variables for the plugin's own screens, set inline on their root so the radius, accent and
 * focus settings always apply there, whether or not the theme stylesheet reached that window.
 */
function useRootVars() {
    const s = useSettings();
    return {
        "--xbd-r": `${s.radius}px`,
        "--xbd-a": accentColor(s.accent),
        "--xbd-f": s.focus === "white" ? "#FFFFFF" : accentColor(s.accent),
    };
}
const isPinned = (appid) => current.pins.includes(appid);
/** Pins or unpins a game; returns whether it is pinned now. */
function togglePin(appid) {
    const pinned = isPinned(appid);
    updateSettings({ pins: pinned ? current.pins.filter((id) => id !== appid) : [appid, ...current.pins] });
    notifyCatalogChange();
    return !pinned;
}
const isAppFlagged = (appid) => current.apps.includes(appid);
/** Adds or removes a game from the persistent Apps view. */
function toggleAppFlag(appid) {
    const flagged = isAppFlagged(appid);
    updateSettings({ apps: flagged ? current.apps.filter((id) => id !== appid) : [appid, ...current.apps] });
    notifyCatalogChange();
    return !flagged;
}
const isHidden = (appid) => current.hiddenHome.includes(appid);
/** Hides a game from Home or brings it back; returns whether it is hidden now. */
function toggleHidden(appid) {
    const hidden = isHidden(appid);
    updateSettings({ hiddenHome: hidden ? current.hiddenHome.filter((id) => id !== appid) : [...current.hiddenHome, appid] });
    notifyCatalogChange();
    return !hidden;
}

/** Runs a menu action once the menu has closed, so closing it can't undo the action. */
const afterClose = (fn) => () => window.setTimeout(fn, 0);
/**
 * SELECT on a game tile: Steam's own dropdown menu (so it gets the Guide styling too) with
 * everything you can do to that game from Home. On the game page itself, "Game info" is left out.
 */
function openGameMenu(app, anchor, onGamePage = false) {
    const shortcut = app.app_type === APP_TYPE_SHORTCUT;
    const running = runningAppId() === app.appid;
    const playable = app.installed || shortcut;
    const pinned = isPinned(app.appid);
    const hidden = isHidden(app.appid);
    const favorite = isFavorite(app.appid);
    const appFlagged = isAppFlagged(app.appid);
    const changeArt = () => {
        if (hasDeckyPlugin("SteamGridDB"))
            DFL.Navigation.Navigate(`/steamgriddb/${app.appid}`);
        else
            toaster.toast({ title: t.changeArt, body: t.needsSgdb });
    };
    DFL.showContextMenu(SP_JSX.jsxs(DFL.Menu, { label: app.display_name, children: [running ? (SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(resumeRunningApp), children: t.resume })) : playable ? (SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => launch(app)), children: t.play })) : (SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => installApp(app)), children: t.install })), !onGamePage && SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => openDetails(app)), children: t.gameInfo }), SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(changeArt), children: t.changeArt }), SP_JSX.jsx(DFL.MenuSeparator, {}), SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => togglePin(app.appid)), children: pinned ? t.unpin : t.pin }), SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => toggleAppFlag(app.appid)), children: appFlagged ? t.removeFromApps : t.addToApps }), SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => toggleHidden(app.appid)), children: hidden ? t.show : t.hide }), SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => setFavorite(app.appid, !favorite)), children: favorite ? t.removeFavorite : t.addFavorite }), SP_JSX.jsx(DFL.MenuSeparator, {}), !shortcut && (SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => DFL.Navigation.Navigate(`/library/app/${app.appid}/achievements/my`)), children: t.achievements })), SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => DFL.Navigation.Navigate(`/app/${app.appid}/properties`)), children: t.properties }), SP_JSX.jsx(DFL.MenuItem, { onSelected: afterClose(() => openSteamPage(app)), children: t.steamPage })] }), anchor);
}

const FOCUSED_CLASS = "xbd-focused";
const NATIVE_FOCUS_CLASSES = ["gpfocus", "gpfocuswithin"];
/** Room kept between a focused tile and the edge of its row or grid, in px. */
const EDGE_PAD = 48;
/** An <img> that walks through candidate URLs until one loads, then shows `fallback`. */
function Art({ sources, className, fallback }) {
    const key = sources.join("|");
    const [index, setIndex] = SP_REACT.useState(0);
    SP_REACT.useEffect(() => setIndex(0), [key]);
    if (index >= sources.length)
        return SP_JSX.jsx(SP_JSX.Fragment, { children: fallback ?? null });
    return (SP_JSX.jsx("img", { className: className, src: sources[index], loading: "lazy", draggable: false, onError: () => setIndex((i) => i + 1) }));
}
/** Scrolls `container` along one axis just enough to show `el` with some room around it. */
function keepInView(container, el, axis) {
    const c = container.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const [start, end, cStart, cEnd] = axis === "x" ? [r.left, r.right, c.left, c.right] : [r.top, r.bottom, c.top, c.bottom];
    let delta = 0;
    if (start < cStart + EDGE_PAD)
        delta = start - cStart - EDGE_PAD;
    else if (end > cEnd - EDGE_PAD)
        delta = end - cEnd + EDGE_PAD;
    if (delta)
        container.scrollBy({ [axis === "x" ? "left" : "top"]: delta, behavior: "smooth" });
}
/**
 * Steam marks the focused element with `focusClassName`; watching for that class is the one signal
 * that always arrives, whatever moved the focus. Keeps the focused tile on screen inside its row or
 * grid and runs the tile's own focus callback.
 */
function useFocusReveal(root) {
    SP_REACT.useEffect(() => {
        const el = root.current;
        if (!el)
            return;
        let frame = 0;
        let pendingTarget = null;
        const hasFocusClass = (className) => {
            const value = typeof className === "string" ? className : className?.baseVal;
            const classes = (value ?? "").split(/\s+/);
            return classes.includes(FOCUSED_CLASS) || NATIVE_FOCUS_CLASSES.some((name) => classes.includes(name));
        };
        const reveal = (target) => {
            pendingTarget = target;
            if (frame)
                return;
            frame = window.requestAnimationFrame(() => {
                frame = 0;
                const next = pendingTarget;
                pendingTarget = null;
                if (!next?.isConnected || !hasFocusClass(next.className))
                    return;
                const row = next.closest(".xbd-row");
                if (row)
                    keepInView(row, next, "x");
                const column = next.closest(".xbd-grid, .xbd-mg-side, .xbd-cards");
                if (column)
                    keepInView(column, next, "y");
                next.__xbdFocus?.();
            });
        };
        const observer = new MutationObserver((records) => {
            for (const rec of records) {
                const target = rec.target;
                if (hasFocusClass(rec.oldValue) || !hasFocusClass(target.className))
                    continue;
                reveal(target);
            }
        });
        observer.observe(el, { subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
        return () => {
            observer.disconnect();
            if (frame)
                window.cancelAnimationFrame(frame);
        };
    }, [root]);
}
/** A square Xbox tile: white focus ring, name strip on focus. */
function Tile(p) {
    const ref = SP_REACT.useRef(null);
    const onFocus = SP_REACT.useRef(p.onFocus);
    onFocus.current = p.onFocus;
    const setRef = SP_REACT.useCallback((el) => {
        ref.current = el;
        if (el)
            el.__xbdFocus = () => onFocus.current?.(el);
    }, []);
    return (SP_JSX.jsxs(DFL.Focusable, { ref: setRef, className: `xbd-tile xbd-tile-${p.size ?? "normal"} ${p.className ?? ""}`, focusClassName: FOCUSED_CLASS, noFocusRing: true, preferredFocus: p.preferredFocus, onGamepadDirection: p.onGamepadDirection, onActivate: p.onActivate, onOKActionDescription: p.okLabel, onOptionsButton: p.onOptions, onOptionsActionDescription: p.onOptions ? t.details : undefined, onSecondaryButton: p.onSecondary, onButtonDown: p.onSelect
            ? (e) => {
                if (e.detail?.button !== DFL.GamepadButton.SELECT)
                    return;
                e.stopPropagation();
                p.onSelect?.(ref.current ?? e.target);
            }
            : undefined, actionDescriptionMap: p.onSelect ? { [DFL.GamepadButton.SELECT]: t.options } : undefined, onSecondaryActionDescription: p.secondaryLabel, children: [SP_JSX.jsx("div", { className: "xbd-tile-art", children: p.children }), p.badge, SP_JSX.jsx("div", { className: "xbd-tile-name", children: p.label })] }));
}
/** X on a tile (or the pin button on the game page): pin or unpin it, with a toast saying which. */
function pinWithToast(app) {
    const pinned = togglePin(app.appid);
    toaster.toast({ title: pinned ? t.pinnedToast : t.unpinnedToast, body: app.display_name });
}
function GameTile({ app, size, preferredFocus, launchToGame, onFocus, onGamepadDirection, art = "portrait", }) {
    const running = runningAppId() === app.appid;
    const playable = app.installed || app.app_type === APP_TYPE_SHORTCUT;
    return (SP_JSX.jsx(Tile, { size: size, label: app.display_name, preferredFocus: preferredFocus, onFocus: (el) => onFocus?.(app, el), onGamepadDirection: onGamepadDirection, onActivate: () => launch(app, launchToGame ? { navigateToRunningApp: true } : undefined), onOptions: () => openDetails(app), onSecondary: () => pinWithToast(app), onSelect: (anchor) => openGameMenu(app, anchor), secondaryLabel: isPinned(app.appid) ? t.unpin : t.pin, okLabel: running ? t.resume : playable ? t.play : t.open, className: `xbd-game-tile ${playable ? "" : "xbd-not-installed"}`, badge: running ? SP_JSX.jsx("div", { className: "xbd-badge", children: t.running }) : undefined, children: SP_JSX.jsx(Art, { className: "xbd-cover", sources: art === "hero" ? [...heroUrls(app), ...portraitUrls(app)] : portraitUrls(app), fallback: SP_JSX.jsx("div", { className: "xbd-cover-text", children: app.display_name }) }) }));
}
function ActionTile({ icon, label, onActivate, onFocus, onGamepadDirection, size, accent, preferredFocus, }) {
    return (SP_JSX.jsx(Tile, { size: size, label: label, preferredFocus: preferredFocus, onActivate: onActivate, onFocus: onFocus, onGamepadDirection: onGamepadDirection, okLabel: t.open, className: accent ? "xbd-tile-accent" : "xbd-tile-action", children: SP_JSX.jsxs("div", { className: "xbd-action", children: [SP_JSX.jsx("div", { className: "xbd-action-icon", children: icon }), SP_JSX.jsx("div", { className: "xbd-action-label", children: label })] }) }));
}
/** A wide Xbox card with an icon, title and one line of description. */
function Card({ icon, title, description, accent, preferredFocus, onActivate, }) {
    return (SP_JSX.jsxs(DFL.Focusable, { className: `xbd-card ${accent ? "xbd-card-accent" : ""}`, focusClassName: FOCUSED_CLASS, noFocusRing: true, preferredFocus: preferredFocus, onActivate: onActivate, onOKActionDescription: t.open, children: [SP_JSX.jsx("div", { className: "xbd-card-icon", children: icon }), SP_JSX.jsxs("div", { className: "xbd-card-text", children: [SP_JSX.jsx("div", { className: "xbd-card-title", children: title }), description && SP_JSX.jsx("div", { className: "xbd-card-desc", children: description })] })] }));
}
/** A horizontal row of tiles; moving down into it keeps the column, like the Xbox home. */
function Row({ title, children, className = "" }) {
    return (SP_JSX.jsxs("section", { className: "xbd-section", children: [title && SP_JSX.jsx("h2", { className: "xbd-section-title", children: title }), SP_JSX.jsx(DFL.Focusable, { className: `xbd-row ${className}`, "flow-children": "row", navEntryPreferPosition: DFL.NavEntryPositionPreferences.MAINTAIN_X, children: children })] }));
}
// @decky/ui's public type omits the fallback and errorKey props supported by Steam's renderer class.
// Decky's class wrapper marker prevents other route patches from spreading this class into an invalid object type.
const SafeRendererErrorBoundary = DFL.wrapReactClass({ type: DFL.ErrorBoundary });
function SteamScreenFallback({ children }) {
    return (SP_JSX.jsx(SafeRendererErrorBoundary, { errorKey: "x-style-launcher-steam-fallback", fallback: (error) => {
            console.error("[x-style-launcher] Steam's fallback screen also crashed", error);
            return (SP_JSX.jsx("div", { role: "alert", style: { padding: "24px", color: "white" }, children: t.homeFallbackError }));
        }, children: children }));
}
/** Steam's route patcher may call route children as functions, so keep its entry point callable. */
function Fallback({ fallback, children }) {
    return (SP_JSX.jsx(SafeRendererErrorBoundary, { errorKey: "x-style-launcher-home", fallback: (error) => {
            console.error("[x-style-launcher] Xbox Home crashed, restoring Steam's", error);
            return SP_JSX.jsx(SteamScreenFallback, { children: fallback });
        }, children: children }));
}

/**
 * Repaints Steam with the Xbox Series X|S palette. Steam hardcodes its colors in thousands of
 * rules, so this edits the window's own stylesheets: Steam's blue and green become the accent
 * color and its blue-greys become neutral greys. Editing in place keeps the cascade exactly as
 * Steam wrote it and adds no CSS for the browser to parse.
 */
const COLOR_PROPS = /^(color|background-color|background-image|border-(top|right|bottom|left)-color|outline-color|box-shadow|text-shadow|fill|stroke|caret-color|text-decoration-color|--.*)$/;
const COLOR_TOKEN = /rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}\b/g;
function parse(token) {
    if (token[0] === "#") {
        let h = token.slice(1);
        if (h.length === 3 || h.length === 4)
            h = [...h].map((x) => x + x).join("");
        if (h.length !== 6 && h.length !== 8)
            return null;
        const n = parseInt(h.slice(0, 6), 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255, h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1];
    }
    const m = token.match(/[\d.]+%?/g);
    if (!m || m.length < 3)
        return null;
    const alpha = m[3] === undefined ? 1 : m[3].endsWith("%") ? parseFloat(m[3]) / 100 : parseFloat(m[3]);
    return [parseFloat(m[0]), parseFloat(m[1]), parseFloat(m[2]), alpha];
}
function toHsl([r, g, b]) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    if (max === min)
        return [0, 0, l];
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
}
function fromHsl([h, s, l]) {
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const rgba = ([r, g, b], a) => (a >= 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${+a.toFixed(3)})`);
/** Lightness Steam's main blue (#1a9fff) sits at; other blues are shifted relative to it. */
const STEAM_BLUE_L = 0.55;
/** Text drawn in the accent color must stay readable on Xbox's dark greys. */
const TEXT_PROPS = /^(color|fill|caret-color|text-decoration-color)$/;
const TEXT_MIN_L = 0.5;
function makeMapper(accentHex) {
    const accent = toHsl(parse(accentHex) ?? [16, 124, 16, 1]);
    return (token, prop) => {
        const c = parse(token);
        if (!c)
            return token;
        const [h, s, l] = toHsl(c);
        const isBlue = s >= 0.45 && h >= 185 && h <= 235;
        const isGreen = s >= 0.35 && h >= 80 && h <= 140;
        if ((isBlue || isGreen) && l >= 0.3 && l < 0.85) {
            let nl = clamp(accent[2] + (l - STEAM_BLUE_L) * 0.9, 0.22, 0.92);
            if (TEXT_PROPS.test(prop))
                nl = Math.max(nl, TEXT_MIN_L);
            return rgba(fromHsl([accent[0], accent[1], nl]), c[3]);
        }
        // Steam's slate greys and its darkest blues lean blue; the Xbox's greys are neutral.
        if ((isBlue && l < 0.3) || (s > 0.04 && s < 0.45 && h >= 185 && h <= 240))
            return rgba(fromHsl([0, 0, l]), c[3]);
        return token;
    };
}
const states = new Map();
function repaintStyle(style, map, edits) {
    for (let i = 0; i < style.length; i++) {
        const prop = style[i];
        if (!COLOR_PROPS.test(prop))
            continue;
        const value = style.getPropertyValue(prop);
        if (!value.match(COLOR_TOKEN))
            continue;
        const next = value.replace(COLOR_TOKEN, (t) => map(t, prop));
        if (next === value)
            continue;
        const priority = style.getPropertyPriority(prop);
        edits.push({ style, prop, original: value, priority });
        style.setProperty(prop, next, priority);
    }
}
function repaintRules(rules, map, edits) {
    for (let i = 0; i < rules.length; i++) {
        const rule = rules[i];
        if (rule.style)
            repaintStyle(rule.style, map, edits);
        // @media, @supports and @keyframes hold their own rules (keyframe steps have a .style too).
        if (rule.cssRules)
            repaintRules(rule.cssRules, map, edits);
    }
}
/**
 * Repaints a window's stylesheets in place: no copy of Steam's CSS is added, the existing
 * declarations get their colors swapped. Only sheets not seen before are walked, so calling this
 * on every keepalive tick costs one length check unless Steam loaded a new sheet.
 */
function repaint(doc, accentHex, skip) {
    let st = states.get(doc);
    if (st && st.accent !== accentHex) {
        restore(doc);
        st = undefined;
    }
    if (st && st.sheetCount === doc.styleSheets.length)
        return;
    if (!st) {
        st = { accent: accentHex, sheetCount: 0, done: new WeakSet(), edits: [] };
        states.set(doc, st);
    }
    const map = makeMapper(accentHex);
    for (const sheet of Array.from(doc.styleSheets)) {
        if (st.done.has(sheet) || (skip && sheet.ownerNode === skip))
            continue;
        st.done.add(sheet);
        try {
            repaintRules(sheet.cssRules, map, st.edits);
        }
        catch {
            // Cross-origin sheet; its rules can't be read.
        }
    }
    st.sheetCount = doc.styleSheets.length;
}
/** Puts back every color the repaint changed in this window. */
function restore(doc) {
    const st = states.get(doc);
    if (!st)
        return;
    for (const e of st.edits) {
        try {
            e.style.setProperty(e.prop, e.original, e.priority);
        }
        catch {
            // The sheet is gone (window closed or Steam replaced it); nothing to put back.
        }
    }
    states.delete(doc);
}
function restoreAll() {
    for (const doc of [...states.keys()])
        restore(doc);
}
/** Forgets windows Steam has closed, so their stylesheets can be freed. */
function prune() {
    for (const doc of [...states.keys()])
        if (!doc.defaultView)
            states.delete(doc);
}

const STYLE_ID = "x-style-launcher-theme";
/** Game Mode windows to style: the main UI, Quick Access and the Steam menu. Desktop windows are left alone. */
const POPUP_NAME = /^(SP(?! Desktop)|QuickAccess|MainMenu)/;
/** Titles of the Steam menu and Quick Access windows (e.g. "MainMenu_uid2"). */
const NAV_WINDOW_TITLE = /^(MainMenu|QuickAccess)_/;
const KEEPALIVE_MS = 2000;
let css = "";
/** Accent color for the Xbox repaint of Steam's own colors, or null to leave them alone. */
let paletteAccent = null;
let timer;
function targetDocuments() {
    const docs = new Set();
    try {
        const sp = DFL.findSP();
        if (sp?.document)
            docs.add(sp.document);
    }
    catch {
        // findSP throws while Game Mode's main window doesn't exist yet.
    }
    try {
        const popups = window.g_PopupManager?.m_mapPopups;
        popups?.forEach((popup, name) => {
            const doc = popup?.m_popup?.document;
            if (doc && POPUP_NAME.test(name))
                docs.add(doc);
        });
    }
    catch {
        // Popup manager internals changed; the main window above is still covered.
    }
    try {
        // In Game Mode the Steam menu and Quick Access are separate browser windows that never show up
        // in the popup manager; the controller navigation manager is where Steam keeps them.
        const nav = window.SteamUIStore?.m_GamepadNavigationManager ?? window.FocusNavController;
        for (const ctx of nav?.m_rgAllContexts ?? []) {
            for (const tree of ctx?.m_rgGamepadNavigationTrees ?? []) {
                const doc = tree?.m_window?.document;
                if (doc && NAV_WINDOW_TITLE.test(doc.title))
                    docs.add(doc);
            }
        }
    }
    catch {
        // Navigation internals changed; the windows found above are still covered.
    }
    return [...docs];
}
/** Puts the theme in every target window (re-adding it to windows Steam recreated) and repaints new Steam sheets. */
function sync() {
    for (const doc of targetDocuments()) {
        if (!doc.head)
            continue;
        let el = doc.getElementById(STYLE_ID);
        if (!el) {
            el = doc.createElement("style");
            el.id = STYLE_ID;
            doc.head.appendChild(el);
        }
        if (el.textContent !== css)
            el.textContent = css;
        if (paletteAccent)
            repaint(doc, paletteAccent, el);
        else
            restore(doc);
    }
    prune();
}
function applyCss(next, accent) {
    css = next;
    paletteAccent = accent;
    sync();
    if (timer === undefined)
        timer = window.setInterval(sync, KEEPALIVE_MS);
}
function removeCss() {
    if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
    }
    css = "";
    paletteAccent = null;
    restoreAll();
    for (const doc of targetDocuments())
        doc.getElementById(STYLE_ID)?.remove();
}

// THIS FILE IS AUTO GENERATED
function MdStar (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"},"child":[]}]})(props);
}function MdSportsEsports (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"m21.58 16.09-1.09-7.66A3.996 3.996 0 0 0 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91M11 11H9v2H8v-2H6v-1h2V8h1v2h2zm4-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1"},"child":[]}]})(props);
}function MdPublic (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39"},"child":[]}]})(props);
}function MdGroup (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"},"child":[]}]})(props);
}function MdEmojiEvents (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2M5 8V7h2v3.82C5.84 10.4 5 9.3 5 8m14 0c0 1.3-.84 2.4-2 2.82V7h2z"},"child":[]}]})(props);
}function MdApps (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M4 8h4V4H4zm6 12h4v-4h-4zm-6 0h4v-4H4zm0-6h4v-4H4zm6 0h4v-4h-4zm6-10v4h4V4zm-6 4h4V4h-4zm6 6h4v-4h-4zm0 6h4v-4h-4z"},"child":[]}]})(props);
}function MdLocalOffer (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"m21.41 11.58-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42M5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7"},"child":[]}]})(props);
}function MdTune (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M3 17v2h6v-2zM3 5v2h10V5zm10 16v-2h8v-2h-8v-2h-2v6zM7 9v2H3v2h4v2h2V9zm14 4v-2H11v2zm-6-4h2V7h4V5h-4V3h-2z"},"child":[]}]})(props);
}function MdPhotoLibrary (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2m-11-4 2.03 2.71L16 11l4 5H8zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6z"},"child":[]}]})(props);
}function MdFolder (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8z"},"child":[]}]})(props);
}function MdDownload (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M5 20h14v-2H5zM19 9h-4V3H9v6H5l7 7z"},"child":[]}]})(props);
}function MdComputer (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2zM4 6h16v10H4z"},"child":[]}]})(props);
}function MdSort (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M3 18h6v-2H3zM3 6v2h18V6zm0 7h12v-2H3z"},"child":[]}]})(props);
}function MdPushPin (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"fillRule":"evenodd","d":"M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3"},"child":[]}]})(props);
}function MdMail (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"},"child":[]}]})(props);
}function MdChat (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2M6 9h12v2H6zm8 5H6v-2h8zm4-6H6V6h12z"},"child":[]}]})(props);
}function MdPlayArrow (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M8 5v14l11-7z"},"child":[]}]})(props);
}function MdVisibilityOff (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0zm0 0h24v24H0zm0 0h24v24H0zm0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7M2 4.27l2.28 2.28.46.46A11.8 11.8 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2m4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3z"},"child":[]}]})(props);
}function MdStore (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M20 4H4v2h16zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6zm-9 4H6v-4h6z"},"child":[]}]})(props);
}function MdSettings (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"},"child":[]}]})(props);
}function MdSearch (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14"},"child":[]}]})(props);
}function MdPowerSettingsNew (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M13 3h-2v10h2zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7A6.995 6.995 0 0 1 7.58 6.58L6.17 5.17A8.93 8.93 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83"},"child":[]}]})(props);
}function MdFavorite (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"},"child":[]}]})(props);
}function MdCheckCircle (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8z"},"child":[]}]})(props);
}function MdOutlinePushPin (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24"},"child":[{"tag":"path","attr":{"fill":"none","d":"M0 0h24v24H0z"},"child":[]},{"tag":"path","attr":{"d":"M14 4v5c0 1.12.37 2.16 1 3H9c.65-.86 1-1.9 1-3V4zm3-2H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3V4h1c.55 0 1-.45 1-1s-.45-1-1-1"},"child":[]}]})(props);
}

/**
 * Styles for the plugin's own screens (tab bar, home, "Meus jogos e apps", card tabs). Sizes are in vh so the
 * layout holds on the Deck screen (800px tall) and when docked. Colors come from the theme's
 * --xbd-* variables, with Xbox defaults if the theme stylesheet isn't there.
 */
const XBOX_CSS = `
.xbd-root {
  /* Not --r / --a / --f: Steam registers --r as an <angle>, which silently turned every radius into 0. */
  --xbd-a: var(--xbd-accent, #107C10);
  --xbd-f: var(--xbd-focus, #FFFFFF);
  --xbd-r: var(--xbd-radius, 6px);
  position: absolute; top: 0; left: 0; width: 100%; height: 100vh;
  overflow: hidden; color: #fff; background: #0b0b0b;
  font-family: "Segoe UI", "Selawik", "Noto Sans", sans-serif;
}
.xbd-root * { box-sizing: border-box; }
.xbd-root:not(.xbd-tab-home) {
  background: radial-gradient(ellipse at 10% -20%, color-mix(in srgb, var(--xbd-a) 30%, #0b0b0b) 0%, #0b0b0b 60%);
}
.xbd-content { position: absolute; inset: 0; }
.xbd-page { position: absolute; top: calc(46px + 7vh); left: 0; right: 0; bottom: 0; }

/* ---------- top tab bar (LB / RB) ---------- */
.xbd-tabbar {
  position: absolute; top: 46px; left: 4vw; z-index: 4;
  display: flex; align-items: center; gap: 3vh; font-size: 2.3vh;
}
.xbd-tab {
  padding: 0.6vh 0; font-weight: 600; color: rgba(255,255,255,0.62);
  border-bottom: 3px solid transparent; text-shadow: 0 1px 4px rgba(0,0,0,0.7);
  transition: color 150ms ease, border-color 150ms ease;
}
.xbd-tab-active { color: #fff; border-bottom-color: var(--xbd-a); }
.xbd-bumper {
  padding: 0.2vh 0.9vh; border: 1px solid rgba(255,255,255,0.55); border-radius: 999px;
  font-size: 1.4vh; font-weight: 700; opacity: 0.8;
}

/* ---------- background art ---------- */
.xbd-backdrop { position: absolute; inset: 0; }
.xbd-backdrop-default-art { background: radial-gradient(ellipse at 10% -20%, color-mix(in srgb, var(--xbd-a) 30%, #0b0b0b) 0%, #0b0b0b 60%); }
.xbd-backdrop-default-gradient { background: radial-gradient(ellipse at 15% -10%, color-mix(in srgb, var(--xbd-a) 55%, #000) 0%, color-mix(in srgb, var(--xbd-a) 18%, #050505) 40%, #050505 80%); }
.xbd-backdrop-default-dark { background: #0e0e0e; }
/* Dimming with a black layer's opacity is composited; a blur filter on a full-screen image is not. */
.xbd-backdrop::after {
  content: ""; position: absolute; inset: 0; background: #080808;
  opacity: 0; transition: opacity 300ms ease;
}
.xbd-backdrop.xbd-dim::after { opacity: 0.7; }
.xbd-backdrop-img {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; object-position: center top;
  animation: xbd-fade 500ms ease both;
}
.xbd-backdrop-shade {
  position: absolute; inset: 0;
  background:
    linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 12%, rgba(0,0,0,0) 45%, rgba(8,8,8,0.78) 70%, #080808 100%),
    linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 45%);
}
@keyframes xbd-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes xbd-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

/* ---------- home ---------- */
.xbd-scroller {
  position: absolute; inset: 0; z-index: 2;
  overflow-x: hidden; overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-y: contain;
}
.xbd-hero-space { position: relative; height: 40vh; transition: height 260ms ease; }
.xbd-hero-space.xbd-hero-empty { height: calc(46px + 7vh); }
.xbd-hero-space.xbd-hero-action { height: calc(46px + 7vh); }
.xbd-hero-empty + .xbd-section { margin-top: 0 !important; }
.xbd-info { position: absolute; left: 4vw; bottom: 1.5vh; max-width: 48vw; animation: xbd-rise 350ms ease both; }
.xbd-info-content { height: 20vh; display: flex; flex-direction: column; justify-content: flex-end; }
.xbd-hero-empty .xbd-info-content { height: 0; }
.xbd-hero-action .xbd-info-content { height: 0; }
.xbd-hero-action + .xbd-section { margin-top: 5vh !important; }
.xbd-info-logo {
  display: block; max-width: 34vw; max-height: 15vh;
  object-fit: contain; object-position: left bottom;
}
.xbd-info-title { font-size: 5vh; font-weight: 700; line-height: 1.1; text-shadow: 0 2px 10px rgba(0,0,0,0.75); }
.xbd-info-sub { margin-top: 1vh; font-size: 2vh; opacity: 0.85; text-shadow: 0 1px 4px rgba(0,0,0,0.8); }
.xbd-section { margin-top: 1.5vh; }
.xbd-tab-home .xbd-section:first-of-type { margin-top: 5vh; transition: margin-top 260ms ease; }
.xbd-tab-home .xbd-section:first-of-type .xbd-row { min-height: calc(30vh + 3.4vh); }
.xbd-section-title { margin: 0 0 0 4vw; font-size: 2.4vh; font-weight: 600; }
.xbd-row {
  display: flex; align-items: flex-end; gap: 1.6vh;
  flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  padding: 1.6vh 4vw 1.8vh; scroll-padding: 0 4vw;
}
.xbd-row::-webkit-scrollbar { display: none; }
.xbd-news-section { margin-top: 2vh; }
.xbd-news-row { align-items: stretch; min-height: 19vh; }
.xbd-news-card {
  position: relative; flex: 0 0 38vh; min-height: 18vh; overflow: hidden;
  border-radius: var(--xbd-r); background: #1e1e1e;
  transition: transform 150ms ease, box-shadow 150ms ease;
}
.xbd-news-card.xbd-focused, .xbd-news-card.gpfocus, .xbd-news-card.gpfocuswithin,
.xbd-news-card:focus, .xbd-news-card:focus-visible {
  z-index: 1; transform: scale(1.03);
  box-shadow: 0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px var(--xbd-f), 0 6px 16px rgba(0,0,0,0.5);
}
.xbd-news-art, .xbd-news-art-fallback {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
}
.xbd-news-art-fallback {
  display: flex; align-items: center; justify-content: center; padding: 2vh;
  text-align: center; font-size: 2.2vh; font-weight: 700;
  background: linear-gradient(135deg, #2c2c2c, #181818);
}
.xbd-news-shade {
  position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.08), rgba(0,0,0,0.9));
}
.xbd-news-content {
  position: absolute; inset: auto 0 0; padding: 1.6vh;
}
.xbd-news-source {
  margin-bottom: 0.6vh; color: rgba(255,255,255,0.72);
  font-size: 1.45vh; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.xbd-news-title {
  font-size: 2.15vh; font-weight: 700; line-height: 1.15;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden;
}
.xbd-news-summary {
  margin-top: 0.7vh; color: rgba(255,255,255,0.82);
  font-size: 1.55vh; line-height: 1.25;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden;
}
.xbd-news-status {
  display: flex; align-items: center; min-height: 15vh; padding: 0 4vw;
  color: rgba(255,255,255,0.72); font-size: 1.9vh;
}
.xbd-bottom-space { height: 40vh; }

/* ---------- tiles ---------- */
.xbd-tile {
  position: relative; flex: 0 0 auto; border-radius: var(--xbd-r); background: #1e1e1e;
  transition: transform 150ms ease, box-shadow 150ms ease;
}
.xbd-tile-big { width: 30vh; height: 30vh; }
.xbd-tile-normal { width: 22vh; height: 22vh; }
.xbd-tile-small { width: 17vh; height: 17vh; }
.xbd-tab-home .xbd-game-tile.xbd-tile-normal.xbd-focused { width: 30vh; height: 30vh; }
.xbd-tab-home .xbd-game-tile.xbd-tile-small.xbd-focused { width: 22vh; height: 22vh; }
.xbd-tile-art { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; }
.xbd-cover { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }
.xbd-cover-text {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  padding: 1.4vh; text-align: center; font-size: 2.1vh; font-weight: 600;
  background: linear-gradient(135deg, #2c2c2c, #181818);
}
.xbd-tile.xbd-focused, .xbd-tile.gpfocus, .xbd-tile.gpfocuswithin, .xbd-tile:focus, .xbd-tile:focus-visible {
  z-index: 1; transform: scale(1.05);
  box-shadow: 0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px var(--xbd-f), 0 6px 16px rgba(0,0,0,0.5);
}
.xbd-tile-name {
  position: absolute; left: 0; right: 0; bottom: 0; padding: 2.6vh 1vh 0.9vh;
  font-size: 1.8vh; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  border-radius: 0 0 var(--xbd-r) var(--xbd-r); background: linear-gradient(transparent, rgba(0,0,0,0.88));
  opacity: 0; transition: opacity 150ms ease;
}
.xbd-tile.xbd-focused .xbd-tile-name, .xbd-tile.gpfocus .xbd-tile-name, .xbd-tile.gpfocuswithin .xbd-tile-name, .xbd-tile:focus .xbd-tile-name, .xbd-tile:focus-visible .xbd-tile-name { opacity: 1; }
.xbd-tile-action .xbd-tile-name, .xbd-tile-accent .xbd-tile-name { display: none; }
.xbd-not-installed .xbd-cover { opacity: 0.6; }
.xbd-badge {
  position: absolute; top: 0.8vh; left: 0.8vh; padding: 0.3vh 0.8vh; border-radius: 3px;
  background: var(--xbd-a); font-size: 1.5vh; font-weight: 600;
}
.xbd-action {
  position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between;
  padding: 1.6vh; background: rgba(44,44,44,0.94);
}
.xbd-tile-accent .xbd-action { background: var(--xbd-a); }
.xbd-tile-action.xbd-focused .xbd-action, .xbd-tile-action.gpfocus .xbd-action, .xbd-tile-action.gpfocuswithin .xbd-action, .xbd-tile-action:focus .xbd-action, .xbd-tile-action:focus-visible .xbd-action { background: rgba(74,74,74,0.95); }
.xbd-action-icon { font-size: 5vh; line-height: 1; }
.xbd-action-icon svg { display: block; }
.xbd-action-label { font-size: 1.9vh; font-weight: 600; line-height: 1.2; }

/* ---------- Meus jogos e apps ---------- */
.xbd-mg-body { display: flex; }
.xbd-mg-side {
  flex: 0 0 auto; width: 26vw; max-width: 300px; padding: 0.6vh 1.6vw 2vh 4vw;
  display: flex; flex-direction: column; gap: 0.5vh; overflow: hidden;
}
.xbd-side-item {
  flex: 0 0 auto; display: flex; align-items: center; gap: 1.4vh; padding: 1.1vh 1.4vh;
  border-radius: var(--xbd-r); font-size: 2vh; color: rgba(255,255,255,0.8);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.xbd-side-item.xbd-active { color: #fff; background: rgba(255,255,255,0.08); box-shadow: inset 3px 0 0 var(--xbd-a); }
.xbd-side-item.xbd-focused, .xbd-side-item.gpfocus, .xbd-side-item.gpfocuswithin, .xbd-side-item:focus, .xbd-side-item:focus-visible { background: #fff; color: #000; }
.xbd-side-icon { display: flex; font-size: 2.6vh; }
.xbd-side-sep { flex: 0 0 auto; height: 1px; margin: 1vh 0; background: rgba(255,255,255,0.12); }
.xbd-mg-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.xbd-mg-head { padding: 0 0 0.6vh 1.2vh; font-size: 2.2vh; font-weight: 600; }
.xbd-mg-count { margin-left: 0.6vh; font-weight: 400; opacity: 0.6; }
.xbd-mg-empty { padding: 2vh 1.2vh; font-size: 2vh; opacity: 0.6; }
.xbd-grid {
  flex: 1; min-height: 0; overflow-x: hidden; overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-y: contain;
  display: grid; grid-template-columns: repeat(auto-fill, 17vh); gap: 1.8vh; align-content: start;
  padding: 1.2vh 1.2vh 30vh; scroll-padding: 2vh 0;
}

/* ---------- card tabs (Loja, Comunidade, Sistema) ---------- */
.xbd-cards {
  display: grid; grid-template-columns: repeat(auto-fill, 38vh); gap: 2vh; align-content: start;
  padding: 1.6vh 4vw 30vh; overflow: hidden;
}
.xbd-card {
  height: 19vh; padding: 2vh; border-radius: var(--xbd-r);
  display: flex; flex-direction: column; justify-content: space-between;
  background: rgba(44,44,44,0.9); transition: transform 150ms ease, box-shadow 150ms ease;
}
.xbd-card-accent { background: var(--xbd-a); }
.xbd-card.xbd-focused, .xbd-card.gpfocus, .xbd-card.gpfocuswithin, .xbd-card:focus, .xbd-card:focus-visible {
  transform: scale(1.03);
  box-shadow: 0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px var(--xbd-f), 0 6px 16px rgba(0,0,0,0.5);
}
.xbd-card-icon { font-size: 5vh; line-height: 1; }
.xbd-card-icon svg { display: block; }
.xbd-card-title { font-size: 2.4vh; font-weight: 600; }
.xbd-card-desc { margin-top: 0.4vh; font-size: 1.7vh; opacity: 0.75; }

/* ---------- game page (Xbox game hub) ---------- */
.xbd-gp-shade {
  position: absolute; inset: 0;
  background:
    linear-gradient(90deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.55) 42%, rgba(8,8,8,0.05) 72%),
    linear-gradient(to top, #080808 0%, rgba(8,8,8,0.65) 34%, rgba(8,8,8,0) 62%);
}
.xbd-gp-body {
  position: absolute; inset: 0; z-index: 2; padding: 0 5vw 9vh;
  display: flex; flex-direction: column; justify-content: flex-end;
}
.xbd-gp-head { max-width: 52vw; animation: xbd-rise 350ms ease both; }
.xbd-gp-logo { display: block; max-width: 36vw; max-height: 18vh; object-fit: contain; object-position: left bottom; }
.xbd-gp-title { font-size: 6vh; font-weight: 700; line-height: 1.05; text-shadow: 0 2px 10px rgba(0,0,0,0.7); }
.xbd-gp-sub { margin-top: 1.4vh; font-size: 2.1vh; opacity: 0.9; }
.xbd-gp-badges { display: flex; flex-wrap: wrap; gap: 1vh; margin-top: 1.4vh; }
.xbd-gp-badge {
  display: inline-flex; align-items: center; gap: 0.6vh; padding: 0.5vh 1.2vh; border-radius: 999px;
  background: rgba(255,255,255,0.12); font-size: 1.7vh; font-weight: 600;
}
.xbd-gp-badge svg { font-size: 2vh; }
.xbd-gp-badge-accent { background: var(--xbd-a); }
.xbd-gp-deck-verified svg { color: #6cd25c; }
.xbd-gp-deck-playable svg { color: #ffc82c; }
.xbd-gp-deck-unsupported svg { color: #9a9a9a; }

.xbd-gp-actions { display: flex; gap: 1.6vh; margin-top: 3vh; }
.xbd-gp-play, .xbd-gp-more {
  height: 7vh; border-radius: var(--xbd-r); display: flex; align-items: center; justify-content: center;
  transition: transform 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}
.xbd-gp-play {
  min-width: 32vh; padding: 0 3vh; gap: 1.2vh; background: var(--xbd-a);
  font-size: 2.6vh; font-weight: 700;
}
.xbd-gp-play svg { font-size: 3.6vh; }
.xbd-gp-more { width: 7vh; background: rgba(255,255,255,0.14); font-size: 3vh; }
.xbd-gp-play.xbd-focused, .xbd-gp-more.xbd-focused {
  background: #fff; color: #000; transform: scale(1.04);
  box-shadow: 0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px var(--xbd-f), 0 6px 16px rgba(0,0,0,0.5);
}

.xbd-gp-cards { margin: 1.4vh -0.8vh 0; padding: 1.6vh 0.8vh; gap: 1.6vh; align-items: stretch; }
.xbd-gp-card {
  position: relative; flex: 0 0 auto; width: 25vh; height: 15vh; padding: 1.6vh;
  display: flex; flex-direction: column; border-radius: var(--xbd-r);
  background: rgba(32,32,32,0.88); transition: transform 150ms ease, box-shadow 150ms ease;
}
.xbd-gp-card.xbd-focused {
  transform: scale(1.04);
  box-shadow: 0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px var(--xbd-f), 0 6px 16px rgba(0,0,0,0.5);
}
.xbd-gp-card-icon { font-size: 3.6vh; line-height: 1; }
.xbd-gp-card-icon svg { display: block; }
.xbd-gp-card-title { margin-top: auto; font-size: 2vh; font-weight: 600; }
.xbd-gp-card-desc { margin-top: 0.3vh; font-size: 1.6vh; opacity: 0.75; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.xbd-gp-progress { height: 0.6vh; margin-top: 0.8vh; border-radius: 999px; background: rgba(255,255,255,0.15); overflow: hidden; }
.xbd-gp-progress > div { height: 100%; background: var(--xbd-a); }

.xbd-gp-about {
  position: absolute; top: 56px; right: 5vw; z-index: 2; width: 30vw; max-height: 46vh; padding: 2.4vh;
  border-radius: calc(var(--xbd-r) * 2); background: rgba(12,12,12,0.74); overflow: hidden;
  animation: xbd-fade 400ms ease both;
}
.xbd-gp-about-title { font-size: 2.2vh; font-weight: 700; }
.xbd-gp-about p {
  margin: 1vh 0 0; font-size: 1.8vh; line-height: 1.45; opacity: 0.88;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 9; overflow: hidden;
}
.xbd-gp-about-meta { margin-top: 1.2vh; font-size: 1.7vh; opacity: 0.8; }

.xbd-gp-pinned { background: var(--xbd-a); }
/* ---------- Customize Home ---------- */
.xbd-customize {
  background: radial-gradient(ellipse at 10% -20%, color-mix(in srgb, var(--xbd-a) 30%, #0b0b0b) 0%, #0b0b0b 60%);
}
.xbd-cz-head { position: absolute; top: 48px; left: 4vw; right: 4vw; }
.xbd-cz-title { font-size: 3.4vh; font-weight: 600; }
.xbd-cz-hint { margin-top: 0.6vh; font-size: 1.9vh; opacity: 0.75; }
.xbd-cz-body { position: absolute; top: calc(48px + 10vh); left: calc(4vw - 1.2vh); right: 4vw; bottom: 0; display: flex; flex-direction: column; }
.xbd-customize .xbd-tile-name { opacity: 1; }
.xbd-tile-hidden .xbd-cover { opacity: 0.28; }
.xbd-cz-state {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  font-size: 5vh; pointer-events: none; text-shadow: 0 2px 8px rgba(0,0,0,0.8);
}
.xbd-cz-pin { align-items: flex-start; justify-content: flex-end; padding: 1vh; font-size: 2.6vh; color: var(--xbd-a); }
.xbd-badge-muted { background: rgba(0,0,0,0.75); }
`;

function deckBadge(category) {
    if (category === 3)
        return { label: t.deckVerified, kind: "verified" };
    if (category === 2)
        return { label: t.deckPlayable, kind: "playable" };
    if (category === 1)
        return { label: t.deckUnsupported, kind: "unsupported" };
    return undefined;
}
function ActionCard({ icon, title, description, progress, onActivate, }) {
    return (SP_JSX.jsxs(DFL.Focusable, { className: "xbd-gp-card", focusClassName: FOCUSED_CLASS, noFocusRing: true, onActivate: onActivate, onOKActionDescription: t.open, children: [SP_JSX.jsx("div", { className: "xbd-gp-card-icon", children: icon }), SP_JSX.jsx("div", { className: "xbd-gp-card-title", children: title }), SP_JSX.jsx("div", { className: "xbd-gp-card-desc", children: description }), progress !== undefined && (SP_JSX.jsx("div", { className: "xbd-gp-progress", children: SP_JSX.jsx("div", { style: { width: `${Math.round(progress * 100)}%` } }) }))] }));
}
function GameHub({ app }) {
    const root = SP_REACT.useRef(null);
    const [details, setDetails] = SP_REACT.useState();
    useFocusReveal(root);
    const pinned = useSettings().pins.includes(app.appid);
    const rootVars = useRootVars();
    SP_REACT.useEffect(() => {
        let alive = true;
        loadGameDetails(app.appid).then((d) => {
            if (alive)
                setDetails(d);
        });
        return () => {
            alive = false;
        };
    }, [app.appid]);
    const shortcut = app.app_type === APP_TYPE_SHORTCUT;
    const running = runningAppId() === app.appid;
    const playable = app.installed || shortcut;
    const deck = deckBadge(app.steam_deck_compat_category);
    const size = app.installed ? formatSize(app.size_on_disk) : undefined;
    const sub = [lastPlayedText(app), playtimeText(app)].filter(Boolean).join("  ·  ");
    const total = details?.totalAchievements ?? 0;
    const got = details?.achieved ?? 0;
    const primary = running
        ? { label: t.resume, icon: SP_JSX.jsx(MdPlayArrow, {}), go: resumeRunningApp }
        : playable
            ? { label: t.play, icon: SP_JSX.jsx(MdPlayArrow, {}), go: () => launch(app) }
            : { label: t.install, icon: SP_JSX.jsx(MdDownload, {}), go: () => installApp(app) };
    return (SP_JSX.jsxs("div", { className: "xbd-root xbd-game", ref: root, style: rootVars, children: [SP_JSX.jsx("style", { children: XBOX_CSS }), SP_JSX.jsxs("div", { className: "xbd-backdrop", children: [SP_JSX.jsx(Art, { className: "xbd-backdrop-img", sources: heroUrls(app) }), SP_JSX.jsx("div", { className: "xbd-gp-shade" })] }), SP_JSX.jsxs(DFL.Focusable, { className: "xbd-gp-body", "flow-children": "column", onCancelButton: () => DFL.Navigation.NavigateBack(), onButtonDown: (e) => {
                    if (e.detail?.button === DFL.GamepadButton.SELECT)
                        openGameMenu(app, e.target ?? undefined, true);
                }, actionDescriptionMap: { [DFL.GamepadButton.SELECT]: t.options }, children: [SP_JSX.jsxs("div", { className: "xbd-gp-head", children: [SP_JSX.jsx(Art, { className: "xbd-gp-logo", sources: logoUrls(app), fallback: SP_JSX.jsx("div", { className: "xbd-gp-title", children: app.display_name }) }), sub && SP_JSX.jsx("div", { className: "xbd-gp-sub", children: sub }), SP_JSX.jsxs("div", { className: "xbd-gp-badges", children: [running && SP_JSX.jsx("span", { className: "xbd-gp-badge xbd-gp-badge-accent", children: t.running }), deck && (SP_JSX.jsxs("span", { className: `xbd-gp-badge xbd-gp-deck-${deck.kind}`, children: [SP_JSX.jsx(MdCheckCircle, {}), " Steam Deck \u00B7 ", deck.label] })), !!app.metacritic_score && SP_JSX.jsxs("span", { className: "xbd-gp-badge", children: ["Metacritic ", app.metacritic_score] }), size && SP_JSX.jsx("span", { className: "xbd-gp-badge", children: t.onDisk(size) })] })] }), SP_JSX.jsxs(DFL.Focusable, { className: "xbd-gp-actions", "flow-children": "row", children: [SP_JSX.jsxs(DFL.Focusable, { className: "xbd-gp-play", focusClassName: FOCUSED_CLASS, noFocusRing: true, preferredFocus: true, onActivate: primary.go, onOKActionDescription: primary.label, children: [primary.icon, SP_JSX.jsx("span", { children: primary.label })] }), SP_JSX.jsx(DFL.Focusable, { className: `xbd-gp-more ${pinned ? "xbd-gp-pinned" : ""}`, focusClassName: FOCUSED_CLASS, noFocusRing: true, onActivate: () => pinWithToast(app), onOKActionDescription: pinned ? t.unpin : t.pin, children: pinned ? SP_JSX.jsx(MdPushPin, {}) : SP_JSX.jsx(MdOutlinePushPin, {}) }), SP_JSX.jsx(DFL.Focusable, { className: "xbd-gp-more", focusClassName: FOCUSED_CLASS, noFocusRing: true, onActivate: () => openSteamPage(app), onOKActionDescription: t.steamPage, children: SP_JSX.jsx(FaSteam, {}) })] }), SP_JSX.jsxs(DFL.Focusable, { className: "xbd-row xbd-gp-cards", "flow-children": "row", children: [!shortcut && (SP_JSX.jsx(ActionCard, { icon: SP_JSX.jsx(MdEmojiEvents, {}), title: t.achievements, description: total ? t.achievementsCount(got, total) : t.achievementsNone, progress: total ? got / total : undefined, onActivate: () => DFL.Navigation.Navigate(`/library/app/${app.appid}/achievements/my`) })), SP_JSX.jsx(ActionCard, { icon: SP_JSX.jsx(MdTune, {}), title: t.manageGame, description: t.manageGameDesc, onActivate: () => DFL.Navigation.Navigate(`/app/${app.appid}/properties`) }), SP_JSX.jsx(ActionCard, { icon: SP_JSX.jsx(MdSportsEsports, {}), title: t.controller, description: t.controllerDesc, onActivate: () => DFL.Navigation.Navigate(`/app/${app.appid}/controllerconfigurator`) }), !shortcut && (SP_JSX.jsx(ActionCard, { icon: SP_JSX.jsx(MdStore, {}), title: t.storePage, description: t.storePageDesc, onActivate: () => openStore(`app/${app.appid}`) })), SP_JSX.jsx(ActionCard, { icon: SP_JSX.jsx(FaSteam, {}), title: t.steamPage, description: t.steamPageDesc, onActivate: () => openSteamPage(app) })] })] }), (details?.description || details?.developer) && (SP_JSX.jsxs("aside", { className: "xbd-gp-about", children: [SP_JSX.jsx("div", { className: "xbd-gp-about-title", children: t.about }), details.description && SP_JSX.jsx("p", { children: details.description }), details.developer && (SP_JSX.jsxs("div", { className: "xbd-gp-about-meta", children: [t.developer, ": ", SP_JSX.jsx("b", { children: details.developer })] }))] }))] }));
}
/** Route component for /x-style-launcher/game/:appid. */
function GamePage() {
    const { appid } = DFL.useParams();
    const app = SP_REACT.useMemo(() => appById(Number(appid)), [appid]);
    SP_REACT.useEffect(() => {
        // Unknown id (e.g. removed from the library): Steam's own page knows how to say so.
        if (!app)
            DFL.Navigation.Navigate(`/library/app/${appid}`);
    }, [app, appid]);
    return app ? SP_JSX.jsx(GameHub, { app: app }, app.appid) : null;
}
/** Renders the game hub without depending on React Router context. */
function GamePageForApp({ appid }) {
    const app = SP_REACT.useMemo(() => appById(appid), [appid]);
    return app ? SP_JSX.jsx(GameHub, { app: app }, app.appid) : null;
}

const MAIN_ROW_CANDIDATES = 30;
const INSTALLED_CANDIDATES = 20;
function EditTile({ app, hidden, pinned, preferredFocus }) {
    return (SP_JSX.jsxs(Tile, { size: "small", label: app.display_name, preferredFocus: preferredFocus, className: hidden ? "xbd-tile-hidden" : "", onActivate: () => toggleHidden(app.appid), okLabel: hidden ? t.show : t.hide, onSecondary: () => togglePin(app.appid), secondaryLabel: pinned ? t.unpin : t.pin, badge: (hidden || pinned) && (SP_JSX.jsx("div", { className: `xbd-badge ${hidden ? "xbd-badge-muted" : ""}`, children: hidden ? t.hiddenBadge : t.pinnedBadge })), children: [SP_JSX.jsx(Art, { className: "xbd-cover", sources: portraitUrls(app), fallback: SP_JSX.jsx("div", { className: "xbd-cover-text", children: app.display_name }) }), hidden && (SP_JSX.jsx("div", { className: "xbd-cz-state", children: SP_JSX.jsx(MdVisibilityOff, {}) })), pinned && !hidden && (SP_JSX.jsx("div", { className: "xbd-cz-state xbd-cz-pin", children: SP_JSX.jsx(MdPushPin, {}) }))] }));
}
/** Route page: every game that can show on Home, with A to hide/show and X to pin/unpin. */
function CustomizeHome() {
    const settings = useSettings();
    const rootVars = useRootVars();
    const root = SP_REACT.useRef(null);
    useFocusReveal(root);
    // Built once per visit so tiles don't jump around while you toggle them.
    const games = SP_REACT.useMemo(() => {
        const seen = new Set();
        const out = [];
        const add = (apps) => {
            for (const a of apps) {
                if (a && !seen.has(a.appid)) {
                    seen.add(a.appid);
                    out.push(a);
                }
            }
        };
        add(topRowApps(settings.topRow, settings.pins, !settings.showAppsInGames).slice(0, MAIN_ROW_CANDIDATES));
        add(settings.pins.map(appById));
        add(installedApps().sort(byRecent).slice(0, INSTALLED_CANDIDATES));
        add(settings.hiddenHome.map(appById));
        return out;
    }, [settings.topRow, settings.pins, settings.showAppsInGames]);
    const hidden = new Set(settings.hiddenHome);
    const pinned = new Set(settings.pins);
    return (SP_JSX.jsxs("div", { className: "xbd-root xbd-customize", ref: root, style: rootVars, children: [SP_JSX.jsx("style", { children: XBOX_CSS }), SP_JSX.jsxs("div", { className: "xbd-cz-head", children: [SP_JSX.jsx("div", { className: "xbd-cz-title", children: t.customizeHome }), SP_JSX.jsx("div", { className: "xbd-cz-hint", children: t.customizeHint })] }), SP_JSX.jsx(DFL.Focusable, { className: "xbd-cz-body", onCancelButton: () => DFL.Navigation.NavigateBack(), children: SP_JSX.jsx(DFL.Focusable, { className: "xbd-grid", "flow-children": "grid", children: games.map((app, i) => (SP_JSX.jsx(EditTile, { app: app, hidden: hidden.has(app.appid), pinned: pinned.has(app.appid), preferredFocus: i === 0 }, app.appid))) }) })] }));
}

/**
 * Steam's weights of "Motiva Sans", each pointed at a Segoe-like local face. Redefining the family
 * swaps the font everywhere without a selector touching every element.
 */
const FONT_FACES = [
    [100, ["Segoe UI Light", "Selawik Light", "Noto Sans Light"]],
    [300, ["Segoe UI Light", "Selawik Light", "Noto Sans Light"]],
    [400, ["Segoe UI", "Selawik", "Noto Sans Regular", "Noto Sans"]],
    [500, ["Segoe UI Semibold", "Selawik Semibold", "Noto Sans Medium"]],
    [700, ["Segoe UI Bold", "Selawik Bold", "Noto Sans Bold"]],
    [800, ["Segoe UI Bold", "Selawik Bold", "Noto Sans Bold"]],
    [900, ["Segoe UI Black", "Noto Sans Black"]],
];
/** Builds the whole theme stylesheet. Every Steam class comes from `s`, resolved at runtime. */
function buildCss(st, s) {
    const { ui, recent, carousel, portrait, asset, header, mainMenu, tabs, focusRing, qam, footer, dialog, slider, appAction, ctx, qamControls } = s;
    const accent = accentColor(st.accent);
    const focus = st.focus === "white" ? "#FFFFFF" : accent;
    const parts = [];
    parts.push(`
:root {
  --xbd-accent: ${accent};
  --xbd-accent-soft: color-mix(in srgb, ${accent} 35%, transparent);
  --xbd-focus: ${focus};
  --xbd-radius: ${st.radius}px;
  --xbd-panel: rgba(24, 24, 24, 0.96);
}`);
    if (st.font) {
        for (const [weight, names] of FONT_FACES) {
            const src = names.map((n) => `local("${n}")`).join(", ");
            parts.push(`@font-face { font-family: "Motiva Sans"; font-style: normal; font-weight: ${weight}; src: ${src}; }`);
        }
    }
    // ---------- Home background: the focused game's art, full bleed, like the Series X|S hero ----------
    if (st.background === "art") {
        parts.push(`
${recent.RecentGamesBackground}, ${recent.RecentGamesBackgroundContainer},
${recent.RecentGamesBackgroundImages}, ${recent.RecentGamesBackgroundImage} {
  filter: none !important;
}
${recent.RecentGamesBackgroundContainer}::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0.25) 55%, rgba(10,10,10,0.92) 85%, #0a0a0a 100%),
    linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 45%);
}`);
    }
    else {
        const bg = st.background === "gradient"
            ? `radial-gradient(ellipse at 15% -10%, color-mix(in srgb, ${accent} 55%, #000) 0%, color-mix(in srgb, ${accent} 18%, #050505) 40%, #050505 80%)`
            : `#0e0e0e`;
        parts.push(`
${recent.RecentGamesBackgroundImages}, ${recent.RecentGamesBackgroundImage} { display: none !important; }
${recent.RecentGamesBackground} { background: ${bg} !important; }
${ui.BasicHome} { background: ${bg} !important; }`);
    }
    // ---------- Layout: push the Recent row down so the art has room, Xbox style ----------
    parts.push(`
${recent.RecentGamesContainer} {
  padding-top: calc(${st.heroSpace}vh + 24px) !important;
}
${recent.RecentGamesHeader} {
  opacity: 0.85 !important;
}
${recent.RecentGamesHeaderLabel} {
  font-size: 15px !important;
  font-weight: 600 !important;
  letter-spacing: 0.02em;
  text-transform: none !important;
}`);
    // ---------- Tiles: rounded, flat, no Steam glow/shine ----------
    parts.push(`
${carousel.BasicGameCarouselItemMediaContainer},
${portrait.LibraryItemBox}, ${portrait.PortraitImage}, ${portrait.Capsule},
${asset.Container}, ${asset.PortraitImage}, ${asset.LandscapeImage} {
  border-radius: var(--xbd-radius) !important;
}
${carousel.BasicGameCarouselItemMediaContainer}, ${portrait.LibraryItemBox} {
  overflow: hidden;
}
${carousel.CarouselCapsuleBackgroundGlow}, ${portrait.LibraryItemBoxShine} {
  display: none !important;
}
${carousel.CarouselGameLabel} {
  font-size: 15px !important;
  font-weight: 600 !important;
  text-shadow: 0 1px 4px rgba(0,0,0,0.85);
}`);
    // ---------- Focus: the Series X|S white ring with a dark gap ----------
    const ring = `0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px var(--xbd-focus), 0 12px 32px rgba(0,0,0,0.6)`;
    parts.push(`
${carousel.BasicGameCarouselItem}${carousel.IsFocused} ${carousel.BasicGameCarouselItemMediaContainer},
${carousel.BasicGameCarouselItem}.gpfocus ${carousel.BasicGameCarouselItemMediaContainer} {
  box-shadow: ${ring} !important;
}
.gpfocus > ${portrait.LibraryItemBox}, ${portrait.LibraryItemBox}.gpfocus,
${portrait.Capsule}.gpfocus ${portrait.LibraryItemBox} {
  box-shadow: ${ring} !important;
}
${focusRing.FocusRing} {
  border-color: var(--xbd-focus) !important;
  border-radius: var(--xbd-radius) !important;
}`);
    // ---------- Top bar: Float-style status pill stays above the Xbox home artwork ----------
    parts.push(`
#header {
  position: absolute !important;
  top: 9.1667px !important;
  right: 12px !important;
  left: auto !important;
  z-index: 10000 !important;
  display: flex !important;
  width: auto !important;
  height: 30px !important;
  min-height: 0 !important;
  max-height: 30px !important;
  padding: 0 2.5px !important;
  justify-content: flex-end !important;
  align-items: center !important;
  opacity: 1 !important;
  visibility: visible !important;
  transform: none !important;
  background: transparent !important;
}
#header::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: transparent !important;
  backdrop-filter: none !important;
  box-shadow: none !important;
}
body[class*="MainMenu"] #header,
[class*="MainMenu"] #header,
#header[class*="header_InMainMenu"] {
  background: #1c1c1c !important;
  border-bottom: 1px solid rgba(255,255,255,0.08) !important;
}
body[class*="MainMenu"] #header::before,
[class*="MainMenu"] #header::before,
#header[class*="header_InMainMenu"]::before {
  background: #1c1c1c !important;
  box-shadow: 0 8px 24px rgba(0,0,0,0.45) !important;
}
#header > * {
  position: relative;
  z-index: 1;
}
#header .header_HeaderItem, ${header.HeaderItem} {
  box-sizing: border-box;
  height: 25px !important;
  align-self: center;
  padding: 4px 7px 0 !important;
  border-radius: var(--xbd-radius) !important;
  background: transparent !important;
  color: #fff !important;
  opacity: 1 !important;
  visibility: visible !important;
}
#header .header_HeaderItem svg, #header .header_WirelessIcon svg {
  width: 15px !important;
  height: 15px !important;
  color: currentColor !important;
}
#header .header_WirelessIcon svg {
  transform: translate(1px, -2.5px);
}
#header .header_HeaderItem.gpfocus,
#header .header_HeaderItem.gpfocuswithin,
${header.HeaderItem}.gpfocus, ${header.HeaderItem}.gpfocuswithin,
#header > *:is(.gpfocus, .gpfocuswithin),
#header > *:has(.gpfocus), #header > *:has(.gpfocuswithin) {
  background: transparent !important;
  color: #fff !important;
  border-radius: var(--xbd-radius) !important;
  box-shadow: 0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px #fff !important;
}
#header .header_Percentage,
${header.Clock} {
  font-size: 13px !important;
  font-weight: 650 !important;
  letter-spacing: 0.02em;
  opacity: 1 !important;
  visibility: visible !important;
}
/* Keep the native Steam profile in its normal header position, but reveal it only when focused. */
#header > *:has(${header.CurrentUserAvatar}) {
  opacity: 0 !important;
  visibility: visible !important;
  pointer-events: auto !important;
  padding-right: 3px !important;
}
#header ${header.CurrentUserAvatar} {
  border-radius: 50% !important;
  box-shadow: 0 0 0 2px var(--xbd-accent) !important;
}
#header > *:has(${header.CurrentUserAvatar}) ${header.CurrentUserAvatar} img,
#header ${header.CurrentUserAvatar} img,
#header ${header.Avatar},
#header ${header.Avatar} img {
  width: 22px !important;
  height: 22px !important;
  border-radius: 50% !important;
  object-fit: cover !important;
}
#header > *:has(${header.CurrentUserAvatar}) > *:not(:has(${header.CurrentUserAvatar})) {
  color: #fff !important;
  font-size: 13px !important;
  font-weight: 650 !important;
  white-space: nowrap;
}
#header > *:has(${header.CurrentUserAvatar}) svg {
  display: none !important;
}
#header > *:has(${header.CurrentUserAvatar}).gpfocus,
#header > *:has(${header.CurrentUserAvatar}):has(.gpfocus),
#header > *:has(${header.CurrentUserAvatar}):has(.gpfocuswithin) {
  opacity: 1 !important;
  visibility: visible !important;
  background: transparent !important;
  border-radius: var(--xbd-radius) !important;
  box-shadow: 0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px #fff !important;
}
#header[class*="header_InQuickAccess"] {
  right: calc(100% - 348px + 12px) !important;
}
.QAMFriendExpanded #header[class*="header_InQuickAccess"] {
  right: 12px !important;
}`);
    // ---------- Steam menu button and search ----------
    parts.push(`
${ui.MainNavMenuAnchor} {
  position: fixed !important;
  top: 9px !important;
  left: 12px !important;
  right: auto !important;
  z-index: 10001 !important;
  transform: none !important;
  border-radius: var(--xbd-radius) !important;
  background: transparent !important;
}
${ui.MainNavMenuAnchor}:focus,
${ui.MainNavMenuAnchor}:focus-within,
#header:focus-within ${ui.MainNavMenuAnchor} {
  left: 12px !important;
  right: auto !important;
  background: transparent !important;
  border-radius: var(--xbd-radius) !important;
  box-shadow: 0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px #fff !important;
}
input[type="search"],
input[aria-label*="search" i],
input[placeholder*="search" i] {
  border-radius: 999px !important;
}
input[type="search"]:focus,
input[aria-label*="search" i]:focus,
input[placeholder*="search" i]:focus {
  background: transparent !important;
  box-shadow: 0 0 0 2px rgba(0,0,0,0.85), 0 0 0 5px #fff !important;
}`);
    // ---------- Tabs (Library, Store...): pill highlight with accent underline ----------
    parts.push(`
${tabs.Tab} {
  border-radius: 999px !important;
  transition: background-color 120ms ease;
}
${tabs.Tab}${tabs.Selected} {
  background: rgba(255,255,255,0.14) !important;
  color: #fff !important;
  box-shadow: inset 0 -3px 0 var(--xbd-accent);
}
${tabs.Tab}.gpfocus {
  background: #fff !important;
  color: #000 !important;
}
${tabs.Tab}.gpfocus * { color: #000 !important; }`);
    // ---------- Buttons and controls in the accent color ----------
    parts.push(`
${appAction.PlayButtonContainer} {
  display: flex !important;
  flex-wrap: nowrap !important;
  min-width: 0;
  align-items: center;
  gap: 0.65em;
  container: xbd-app-actions / inline-size;
}
${appAction.PlayButtonContainer} > * {
  flex: 0 1 auto;
  min-width: 0;
  white-space: nowrap;
}
${footer.BasicFooter}, ${footer.FooterLegend} {
  display: flex !important;
  container: xbd-footer / inline-size;
  justify-content: flex-start !important;
  flex-wrap: nowrap !important;
  min-width: 0;
  align-items: center;
}
${footer.FooterLegend} {
  text-align: left !important;
}
${footer.BasicFooter} > *, ${footer.FooterLegend} > * {
  flex: 0 1 auto;
  min-width: 0;
  white-space: nowrap;
}
${footer.BasicFooter} > :first-child, ${footer.FooterLegend} > :first-child {
  margin-right: auto !important;
}
${footer.BasicFooter} > :nth-last-child(2), ${footer.FooterLegend} > :nth-last-child(2) {
  margin-left: auto !important;
}
${footer.BasicFooter} *, ${footer.FooterLegend} * {
  white-space: nowrap;
  min-width: 0;
  font-size: inherit !important;
}
${appAction.PlayButtonContainer} * {
  white-space: nowrap;
  min-width: 0;
  font-size: inherit !important;
}
${appAction.PlayButton}, ${appAction.ButtonChild}, ${appAction.ButtonText} {
  flex: 0 1 auto;
  min-width: 0;
  white-space: nowrap;
}
@container xbd-footer (max-width: 1600px) {
  ${footer.BasicFooter} > :not(${footer.FooterLegend}), ${footer.FooterLegend} > * {
    font-size: 0.9em !important;
    padding-left: 0.55em !important;
    padding-right: 0.55em !important;
  }
  ${footer.BasicFooter}, ${footer.FooterLegend} {
    gap: 0.45em;
  }
}
@container xbd-app-actions (max-width: 1600px) {
  ${appAction.PlayButtonContainer} {
    gap: 0.45em;
  }
  ${appAction.PlayButtonContainer} > * {
    font-size: 0.9em !important;
    padding-left: 0.55em !important;
    padding-right: 0.55em !important;
  }
}
@container xbd-footer (max-width: 1360px) {
  ${footer.BasicFooter} > :not(${footer.FooterLegend}), ${footer.FooterLegend} > * {
    font-size: 0.82em !important;
    padding-left: 0.4em !important;
    padding-right: 0.4em !important;
  }
  ${footer.BasicFooter}, ${footer.FooterLegend} {
    gap: 0.3em;
  }
}
@container xbd-app-actions (max-width: 1360px) {
  ${appAction.PlayButtonContainer} {
    gap: 0.3em;
  }
  ${appAction.PlayButtonContainer} > * {
    font-size: 0.82em !important;
    padding-left: 0.4em !important;
    padding-right: 0.4em !important;
  }
}
${appAction.PlayButton}${appAction.Green} {
  background: var(--xbd-accent) !important;
  border-radius: var(--xbd-radius) !important;
}
${appAction.PlayButton}${appAction.Green}.gpfocus {
  background: #fff !important;
  color: #000 !important;
}
${appAction.PlayButton}${appAction.Green}.gpfocus * { color: #000 !important; fill: #000 !important; }
${dialog.On} ${dialog.ToggleRail} {
  background: var(--xbd-accent) !important;
}
${slider.SliderHandle} {
  background: #fff !important;
}`);
    // ---------- Steam menu + Quick Access styled like the Xbox Guide ----------
    if (st.guide) {
        // Floating dark panel, white focus pill with dark text, accent bar on the current page: the Xbox Guide.
        parts.push(`
${mainMenu.Menu} {
  background:
    radial-gradient(120% 55% at 0% 0%, color-mix(in srgb, var(--xbd-accent) 22%, transparent) 0%, transparent 62%),
    linear-gradient(180deg, rgba(30,30,30,0.98), rgba(14,14,14,0.98)) !important;
  border-right: 1px solid rgba(255,255,255,0.08);
  border-radius: 0 min(calc(var(--xbd-radius) * 1.5), 16px) min(calc(var(--xbd-radius) * 1.5), 16px) 0;
  box-shadow: 12px 0 48px rgba(0,0,0,0.7);
}
/* A "Guide" heading over the items, underlined in the accent color. */
${mainMenu.Menu}::before {
  content: "${t.guideTitle}";
  display: block;
  margin: 0 18px 12px;
  padding-bottom: 10px;
  color: #fff;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.02em;
  border-bottom: 3px solid var(--xbd-accent);
}
${mainMenu.Item} {
  border-radius: min(var(--xbd-radius), 10px) !important;
  margin: 2px 10px !important;
  width: calc(100% - 20px) !important;
  box-sizing: border-box !important;
  /* Steam zooms the selected item by 10%, which pushes it past the panel; the Guide doesn't zoom. */
  transform: none !important;
  transition: background-color 120ms ease;
}
${mainMenu.Item}${mainMenu.Active}:not(.gpfocus) {
  background: rgba(255,255,255,0.06) !important;
  box-shadow: inset 4px 0 0 var(--xbd-accent);
}
${mainMenu.Item}${mainMenu.Active}:not(.gpfocus) ${mainMenu.ItemIcon} {
  color: var(--xbd-accent) !important;
}
/* Selected item: filled with the accent (Xbox green) and a white ring, like the power menu. */
${mainMenu.Item}.gpfocus, ${mainMenu.ItemOuter}.gpfocus ${mainMenu.Item} {
  background: var(--xbd-accent) !important;
  color: #fff !important;
  box-shadow: inset 0 0 0 2px rgba(255,255,255,0.9);
}
${mainMenu.Item}.gpfocus *, ${mainMenu.ItemOuter}.gpfocus ${mainMenu.Item} * {
  color: #fff !important;
  fill: #fff !important;
}
${mainMenu.Item}.gpfocus ${mainMenu.ItemLabel}, ${mainMenu.ItemOuter}.gpfocus ${mainMenu.ItemLabel} {
  font-weight: 700 !important;
}
${mainMenu.ActiveDot} {
  display: none !important;
}
${mainMenu.CurrentUserAvatar} {
  border-radius: 50% !important;
  box-shadow: 0 0 0 2px var(--xbd-accent);
}
${qam.Tabs} {
  background: #161616 !important;
}
${qam.TabGroupPanel} {
  background: var(--xbd-panel) !important;
}
${qam.Tab} {
  border-radius: var(--xbd-radius) !important;
  transition: background-color 120ms ease, transform 140ms ease;
}
${qam.Tab}.gpfocus {
  transform: scale(1.06);
}
${qamControls.PanelSectionTitle} {
  color: var(--xbd-accent) !important;
  font-weight: 700 !important;
  letter-spacing: 0.08em;
}
${qamControls.PanelSection} {
  border-radius: calc(var(--xbd-radius) * 1.5);
  background: rgba(255,255,255,0.03);
  margin-bottom: 6px;
}
${qam.Tab}${qam.Selected} {
  background: var(--xbd-accent-soft) !important;
  box-shadow: inset 3px 0 0 var(--xbd-accent);
}
${qam.Tab}.gpfocus {
  background: #fff !important;
}
${qam.Tab}.gpfocus svg, ${qam.Tab}.gpfocus * {
  color: #000 !important;
  fill: #000 !important;
}
${dialog.Field}.gpfocus {
  box-shadow: inset 0 0 0 2px #fff;
  border-radius: var(--xbd-radius);
}

/* Power menu and every "…" menu, like the Xbox power options: solid dark panel with an accent
   stripe, roomy white items, and the selected one filled with the accent (green on Xbox) and a
   white ring. Shut down / Restart stay white: Xbox doesn't paint them red. */
${ctx.contextMenu}, ${ctx.BasicContextMenuContainer} {
  min-width: 300px;
  padding: 0 0 8px !important;
  background: #1c1c1c !important;
  border: 1px solid rgba(255,255,255,0.1) !important;
  border-radius: min(calc(var(--xbd-radius) * 1.5), 16px) !important;
  box-shadow: 0 24px 64px rgba(0,0,0,0.75) !important;
  overflow: hidden;
}
/* The power menu's list gets the panel; its title sits above it, Xbox-style. */
${ctx.BasicContextMenuContainer} {
  /* This container lays its children out in a row, so the stripe is a border, not a ::before. */
  border-top: 4px solid var(--xbd-accent) !important;
  padding-top: 8px !important;
}
${ctx.BasicContextMenuHeader} {
  color: #fff !important;
  font-size: 22px !important;
  font-weight: 700 !important;
  letter-spacing: 0.02em;
  margin-bottom: 10px !important;
}
${ctx.contextMenu}::before {
  content: "";
  display: block;
  height: 4px;
  margin-bottom: 8px;
  background: var(--xbd-accent);
}
${ctx.contextMenuItem} {
  min-height: 44px;
  display: flex !important;
  align-items: center;
  padding: 10px 18px !important;
  margin: 2px 10px !important;
  /* 100% wide plus the side margins would poke out of the panel. */
  width: calc(100% - 20px) !important;
  box-sizing: border-box !important;
  border-radius: min(var(--xbd-radius), 10px) !important;
  background: transparent !important;
  color: #fff !important;
  font-size: 17px !important;
  font-weight: 600 !important;
  transition: background-color 120ms ease;
}
${ctx.contextMenuItem}${ctx.Destructive} {
  color: #fff !important;
}
${ctx.contextMenuItem}:is(${ctx.Focused}, .gpfocus) {
  background: var(--xbd-accent) !important;
  color: #fff !important;
  box-shadow: inset 0 0 0 2px rgba(255,255,255,0.9);
}
${ctx.contextMenuItem}:is(${ctx.Focused}, .gpfocus) * {
  color: #fff !important;
  fill: #fff !important;
}
${ctx.MenuSectionHeader} {
  color: var(--xbd-accent) !important;
  font-weight: 700 !important;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
${ctx.ContextMenuSeparator} {
  background: rgba(255,255,255,0.1) !important;
  margin: 6px 16px !important;
}`);
    }
    // ---------- Menu animations: transform/opacity only, so they stay on the GPU ----------
    if (st.guide && st.effects) {
        const stagger = (sel, count, stepMs) => Array.from({ length: count }, (_, i) => `${sel}:nth-child(${i + 1}) { animation-delay: ${i * stepMs}ms; }`).join("\n");
        parts.push(`
@keyframes xbd-menu-in { from { opacity: 0; transform: translateX(-14px); } to { opacity: 1; transform: none; } }
@keyframes xbd-pop-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } to { opacity: 1; transform: none; } }
@keyframes xbd-fade-up { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
${mainMenu.Open} ${mainMenu.ItemOuter} {
  animation: xbd-menu-in 220ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
${stagger(`${mainMenu.Open} ${mainMenu.ItemOuter}`, 12, 18)}
${ctx.contextMenu} {
  animation: xbd-pop-in 160ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  transform-origin: top center;
}
${qam.TabGroupPanel} ${qamControls.PanelSection} {
  animation: xbd-fade-up 200ms ease-out both;
}
${stagger(`${qam.TabGroupPanel} ${qamControls.PanelSection}`, 6, 30)}
@media (prefers-reduced-motion: reduce) {
  ${mainMenu.ItemOuter}, ${ctx.contextMenu}, ${qamControls.PanelSection} { animation: none !important; }
}`);
    }
    // ---------- Cleaner home, closer to the Xbox one ----------
    if (st.hideShelves) {
        parts.push(`
${s.whatsNew.LibraryHomeWhatsNew}, ${s.friends.LibraryHomeFriends}, ${s.playNext.PlayNextCarousel} {
  display: none !important;
}`);
    }
    return parts.join("\n");
}

/**
 * Tiles rendered at first, and added each time the focus gets near the end. Every tile is a Steam
 * focus node, so drawing a 2,000-game library at once would make the page slow to open.
 */
const GRID_PAGE = 60;
const GRID_PRELOAD = 18;
function SideItem({ icon, label, active, onActivate, onFocus, }) {
    const ref = SP_REACT.useRef(null);
    const onFocusRef = SP_REACT.useRef(onFocus);
    onFocusRef.current = onFocus;
    SP_REACT.useEffect(() => {
        const element = ref.current;
        if (element)
            element.__xbdFocus = () => onFocusRef.current?.();
        return () => {
            if (element)
                delete element.__xbdFocus;
        };
    }, []);
    return (SP_JSX.jsxs(DFL.Focusable, { ref: ref, className: `xbd-side-item ${active ? "xbd-active" : ""}`, focusClassName: FOCUSED_CLASS, noFocusRing: true, onActivate: onActivate, onOKActionDescription: t.select, children: [SP_JSX.jsx("span", { className: "xbd-side-icon", children: icon }), SP_JSX.jsx("span", { className: "xbd-side-label", children: label })] }));
}
function GamesTab() {
    const settings = useSettings();
    const catalogRevision = useCatalogRevision();
    const views = SP_REACT.useMemo(() => [
        { id: "games", label: t.viewGames, icon: SP_JSX.jsx(MdSportsEsports, {}), apps: gameApps },
        { id: "apps", label: t.viewApps, icon: SP_JSX.jsx(MdApps, {}), apps: appsView },
        { id: "installed", label: t.viewInstalled, icon: SP_JSX.jsx(MdCheckCircle, {}), apps: installedApps },
        { id: "favorites", label: t.viewFavorites, icon: SP_JSX.jsx(MdStar, {}), apps: favoriteApps },
        { id: "nonsteam", label: t.viewNonSteam, icon: SP_JSX.jsx(MdComputer, {}), apps: nonSteamApps },
        ...userCollections().map((c) => ({ id: `c:${c.id}`, label: c.name, icon: SP_JSX.jsx(MdFolder, {}), apps: () => filterGamesForView(c.apps()) })),
    ], [settings.apps, settings.showAppsInGames, catalogRevision]);
    const [viewId, setViewId] = SP_REACT.useState("games");
    const [sort, setSort] = SP_REACT.useState("recent");
    const view = views.find((v) => v.id === viewId) ?? views[0];
    const list = SP_REACT.useMemo(() => view.apps().sort(sort === "recent" ? byRecent : byName), [view, sort, catalogRevision]);
    const [limit, setLimit] = SP_REACT.useState(GRID_PAGE);
    SP_REACT.useEffect(() => setLimit(GRID_PAGE), [list]);
    const indexOf = SP_REACT.useMemo(() => new Map(list.map((a, i) => [a.appid, i])), [list]);
    const onTileFocus = SP_REACT.useCallback((app) => {
        const i = indexOf.get(app.appid) ?? 0;
        setLimit((l) => (i >= l - GRID_PRELOAD ? Math.min(list.length, l + GRID_PAGE) : l));
    }, [indexOf, list.length]);
    return (SP_JSX.jsxs(DFL.Focusable, { className: "xbd-page xbd-mg-body", "flow-children": "row", children: [SP_JSX.jsxs(DFL.Focusable, { className: "xbd-mg-side", "flow-children": "column", children: [views.map((v) => (SP_JSX.jsx(SideItem, { icon: v.icon, label: v.label, active: v.id === view.id, onActivate: () => setViewId(v.id), onFocus: () => setViewId(v.id) }, v.id))), SP_JSX.jsx("div", { className: "xbd-side-sep" }), SP_JSX.jsx(SideItem, { icon: SP_JSX.jsx(MdSort, {}), label: sort === "recent" ? t.sortRecent : t.sortName, onActivate: () => setSort(sort === "recent" ? "name" : "recent") })] }), SP_JSX.jsxs("div", { className: "xbd-mg-main", children: [SP_JSX.jsxs("div", { className: "xbd-mg-head", children: [view.label, " ", SP_JSX.jsx("span", { className: "xbd-mg-count", children: list.length })] }), list.length === 0 ? (SP_JSX.jsx("div", { className: "xbd-mg-empty", children: t.empty })) : (SP_JSX.jsx(DFL.Focusable, { className: "xbd-grid", "flow-children": "grid", children: list.slice(0, limit).map((app, i) => (SP_JSX.jsx(GameTile, { app: app, size: "small", preferredFocus: i === 0, onFocus: onTileFocus }, app.appid))) }, `${view.id}-${sort}`))] })] }));
}

// THIS FILE IS AUTO GENERATED
function IoLibrary (props) {
  return GenIcon({"attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M64 480H48a32 32 0 0 1-32-32V112a32 32 0 0 1 32-32h16a32 32 0 0 1 32 32v336a32 32 0 0 1-32 32m176-304a32 32 0 0 0-32-32h-64a32 32 0 0 0-32 32v28a4 4 0 0 0 4 4h120a4 4 0 0 0 4-4zM112 448a32 32 0 0 0 32 32h64a32 32 0 0 0 32-32v-30a2 2 0 0 0-2-2H114a2 2 0 0 0-2 2z"},"child":[]},{"tag":"rect","attr":{"width":"128","height":"144","x":"112","y":"240","rx":"2","ry":"2"},"child":[]},{"tag":"path","attr":{"d":"M320 480h-32a32 32 0 0 1-32-32V64a32 32 0 0 1 32-32h32a32 32 0 0 1 32 32v384a32 32 0 0 1-32 32m175.89-34.55-32.23-340c-1.48-15.65-16.94-27-34.53-25.31l-31.85 3c-17.59 1.67-30.65 15.71-29.17 31.36l32.23 340c1.48 15.65 16.94 27 34.53 25.31l31.85-3c17.59-1.67 30.65-15.71 29.17-31.36"},"child":[]}]})(props);
}

const RECENT_COUNT = 9;
const ROW_COUNT = 14;
/** Wait a moment before swapping the big background, so flicking through tiles doesn't strobe. */
const BACKDROP_DELAY_MS = 140;
/** Where a lower row sits once focused, as a share of the screen height from the top. */
const LOWER_ROW_ANCHOR = 0.3;
function Backdrop({ app, dim, background }) {
    return (SP_JSX.jsxs("div", { className: `xbd-backdrop ${dim ? "xbd-dim" : ""} ${app ? "" : `xbd-backdrop-default-${background}`}`, children: [app && SP_JSX.jsx(Art, { className: "xbd-backdrop-img", sources: heroUrls(app) }, app.appid), SP_JSX.jsx("div", { className: "xbd-backdrop-shade" })] }));
}
function GameInfo({ app }) {
    if (!app)
        return null;
    const sub = [lastPlayedText(app), playtimeText(app)].filter(Boolean).join("  ·  ");
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(Art, { className: "xbd-info-logo", sources: logoUrls(app), fallback: SP_JSX.jsx("div", { className: "xbd-info-title", children: app.display_name }) }), SP_JSX.jsx("div", { className: "xbd-info-sub", children: sub })] }, app.appid));
}
/**
 * All the tiles. Memoized with stable props, so moving the focus only re-renders the background
 * and the game info, not every tile (each one is a Steam focus node, which is costly to update).
 */
const HomeRows = SP_REACT.memo(function HomeRows({ recents, rows, shortcuts, goTab, onTopRow, onTopAction, onLowerRow, onGamepadDirection }) {
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(Row, { className: "xbd-home-top-row", children: [recents.map((app) => (SP_JSX.jsx(GameTile, { app: app, size: "normal", launchToGame: true, onFocus: onTopRow, onGamepadDirection: onGamepadDirection }, app.appid))), SP_JSX.jsx(ActionTile, { icon: SP_JSX.jsx(IoLibrary, {}), label: t.tabGames, accent: true, onFocus: onTopAction, onGamepadDirection: onGamepadDirection, onActivate: () => goTab("games") }), SP_JSX.jsx(ActionTile, { icon: SP_JSX.jsx(MdStore, {}), label: t.tabStore, onFocus: onTopAction, onGamepadDirection: onGamepadDirection, onActivate: () => goTab("store") })] }), rows.map((row) => row.apps.length > 0 && (SP_JSX.jsx(Row, { title: row.title, children: row.apps.map((app) => (SP_JSX.jsx(GameTile, { app: app, size: "small", launchToGame: true, onFocus: (focusedApp, el) => onLowerRow(el, focusedApp), onGamepadDirection: onGamepadDirection }, app.appid))) }, row.title))), shortcuts && (SP_JSX.jsx(Row, { title: t.rowShortcuts, children: [
                    { icon: SP_JSX.jsx(IoLibrary, {}), label: t.tabGames, go: () => goTab("games") },
                    { icon: SP_JSX.jsx(FaSteam, {}), label: t.steamLibrary, go: () => DFL.Navigation.Navigate(ROUTES.library) },
                    { icon: SP_JSX.jsx(MdStore, {}), label: t.tabStore, go: () => goTab("store") },
                    { icon: SP_JSX.jsx(MdDownload, {}), label: t.downloads, go: () => DFL.Navigation.Navigate(ROUTES.downloads) },
                    { icon: SP_JSX.jsx(MdPhotoLibrary, {}), label: t.media, go: () => DFL.Navigation.Navigate(ROUTES.media) },
                    { icon: SP_JSX.jsx(MdSearch, {}), label: t.search, go: () => DFL.Navigation.Navigate(ROUTES.search) },
                    { icon: SP_JSX.jsx(MdSettings, {}), label: t.settings, go: () => DFL.Navigation.Navigate(ROUTES.settings) },
                ].map((s) => (SP_JSX.jsx(ActionTile, { icon: s.icon, label: s.label, size: "small", onFocus: onLowerRow, onGamepadDirection: onGamepadDirection, onActivate: s.go }, s.label))) }))] }));
});
const NEWS_APP_LIMIT = 24;
function useSteamNews(apps) {
    const ids = SP_REACT.useMemo(() => [...new Set(apps.map((app) => Number(app.appid)).filter((appid) => Number.isInteger(appid) && appid > 0))].slice(0, NEWS_APP_LIMIT), [apps]);
    const key = ids.join(",");
    const [state, setState] = SP_REACT.useState({ items: [], loading: ids.length > 0 });
    SP_REACT.useEffect(() => {
        let alive = true;
        setState({ items: [], loading: ids.length > 0 });
        if (!ids.length)
            return () => {
                alive = false;
            };
        const byId = new Map(apps.map((app) => [Number(app.appid), app]));
        fetchSteamNews(ids, 10).then((news) => {
            if (!alive)
                return;
            const unique = new Map();
            for (const item of Array.isArray(news) ? news : []) {
                const app = byId.get(Number(item?.appid));
                const gid = String(item?.gid ?? "");
                if (app && gid && !unique.has(gid))
                    unique.set(gid, { item, app });
            }
            const items = [...unique.values()].sort((a, b) => Number(b.item.date ?? 0) - Number(a.item.date ?? 0));
            setState({ items, loading: false });
        }).catch((e) => {
            if (!alive)
                return;
            console.warn("[x-style-launcher] Steam news unavailable", e);
            setState({ items: [], loading: false });
        });
        return () => {
            alive = false;
        };
    }, [key]);
    return state;
}
function newsDate(value) {
    const timestamp = Number(value) * 1000;
    if (!Number.isFinite(timestamp) || timestamp <= 0)
        return "";
    return new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "numeric" }).format(new Date(timestamp));
}
function newsText(value) {
    if (!value)
        return "";
    const element = document.createElement("div");
    element.innerHTML = String(value);
    return (element.textContent ?? "").replace(/\s+/g, " ").trim();
}
function NewsCard({ entry, onGamepadDirection }) {
    const { item, app } = entry;
    const summary = newsText(item.contents).slice(0, 180);
    const source = [app.display_name, item.feedlabel || item.author, newsDate(item.date)].filter(Boolean).join(" · ");
    return (SP_JSX.jsxs(DFL.Focusable, { className: "xbd-news-card", focusClassName: FOCUSED_CLASS, noFocusRing: true, preferredFocus: false, onGamepadDirection: onGamepadDirection, onActivate: item.url ? () => DFL.Navigation.NavigateToSteamWeb(item.url) : undefined, onOKActionDescription: t.newsOpen, children: [SP_JSX.jsx(Art, { className: "xbd-news-art", sources: [...heroUrls(app), ...portraitUrls(app)], fallback: SP_JSX.jsx("div", { className: "xbd-news-art-fallback", children: app.display_name }) }), SP_JSX.jsx("div", { className: "xbd-news-shade" }), SP_JSX.jsxs("div", { className: "xbd-news-content", children: [SP_JSX.jsx("div", { className: "xbd-news-source", children: source }), SP_JSX.jsx("div", { className: "xbd-news-title", children: item.title }), summary && SP_JSX.jsx("div", { className: "xbd-news-summary", children: summary })] })] }));
}
function HomeNews({ apps, onGamepadDirection }) {
    const { items, loading } = useSteamNews(apps);
    return (SP_JSX.jsxs("section", { className: "xbd-section xbd-news-section", children: [SP_JSX.jsx("h2", { className: "xbd-section-title", children: t.newsTitle }), SP_JSX.jsx(DFL.Focusable, { className: "xbd-row xbd-news-row", "flow-children": "row", navEntryPreferPosition: DFL.NavEntryPositionPreferences.MAINTAIN_X, children: loading ? (SP_JSX.jsx("div", { className: "xbd-news-status", children: t.newsLoading })) : items.length ? (items.map((entry) => (SP_JSX.jsx(NewsCard, { entry: entry, onGamepadDirection: onGamepadDirection }, entry.item.gid)))) : (SP_JSX.jsx("div", { className: "xbd-news-status", children: t.newsEmpty })) })] }));
}
const HOME_FOCUS_ITEM_SELECTOR = ".xbd-tile, .xbd-news-card, .xbd-card";
function focusHomeItem(target) {
    if (!target)
        return false;
    target.focus();
    const active = target.ownerDocument?.activeElement;
    return active === target || target.contains(active) || target.classList.contains(FOCUSED_CLASS) || target.classList.contains("gpfocus");
}
function currentHomeItem(scroller, source) {
    const items = [...scroller.querySelectorAll(HOME_FOCUS_ITEM_SELECTOR)];
    return source?.closest?.(HOME_FOCUS_ITEM_SELECTOR) ?? items.find((item) => item.classList.contains(FOCUSED_CLASS) ||
        item.classList.contains("gpfocus") ||
        item.classList.contains("gpfocuswithin"));
}
function revealHomeSection(scroller, target) {
    const section = target?.closest?.(".xbd-section");
    if (!scroller || !section)
        return;
    const firstSection = scroller.querySelector(".xbd-section");
    const reveal = () => {
        if (!scroller.isConnected || !section.isConnected)
            return;
        const scrollerRect = scroller.getBoundingClientRect();
        const sectionRect = section.getBoundingClientRect();
        const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
        const desired = section === firstSection
            ? 0
            : scroller.scrollTop + sectionRect.top - scrollerRect.top - scroller.clientHeight * LOWER_ROW_ANCHOR;
        scroller.scrollTo({ top: Math.max(0, Math.min(maxScroll, desired)), behavior: "smooth" });
    };
    window.requestAnimationFrame(reveal);
}
function focusAdjacentHomeRow(scroller, direction, source) {
    const currentItem = currentHomeItem(scroller, source);
    const currentRow = currentItem?.closest(".xbd-row");
    const currentSection = currentRow?.closest(".xbd-section");
    if (!currentItem || !currentRow || !currentSection)
        return false;
    const sections = [...scroller.querySelectorAll(".xbd-section")].filter((section) => section.querySelector(`.xbd-row ${HOME_FOCUS_ITEM_SELECTOR}`));
    const currentIndex = sections.indexOf(currentSection);
    if (currentIndex < 0)
        return false;
    const targetSection = sections[currentIndex + direction];
    if (!targetSection)
        return false;
    const sourceRect = currentItem.getBoundingClientRect();
    const sourceX = sourceRect.left + sourceRect.width / 2;
    const targets = [...targetSection.querySelectorAll(HOME_FOCUS_ITEM_SELECTOR)].filter((item) => item.getClientRects().length > 0);
    if (!targets.length)
        return false;
    const target = targets.reduce((closest, item) => {
        const rect = item.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - sourceX);
        return !closest || distance < closest.distance ? { item, distance } : closest;
    }, null)?.item;
    const focused = focusHomeItem(target);
    if (focused)
        revealHomeSection(scroller, target);
    return focused;
}
function focusAdjacentHomeItem(scroller, direction, source) {
    const currentItem = currentHomeItem(scroller, source);
    const row = currentItem?.closest(".xbd-row");
    if (!currentItem || !row)
        return false;
    const currentRect = currentItem.getBoundingClientRect();
    const currentX = currentRect.left + currentRect.width / 2;
    const items = [...row.querySelectorAll(HOME_FOCUS_ITEM_SELECTOR)].filter((item) => item !== currentItem && item.getClientRects().length > 0);
    const candidates = items.map((item) => {
        const rect = item.getBoundingClientRect();
        return { item, x: rect.left + rect.width / 2 };
    }).filter(({ x }) => direction > 0 ? x > currentX : x < currentX);
    if (!candidates.length)
        return false;
    const target = candidates.reduce((best, candidate) => {
        if (!best)
            return candidate;
        return direction > 0
            ? candidate.x < best.x ? candidate : best
            : candidate.x > best.x ? candidate : best;
    }, null)?.item;
    return focusHomeItem(target);
}
function HomeTab({ goTab }) {
    const settings = useSettings();
    const catalogRevision = useCatalogRevision();
    const hidden = SP_REACT.useMemo(() => new Set(settings.hiddenHome), [settings.hiddenHome]);
    const recents = SP_REACT.useMemo(() => topRowApps(settings.topRow, settings.pins, !settings.showAppsInGames).filter((a) => !hidden.has(a.appid)).slice(0, RECENT_COUNT), [settings.topRow, settings.pins, settings.apps, settings.showAppsInGames, hidden, catalogRevision]);
    const rows = SP_REACT.useMemo(() => {
        const shown = (apps) => apps.filter((a) => !hidden.has(a.appid)).slice(0, ROW_COUNT);
        const list = [];
        if (settings.rowPinned) {
            // Games pinned with X / "Pin to Home"; until there are any, the Steam Favorites stand in.
            // Pinning is explicit, so a pinned game shows here even if it was hidden from the other rows.
            const pinned = settings.pins.map(appById).filter((a) => !!a);
            list.push({ title: t.rowPinned, apps: pinned.length ? pinned.slice(0, ROW_COUNT) : shown(favoriteApps().sort(byRecent)) });
        }
        if (settings.rowInstalled)
            list.push({ title: t.rowInstalled, apps: shown(installedApps().sort(byRecent)) });
        const extra = settings.rowCollection && userCollections().find((c) => c.id === settings.rowCollection);
        if (extra)
            list.push({ title: extra.name, apps: shown(filterGamesForView(extra.apps().sort(byRecent))) });
        return list;
    }, [settings.rowPinned, settings.rowInstalled, settings.rowCollection, settings.pins, settings.apps, settings.showAppsInGames, hidden, catalogRevision]);
    const [focused, setFocused] = SP_REACT.useState(recents[0]);
    const [backdrop, setBackdrop] = SP_REACT.useState(recents[0]);
    const [lowered, setLowered] = SP_REACT.useState(false);
    const [topActionFocused, setTopActionFocused] = SP_REACT.useState(false);
    const scroller = SP_REACT.useRef(null);
    const initialFocusDone = SP_REACT.useRef(false);
    const startedWithoutGames = SP_REACT.useRef(recents.length === 0);
    const newsApps = SP_REACT.useMemo(() => {
        const seen = new Set();
        const candidates = [...recentApps(RECENT_COUNT * 3), ...installedApps().sort(byRecent), ...allGameApps().sort(byRecent)];
        return candidates.filter((app) => {
            if (seen.has(app.appid))
                return false;
            seen.add(app.appid);
            return true;
        }).slice(0, NEWS_APP_LIMIT);
    }, [settings.apps, settings.showAppsInGames, catalogRevision]);
    SP_REACT.useEffect(() => {
        const shouldFocus = !initialFocusDone.current || (startedWithoutGames.current && recents.length > 0);
        if (!shouldFocus)
            return undefined;
        initialFocusDone.current = true;
        if (recents.length > 0)
            startedWithoutGames.current = false;
        const timeout = window.setTimeout(() => {
            const root = scroller.current;
            const target = recents.length > 0
                ? root?.querySelector(".xbd-home-top-row .xbd-game-tile")
                : root?.querySelector(".xbd-home-top-row .xbd-tile-accent");
            target?.focus();
        }, 40);
        return () => window.clearTimeout(timeout);
    }, [recents.length]);
    SP_REACT.useEffect(() => {
        if (focused && !appById(focused.appid))
            setFocused(recents[0]);
    }, [recents, focused]);
    SP_REACT.useEffect(() => {
        const t = window.setTimeout(() => setBackdrop(focused), BACKDROP_DELAY_MS);
        return () => window.clearTimeout(t);
    }, [focused]);
    const onTopRow = SP_REACT.useCallback((app) => {
        setFocused(app);
        setTopActionFocused(false);
        setLowered(false);
        const s = scroller.current;
        if (s && s.scrollTop > 1)
            s.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
    const onTopAction = SP_REACT.useCallback(() => {
        setFocused(undefined);
        setTopActionFocused(true);
        setLowered(false);
        const s = scroller.current;
        if (s && s.scrollTop > 1)
            s.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
    const onLowerRow = SP_REACT.useCallback((el, app) => {
        setFocused(app);
        setTopActionFocused(false);
        setLowered(Boolean(app));
        const s = scroller.current;
        if (s)
            revealHomeSection(s, el);
    }, []);
    const onHomeDirection = SP_REACT.useCallback((event) => {
        const button = event.detail?.button;
        const vertical = button === DFL.GamepadButton.DIR_UP || button === DFL.GamepadButton.DIR_DOWN;
        const horizontal = button === DFL.GamepadButton.DIR_LEFT || button === DFL.GamepadButton.DIR_RIGHT;
        if (!vertical && !horizontal)
            return;
        const direction = button === DFL.GamepadButton.DIR_UP || button === DFL.GamepadButton.DIR_LEFT ? -1 : 1;
        const handled = scroller.current && (vertical
            ? focusAdjacentHomeRow(scroller.current, direction, event.currentTarget ?? event.target)
            : focusAdjacentHomeItem(scroller.current, direction, event.currentTarget ?? event.target));
        if (!handled)
            return;
        event.preventDefault?.();
        event.stopPropagation();
    }, []);
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(Backdrop, { app: backdrop, dim: lowered, background: settings.background }), SP_JSX.jsxs(DFL.Focusable, { className: "xbd-scroller", ref: scroller, "flow-children": "column", navEntryPreferPosition: DFL.NavEntryPositionPreferences.MAINTAIN_X, children: [SP_JSX.jsxs("div", { className: `xbd-hero-space ${focused ? "xbd-hero-focused" : topActionFocused ? "xbd-hero-action" : "xbd-hero-empty"}`, children: [SP_JSX.jsx("div", { className: "xbd-info", children: SP_JSX.jsx("div", { className: "xbd-info-content", children: SP_JSX.jsx(GameInfo, { app: lowered ? undefined : focused }) }) })] }), SP_JSX.jsx(HomeRows, { recents: recents, rows: rows, shortcuts: settings.rowShortcuts, goTab: goTab, onTopRow: onTopRow, onTopAction: onTopAction, onLowerRow: onLowerRow, onGamepadDirection: onHomeDirection }), settings.showNews && SP_JSX.jsx(HomeNews, { apps: newsApps, onGamepadDirection: onHomeDirection }), SP_JSX.jsx("div", { className: "xbd-bottom-space" })] })] }));
}

const TABS = [
    { id: "home", label: t.tabHome },
    { id: "games", label: t.tabGames },
    { id: "store", label: t.tabStore },
    { id: "community", label: t.tabCommunity },
    { id: "system", label: t.tabSystem },
];
const steamWeb = (url) => () => DFL.Navigation.NavigateToSteamWeb(url);
const CARD_TABS = {
    store: [
        { icon: SP_JSX.jsx(MdStore, {}), title: t.storeTitle, description: t.storeDesc, go: () => openStore() },
        { icon: SP_JSX.jsx(MdLocalOffer, {}), title: t.specialsTitle, description: t.specialsDesc, go: () => openStore("specials") },
        { icon: SP_JSX.jsx(MdFavorite, {}), title: t.wishlistTitle, description: t.wishlistDesc, go: () => openStore("wishlist") },
        { icon: SP_JSX.jsx(MdSearch, {}), title: t.search, description: t.searchDesc, go: () => DFL.Navigation.Navigate(ROUTES.search) },
        { icon: SP_JSX.jsx(MdDownload, {}), title: t.downloads, description: t.downloadsDesc, go: () => DFL.Navigation.Navigate(ROUTES.downloads) },
    ],
    community: [
        { icon: SP_JSX.jsx(MdChat, {}), title: t.chatTitle, description: t.chatDesc, go: () => DFL.Navigation.NavigateToChat() },
        { icon: SP_JSX.jsx(MdMail, {}), title: t.invitesTitle, description: t.invitesDesc, go: () => DFL.Navigation.NavigateToInvites() },
        { icon: SP_JSX.jsx(MdGroup, {}), title: t.communityTitle, description: t.communityDesc, go: steamWeb("https://steamcommunity.com/") },
        { icon: SP_JSX.jsx(MdPublic, {}), title: t.profileTitle, description: t.profileDesc, go: steamWeb("https://steamcommunity.com/my/") },
    ],
    system: [
        { icon: SP_JSX.jsx(MdSettings, {}), title: t.settings, description: t.settingsDesc, go: () => DFL.Navigation.Navigate(ROUTES.settings) },
        { icon: SP_JSX.jsx(MdPhotoLibrary, {}), title: t.media, description: t.mediaDesc, go: () => DFL.Navigation.Navigate(ROUTES.media) },
        { icon: SP_JSX.jsx(FaSteam, {}), title: t.steamLibrary, description: t.libraryDesc, go: () => DFL.Navigation.Navigate(ROUTES.library) },
        { icon: SP_JSX.jsx(MdTune, {}), title: t.quickAccessTitle, description: t.quickAccessDesc, go: () => DFL.Navigation.OpenQuickAccessMenu() },
        { icon: SP_JSX.jsx(MdPowerSettingsNew, {}), title: t.powerTitle, description: t.powerDesc, go: () => DFL.Navigation.OpenPowerMenu() },
    ],
};
function CardsTab({ cards }) {
    return (SP_JSX.jsx(DFL.Focusable, { className: "xbd-page xbd-cards", "flow-children": "grid", children: cards.map((c, i) => (SP_JSX.jsx(Card, { icon: c.icon, title: c.title, description: c.description, accent: i === 0, preferredFocus: i === 0, onActivate: c.go }, c.title))) }));
}
function TabBar({ tab, onSelect }) {
    return (SP_JSX.jsxs("div", { className: "xbd-tabbar", children: [SP_JSX.jsx("span", { className: "xbd-bumper", children: "LB" }), TABS.map((t) => (SP_JSX.jsx("div", { className: `xbd-tab ${t.id === tab ? "xbd-tab-active" : ""}`, onClick: () => onSelect(t.id), children: t.label }, t.id))), SP_JSX.jsx("span", { className: "xbd-bumper", children: "RB" })] }));
}
/** The Xbox dashboard: a tab bar on top (LB/RB to switch, like the Xbox) and one page per tab. */
function XboxShell({ initialTab = "home" }) {
    const [tab, setTab] = SP_REACT.useState(initialTab);
    const rootVars = useRootVars();
    const root = SP_REACT.useRef(null);
    const contentNav = SP_REACT.useRef(null);
    useFocusReveal(root);
    // Moving to another tab unmounts the focused tile, so hand focus to the new page's first item.
    SP_REACT.useEffect(() => {
        const t = window.setTimeout(() => {
            if (tab === "home") {
                const home = root.current?.querySelector(".xbd-tab-home");
                const target = home?.querySelector(".xbd-home-top-row .xbd-game-tile, .xbd-home-top-row .xbd-tile-accent");
                target?.focus();
                return;
            }
            try {
                contentNav.current?.TakeFocus?.();
            }
            catch (e) {
                console.error("[x-style-launcher] TakeFocus failed", e);
            }
            const focused = root.current?.querySelector(`.${FOCUSED_CLASS}, .gpfocus, .gpfocuswithin`);
            if (!focused)
                root.current?.querySelector(".xbd-page .xbd-tile, .xbd-page .xbd-card, .xbd-page .xbd-side-item")?.focus();
        }, 30);
        return () => window.clearTimeout(t);
    }, [tab]);
    const step = (dir) => {
        const i = TABS.findIndex((t) => t.id === tab);
        setTab(TABS[(i + dir + TABS.length) % TABS.length].id);
    };
    const onButtonDown = (e) => {
        const button = e.detail?.button;
        if (button === DFL.GamepadButton.BUMPER_LEFT)
            step(-1);
        else if (button === DFL.GamepadButton.BUMPER_RIGHT)
            step(1);
    };
    const stepRef = SP_REACT.useRef(step);
    stepRef.current = step;
    SP_REACT.useEffect(() => {
        const focusNav = DFL.getFocusNavController();
        const subscription = focusNav?.RegisterForUnhandledButtonDownEvents?.((e) => {
            const button = e.detail?.button;
            if (button !== DFL.GamepadButton.BUMPER_LEFT && button !== DFL.GamepadButton.BUMPER_RIGHT)
                return;
            const target = e.target;
            const doc = root.current?.ownerDocument ?? document;
            if (!target?.closest?.("#header") && !doc.querySelector("#header .gpfocus, #header .gpfocuswithin"))
                return;
            stepRef.current(button === DFL.GamepadButton.BUMPER_LEFT ? -1 : 1);
        });
        return () => subscription?.Unregister?.();
    }, []);
    const cards = CARD_TABS[tab];
    return (SP_JSX.jsxs("div", { className: `xbd-root xbd-tab-${tab}`, ref: root, style: rootVars, children: [SP_JSX.jsx("style", { children: XBOX_CSS }), SP_JSX.jsx(TabBar, { tab: tab, onSelect: setTab }), SP_JSX.jsxs(DFL.Focusable, { className: "xbd-content", ...{ navRef: contentNav }, onButtonDown: onButtonDown, onCancelButton: tab === "home" ? undefined : () => setTab("home"), onCancelActionDescription: tab === "home" ? undefined : t.tabHome, children: [tab === "home" && SP_JSX.jsx(HomeTab, { goTab: setTab }), tab === "games" && SP_JSX.jsx(GamesTab, {}), cards && SP_JSX.jsx(CardsTab, { cards: cards })] }, tab)] }));
}

function appIdFromRouteProps(props) {
    const match = props.match;
    if (!match || typeof match !== "object")
        return undefined;
    const params = match.params;
    if (!params || typeof params !== "object")
        return undefined;
    const value = params.appid;
    const appid = typeof value === "number" ? value : Number(value);
    return Number.isSafeInteger(appid) && appid > 0 ? appid : undefined;
}
function wrapSteamPageRoute(props, wrapper) {
    const children = props.children;
    if (typeof children === "function") {
        return {
            renderer: (routeProps) => children(routeProps),
            children: SP_REACT.createElement(wrapper),
        };
    }
    if (children !== undefined && children !== null) {
        return {
            renderer: () => children,
            children: SP_REACT.createElement(wrapper),
        };
    }
    const component = props.component;
    if (component) {
        return {
            renderer: (routeProps) => SP_REACT.createElement(component, routeProps),
            children: SP_REACT.createElement(wrapper),
        };
    }
    const render = props.render;
    if (typeof render === "function") {
        return {
            renderer: (routeProps) => render(routeProps),
            children: SP_REACT.createElement(wrapper),
        };
    }
    return undefined;
}

/** Some Steam class modules load lazily (e.g. home shelves), so keep looking for a while after start. */
const RESOLVE_RETRY_MS = 5000;
const RESOLVE_RETRY_MAX = 24;
let classes = resolveClasses();
let retryTimer;
let unloaded = false;
const HOME_ROUTE = "/library/home";
const LIBRARY_APP_ROUTE = "/library/app/:appid";
const MyGamesRoute = () => SP_JSX.jsx(XboxShell, { initialTab: "games" });
let homePatch;
let gameInfoPatch;
let steamPageRenderer;
function LaunchAwareSteamPage(props) {
    const [, setContextRevision] = SP_REACT.useState(0);
    const appIdNumber = appIdFromRouteProps(props) ?? getLaunchContextAppId() ?? getSteamPageRequestAppId();
    SP_REACT.useEffect(() => subscribeLaunchContext(() => setContextRevision((revision) => revision + 1)), []);
    SP_REACT.useEffect(() => () => {
        if (appIdNumber !== undefined)
            clearSteamPageRequest(appIdNumber);
    }, [appIdNumber]);
    const useXbox = appIdNumber !== undefined &&
        !unloaded &&
        getSettings().enabled &&
        matchesLaunchContext(appIdNumber) &&
        !isSteamPageRequested(appIdNumber);
    const steamPage = steamPageRenderer?.(props) ?? null;
    return useXbox ? (SP_JSX.jsx(Fallback, { fallback: steamPage, children: SP_JSX.jsx(GamePageForApp, { appid: appIdNumber }) })) : (steamPage);
}
/** Swaps Steam's home for the Xbox one, or puts Steam's back, to match the settings. */
function syncHomePatch() {
    const settings = getSettings();
    const want = !unloaded && settings.enabled && settings.xboxHome;
    if (want && !homePatch) {
        homePatch = routerHook.addPatch(HOME_ROUTE, (props) => {
            return {
                ...props,
                children: (SP_JSX.jsx(Fallback, { fallback: props.children, children: SP_JSX.jsx(XboxShell, { initialTab: "home" }) })),
            };
        });
    }
    else if (!want && homePatch) {
        routerHook.removePatch(HOME_ROUTE, homePatch);
        homePatch = undefined;
    }
}
function syncLaunchGameInfoPatch() {
    const want = !unloaded && getSettings().enabled;
    if (want && !gameInfoPatch) {
        gameInfoPatch = routerHook.addPatch(LIBRARY_APP_ROUTE, (props) => {
            const child = props.children;
            if (SP_REACT.isValidElement(child) && child.type === LaunchAwareSteamPage)
                return props;
            const wrapped = wrapSteamPageRoute(props, LaunchAwareSteamPage);
            if (!wrapped)
                return props;
            steamPageRenderer = wrapped.renderer;
            return { ...props, children: wrapped.children };
        });
    }
    else if (!want && gameInfoPatch) {
        routerHook.removePatch(LIBRARY_APP_ROUTE, gameInfoPatch);
        gameInfoPatch = undefined;
        clearLaunchContext();
    }
}
function render() {
    syncHomePatch();
    syncLaunchGameInfoPatch();
    if (unloaded)
        return;
    const settings = getSettings();
    if (settings.enabled)
        applyCss(buildCss(settings, classes.sel), settings.palette ? accentColor(settings.accent) : null);
    else
        removeCss();
}
function startClassRetry() {
    let tries = 0;
    retryTimer = window.setInterval(() => {
        tries++;
        const next = resolveClasses();
        if (next.missing.length < classes.missing.length) {
            classes = next;
            render();
        }
        if (classes.missing.length === 0 || tries >= RESOLVE_RETRY_MAX) {
            window.clearInterval(retryTimer);
            retryTimer = undefined;
        }
    }, RESOLVE_RETRY_MS);
}
// Keep the compiled baseline's fixed design values out of settings while retaining the
// existing controls for behavior that users can change.
function Content() {
    const st = useSettings();
    const change = updateSettings;
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [
            SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.enableLabel, description: t.enableDesc, checked: st.enabled, onChange: (enabled) => change({ enabled }) }) }) }),
            SP_JSX.jsxs(DFL.PanelSection, { title: t.screensSection, children: [
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.homeLabel, description: t.homeDesc, checked: st.xboxHome, onChange: (xboxHome) => change({ xboxHome }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => DFL.Navigation.Navigate(MY_GAMES_ROUTE), children: t.openMyGames }) }),
                ] }),
            st.xboxHome && (SP_JSX.jsxs(DFL.PanelSection, { title: t.homeRowsSection, children: [
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: t.topRowLabel, rgOptions: [
                                { data: "recent", label: t.topRowRecent },
                                { data: "pinned", label: t.rowPinned },
                                { data: "installed", label: t.rowInstalled },
                                { data: "favorites", label: t.viewFavorites },
                                ...userCollections().map((c) => ({ data: `c:${c.id}`, label: c.name })),
                            ], selectedOption: st.topRow, onChange: (o) => change({ topRow: o.data }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => DFL.Navigation.Navigate(CUSTOMIZE_ROUTE), children: t.customizeHome }) }),
                    st.hiddenHome.length > 0 && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => change({ hiddenHome: [] }), children: t.restoreHidden(st.hiddenHome.length) }) })),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.rowPinned, checked: st.rowPinned, onChange: (rowPinned) => change({ rowPinned }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.rowInstalled, checked: st.rowInstalled, onChange: (rowInstalled) => change({ rowInstalled }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.rowShortcuts, checked: st.rowShortcuts, onChange: (rowShortcuts) => change({ rowShortcuts }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.newsLabel, description: t.newsDesc, checked: st.showNews, onChange: (showNews) => change({ showNews }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.appsInGamesLabel, description: t.appsInGamesDesc, checked: st.showAppsInGames, onChange: (showAppsInGames) => change({ showAppsInGames }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: t.extraCollection, rgOptions: [{ data: "", label: t.none }, ...userCollections().map((c) => ({ data: c.id, label: c.name }))], selectedOption: st.rowCollection, onChange: (o) => change({ rowCollection: o.data }) }) }),
                ] })),
            SP_JSX.jsxs(DFL.PanelSection, { title: t.lookSection, children: [
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.paletteLabel, description: t.paletteDesc, checked: st.palette, onChange: (palette) => change({ palette }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: t.accentLabel, rgOptions: ACCENTS.map((a) => ({ data: a.id, label: a.label })), selectedOption: st.accent, onChange: (o) => change({ accent: o.data }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: t.backgroundLabel, rgOptions: [
                                { data: "art", label: t.bgArt },
                                { data: "gradient", label: t.bgGradient },
                                { data: "dark", label: t.bgDark },
                            ], selectedOption: st.background, onChange: (o) => change({ background: o.data }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: t.focusLabel, rgOptions: [
                                { data: "white", label: t.focusWhite },
                                { data: "accent", label: t.focusAccent },
                            ], selectedOption: st.focus, onChange: (o) => change({ focus: o.data }) }) }),
                ] }),
            SP_JSX.jsxs(DFL.PanelSection, { title: t.layoutSection, children: [
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.guideLabel, description: t.guideDesc, checked: st.guide, onChange: (guide) => change({ guide }) }) }),
                    st.guide && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.effectsLabel, description: t.effectsDesc, checked: st.effects, onChange: (effects) => change({ effects }) }) })),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: t.cleanHomeLabel, description: t.cleanHomeDesc, checked: st.hideShelves, onChange: (hideShelves) => change({ hideShelves }) }) }),
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => change({ ...DEFAULT_SETTINGS, pins: st.pins, hiddenHome: st.hiddenHome, apps: st.apps }), children: t.resetDefaults }) }),
                ] }),
        ] }));
}
var index = definePlugin(() => {
    unloaded = false;
    const unregisterLaunchTracking = registerLaunchActionTracking();
    routerHook.addRoute(MY_GAMES_ROUTE, MyGamesRoute, { exact: true });
    routerHook.addRoute(GAME_ROUTE, GamePage, { exact: true });
    routerHook.addRoute(CUSTOMIZE_ROUTE, CustomizeHome, { exact: true });
    startClassRetry();
    // Render only once stored settings are in, so a disabled theme never flashes on at boot.
    let unsubscribe;
    initSettings().finally(() => {
        render();
        unsubscribe = subscribe(render);
    });
    return {
        name: "X-style Launcher",
        titleView: SP_JSX.jsx("div", { className: DFL.staticClasses.Title, children: "X-style Launcher" }),
        content: SP_JSX.jsx(Content, {}),
        icon: SP_JSX.jsx(FaXbox, {}),
        onDismount() {
            unloaded = true;
            unregisterLaunchTracking();
            syncLaunchGameInfoPatch();
            unsubscribe?.();
            if (retryTimer !== undefined)
                window.clearInterval(retryTimer);
            syncHomePatch();
            routerHook.removeRoute(MY_GAMES_ROUTE);
            routerHook.removeRoute(GAME_ROUTE);
            routerHook.removeRoute(CUSTOMIZE_ROUTE);
            removeCss();
        },
    };
});

export { index as default };
