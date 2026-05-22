export const TEXTS = {
    SIGNUP: {
        title: "Create account",
        subtitle: "Join your team on TaskFlow",

        fullNameLabel: "Full name",
        fullNamePlaceholder: "Arjun Mehta",
        fullNameRequired: "Full name is required",

        emailLabel: "Work email",
        emailPlaceholder: "name@company.com",
        emailRequired: "Email is required",

        passwordLabel: "Password",
        passwordPlaceholder: "Password",
        passwordRequired: "Password is required",

        confirmPasswordLabel: "Confirm password",
        confirmPasswordPlaceholder: "Confirm password",
        confirmPasswordRequired: "Confirm password is required",

        termsText: "I agree to",
        termsOfService: "Terms of Service",
        privacyPolicy: "Privacy Policy",

        buttonTitle: "Create account",

        footerText: "Already have an account?",
        signIn: "Sign in",
    },
    LOGIN: {
        appName: "TaskFlow",
        subtitle: "Collaborate. Ship. Repeat.",

        emailLabel: "Email Address",
        emailPlaceholder: "you@company.com",
        emailRequired: "Email is required",

        passwordLabel: "Password",
        passwordPlaceholder: "Password",
        passwordRequired: "Password is required",

        forgotPassword: "Forgot password?",

        buttonTitle: "Sign in",

        continueWith: "OR CONTINUE WITH",

        googleButtonTitle: "Sign in with Google",

        footerText: "Don't have an account?",
        signUp: "Sign up",

    },
    HOME: {
        greeting: "Good morning 👋",
        userName: "Arjun Mehta",
        stats: [
            { value: "12", label: "My Tasks" },
            { value: "5", label: "Done Today" },
            { value: "3", label: "Overdue" },
        ],
        featured: {
            badge: "Priority Focus",
            title: "Review UI Design for Onboarding Flow",
            subtitle: "Due by 2:00 PM today",
            button: "Start Task",
        },
        projectsTitle: "My Projects",
        seeAll: "See all",
        projects: [
            {
                title: "Mobile App Redesign",
                tag: "Active",
                tagColor: "green",
                progressLabel: "Progress",
                progress: 0.68,
                members: ["A", "M", "S"],
            },
            {
                title: "Backend API v2",
                tag: "At Risk",
                tagColor: "orange",
                progressLabel: "Progress",
                progress: 0.42,
                members: ["K", "R"],
            },
        ],
        upcomingTitle: "Upcoming Today",
        timeline: [
            { time: "11:00 AM", title: "Design Sync with Mobile Team" },
            { time: "01:30 PM", title: "Sprint Planning Phase 2" },
        ],
    },
    CREATE_PROJECT: {
        projectNameLabel: "Project name *",
        projectNamePlaceholder:
            "Website Relaunch 2025",
        projectNameRequired:
            "Project name is required",

        descriptionLabel: "Description",
        descriptionPlaceholder:
            "Add a description...",
        descriptionRequired:
            "Description is required",

        colorTagLabel: "Color tag",

        dueDateLabel: "Due date",
        selectDatePlaceholder:
            "Select date",

        inviteMembersLabel:
            "Invite members",

        createProjectButton:
            "Create Project",
    },
    PROFILE: {
        accountSettings:
            "ACCOUNT SETTINGS",

        preferences: "PREFERENCES",

        editProfile: "Edit Profile",

        changePassword:
            "Change Password",

        darkMode: "Dark mode",

        language: "Language",

        selectedLanguage:
            "English",

        signOut: "Sign out",
    },

}