const ROUTES = {
    INDEX: "index",
    TABS: "(tabs)",
    AUTH: "(auth)",
    auth: {
        SIGNUP: "(auth)/signup",
        LOGIN: "(auth)/login",
    },
    ADD_PROJECT: "add-project",
}

const ROUTES_PATH = {
    auth: {
        SIGNUP: "/signup",
        LOGIN: "/login",
    },
    home:"/(tabs)/home",
    addProject: "/add-project",
} as const

export { ROUTES, ROUTES_PATH }