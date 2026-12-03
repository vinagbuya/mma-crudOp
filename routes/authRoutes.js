const express = require('express');
const bcrypt = require('bcryptjs');
const { promisify } = require('util');

const router = express.Router();
const compare = promisify(bcrypt.compare);
let passwordHashPromise;

function getAdminPasswordHash() {
    if (!passwordHashPromise) {
        const password = process.env.ADMIN_PASSWORD;
        if (!password) throw new Error('ADMIN_PASSWORD is not configured.');
        passwordHashPromise = bcrypt.hash(password, 12);
    }
    return passwordHashPromise;
}

router.post('/login', async (req, res, next) => {
    const { username, password } = req.body || {};
    if (typeof username !== 'string' || typeof password !== 'string' ||
        username.length < 1 || username.length > 128 || password.length < 1 || password.length > 1024) {
        return res.status(400).json({ message: 'Enter a valid username and password.' });
    }

    try {
        const configuredUsername = process.env.ADMIN_USERNAME;
        const passwordHash = await getAdminPasswordHash();
        const passwordMatches = await compare(password, passwordHash);
        if (!configuredUsername || username !== configuredUsername || !passwordMatches) {
            return res.status(401).json({ message: 'Invalid username or password.' });
        }

        req.session.regenerate((error) => {
            if (error) return next(error);
            req.session.admin = { username: configuredUsername, role: 'Administrator' };
            req.session.save((saveError) => {
                if (saveError) return next(saveError);
                return res.status(200).json({ authenticated: true, user: { username: configuredUsername, role: 'Administrator' } });
            });
        });
    } catch (error) {
        next(error);
    }
});

router.post('/logout', (req, res, next) => {
    req.session.destroy((error) => {
        if (error) return next(error);
        res.clearCookie(process.env.SESSION_COOKIE_NAME || 'connect.sid', { path: '/' });
        return res.status(200).json({ message: 'Signed out successfully.' });
    });
});

router.get('/me', (req, res) => {
    const admin = req.session?.admin;
    if (admin?.role !== 'Administrator') return res.status(401).json({ authenticated: false });
    return res.status(200).json({ authenticated: true, user: { username: admin.username, role: admin.role } });
});

module.exports = router;
