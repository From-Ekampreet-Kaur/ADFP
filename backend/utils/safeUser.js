const safeUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    applicationId: user.applicationId,
    role: user.role,
    status: user.status,
    isActive: user.isActive,
});

module.exports = safeUser;
