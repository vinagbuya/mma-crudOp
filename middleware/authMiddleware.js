const requireAdmin = (req, res, next) => {
    if (req.session?.admin?.role === 'Administrator') return next();
    return res.status(401).json({ message: 'Authentication required.' });
};

module.exports = { requireAdmin };
