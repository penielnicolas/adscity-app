export const logos = {
    textBlueWithoutBg: require('../assets/icons/blue-no-bg.png'),
    letterWhiteBgBlue: require('../assets/icons/logo-letter-bg.png'),
    letterBlueBgWhite: require('../assets/icons/logo-letter-light.png'),
    textWhiteBgBlue: require('../assets/icons/logo-text-bg.png'),
    textBlueBgWhite: require('../assets/icons/logo-text-light.png'),
    textWhiteWithoutBg: require('../assets/icons/white-no-bg.png'),
};

export const apps = [
    {
        icon: "A",
        name: "Annonces",
        url: process.env.REACT_APP_ADS_URL,
    },
    {
        icon: "C",
        name: "Compte",
        url: process.env.REACT_APP_ACCOUNT_URL,
    },
    {
        icon: "R",
        name: "Recherche",
        url: process.env.REACT_APP_HOME_URL,
    },
    // {
    //     icon: "B",
    //     name: "Beauty",
    //     url: process.env.REACT_APP_BEAUTY_URL,
    //     keywords: ["coiffure", "beauté", "salon", "esthétique", "massage", "soin"]
    // },
    // {
    //     icon: "C",
    //     name: "Chat",
    //     url: process.env.REACT_APP_CHAT_URL,
    //     keywords: ["message", "discuter", "contact", "communauté"]
    // },
    // {
    //     icon: "J",
    //     name: "Jobs",
    //     url: "https://jobs.adscity.net",
    //     keywords: ["emploi", "travail", "carrière", "recrutement", "cv"]
    // },
    // {
    //     icon: "L",
    //     name: "Logis",
    //     url: "https://logis.adscity.net",
    //     keywords: ["livraison", "transport", "colis", "déménagement", "logistique"]
    // },
    // {
    //     icon: "P",
    //     name: "Pharma",
    //     url: process.env.REACT_APP_PHARMA_URL,
    //     keywords: ["médicament", "santé", "pharmacie", "ordonnance", "soin"]
    // },
    // {
    //     icon: "Y",
    //     name: "Yeli",
    //     url: "https://yeli.adscity.net",
    //     keywords: ["social", "ami", "profil", "publication", "réseau"]
    // },
];

// Fonction de recherche intelligente
export const intelligentSearch = (query) => {
    const lowerQuery = query.toLowerCase().trim();

    if (!lowerQuery) return [];

    // 1. Recherche par nom d'application exact
    const exactAppMatch = apps.find(app =>
        app.name.toLowerCase() === lowerQuery
    );
    if (exactAppMatch) return [exactAppMatch];

    // 2. Recherche par mots-clés
    const keywordMatches = apps.filter(app =>
        app.keywords.some(keyword =>
            lowerQuery.includes(keyword.toLowerCase())
        )
    );

    // 3. Recherche par nom partiel
    const partialMatches = apps.filter(app =>
        app.name.toLowerCase().includes(lowerQuery) ||
        lowerQuery.includes(app.name.toLowerCase())
    );

    // Fusionner et dédupliquer les résultats
    const allMatches = [...keywordMatches, ...partialMatches];
    const uniqueMatches = allMatches.filter((app, index, self) =>
        index === self.findIndex(a => a.name === app.name)
    );

    return uniqueMatches.slice(0, 5); // Limiter à 5 résultats
};

export const currentUser = {
    firstName: "Nicolas",
    lastName: "N'DAH",
    displayName: "Nicolas N'DAH",
    email: "nicolas@gmail.com",
    phone: "8 (901) 708-70-27",
    avatar: require('../imgs/avatar.png'),
    addresses: {
        home: "2-ya Krasnodarskaya 113, 1",
        work: null
    },
    wallet: {
        balance: 0
    }
};