const errorHandler = (error, req, res, next) => {
    console.error(error);
    if (res.headersSent) return next(error);

    if (error.name === 'CastError') return res.status(400).json({ message: 'Invalid resource ID.' });
    if (error.name === 'ValidationError') return res.status(400).json({ message: error.message });
    if (error.code === 11000) return res.status(409).json({ message: 'A record with this email already exists.' });
    if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
        return res.status(400).json({ message: 'Request body must be valid JSON.' });
    }

    res.status(500).json({ message: 'Internal server error.' });
};

module.exports = errorHandler;
