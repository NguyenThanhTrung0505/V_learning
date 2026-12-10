export const ADMIN_ROLES = ["GV", "QL", "ADMIN"];

export const isAdminRole = (role) =>
    typeof role === "string" && ADMIN_ROLES.includes(role.toUpperCase());
