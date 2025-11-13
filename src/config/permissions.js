export const PERMISSIONS = {
    // 🔍 Lecture et consultation
    VIEW: {
        DASHBOARD: 'moderation.dashboard.view',
        ADS_LIST: 'moderation.ads.list',
        AD_DETAILS: 'moderation.ads.details',
        USER_PROFILES: 'moderation.users.view',
        REPORTS: 'moderation.reports.view',
        ANALYTICS: 'moderation.analytics.view'
    },

    // ✏️ Actions de modération
    MODERATE: {
        ADS: 'moderation.ads.moderate',
        USERS: 'moderation.users.moderate',
        COMMENTS: 'moderation.comments.moderate',
        APPEALS: 'moderation.appeals.handle'
    },

    // ⚡ Actions critiques
    MANAGE: {
        USERS_BAN: 'moderation.users.ban',
        USERS_UNBAN: 'moderation.users.unban',
        ADS_DELETE: 'moderation.ads.delete',
        ADS_FEATURE: 'moderation.ads.feature',
        CONTENT_DELETE: 'moderation.content.delete'
    },

    // 👥 Gestion d'équipe
    TEAM: {
        MEMBERS_VIEW: 'moderation.team.members.view',
        MEMBERS_MANAGE: 'moderation.team.members.manage',
        ASSIGNMENTS: 'moderation.team.assignments.manage',
        PERFORMANCE: 'moderation.team.performance.view'
    },

    // ⚙️ Configuration
    CONFIG: {
        CATEGORIES: 'moderation.categories.manage',
        RULES: 'moderation.rules.manage',
        SETTINGS: 'moderation.settings.manage'
    }
};

// Rôles avec permissions prédéfinies
export const ROLE_PERMISSIONS = {
    CONTENT_MODERATOR: [
        PERMISSIONS.VIEW.DASHBOARD,
        PERMISSIONS.VIEW.ADS_LIST,
        PERMISSIONS.VIEW.AD_DETAILS,
        PERMISSIONS.MODERATE.ADS,
        PERMISSIONS.MODERATE.COMMENTS
    ],

    AD_MODERATOR: [
        ...ROLE_PERMISSIONS.CONTENT_MODERATOR,
        PERMISSIONS.MODERATE.APPEALS,
        PERMISSIONS.MANAGE.ADS_DELETE
    ],

    SUPPORT_MODERATOR: [
        PERMISSIONS.VIEW.DASHBOARD,
        PERMISSIONS.VIEW.USER_PROFILES,
        PERMISSIONS.VIEW.REPORTS,
        PERMISSIONS.MODERATE.USERS,
        PERMISSIONS.MANAGE.USERS_BAN
    ],

    QUALITY_ASSURANCE: [
        ...ROLE_PERMISSIONS.AD_MODERATOR,
        PERMISSIONS.VIEW.ANALYTICS,
        PERMISSIONS.TEAM.PERFORMANCE
    ],

    TEAM_LEAD: [
        ...ROLE_PERMISSIONS.QUALITY_ASSURANCE,
        PERMISSIONS.TEAM.MEMBERS_VIEW,
        PERMISSIONS.TEAM.ASSIGNMENTS,
        PERMISSIONS.CONFIG.CATEGORIES
    ],

    MODERATION_MANAGER: [
        ...ROLE_PERMISSIONS.TEAM_LEAD,
        PERMISSIONS.TEAM.MEMBERS_MANAGE,
        PERMISSIONS.CONFIG.RULES,
        PERMISSIONS.CONFIG.SETTINGS,
        PERMISSIONS.MANAGE.ADS_FEATURE
    ]
};