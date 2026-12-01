const express = require('express');
const cors = require('cors');
const session = require('express-session');
const bcrypt = require('bcrypt');
const db = require('./db');

const app = express();
const PORT = 3001;

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());

app.use(session({
    secret: 'quickbyte_student_session_secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 24
    }
}));

// CHECK AUTHENTICATION
function requireLogin(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: 'Please log in first.'
        });
    }

    next();
}

    app.post('/api/register', async (req, res) => {
    try {
        const { full_name, username, email, password } = req.body;

        if (!full_name || !username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please complete all fields.'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters.'
            });
        }

        const cleanName = full_name.trim();
        const cleanUsername = username.trim();
        const cleanEmail = email.trim().toLowerCase();

        db.get(
            `SELECT user_id FROM users
             WHERE LOWER(username) = LOWER(?)
             OR LOWER(email) = LOWER(?)`,
            [cleanUsername, cleanEmail],
            async (err, existingUser) => {
                if (err) {
                    return res.status(500).json({
                        success: false,
                        message: 'Database error.'
                    });
                }

                if (existingUser) {
                    return res.status(409).json({
                        success: false,
                        message: 'Username or email is already registered.'
                    });
                }

                try {
                    const hashedPassword = await bcrypt.hash(password, 12);

                    db.run(
                        `INSERT INTO users
                         (full_name, username, email, password, role)
                         VALUES (?, ?, ?, ?, 'student')`,
                        [
                            cleanName,
                            cleanUsername,
                            cleanEmail,
                            hashedPassword
                        ],
                        function (insertError) {
                            if (insertError) {
                                return res.status(500).json({
                                    success: false,
                                    message: 'Unable to create account.'
                                });
                            }

                            res.status(201).json({
                                success: true,
                                message: 'Registration successful!',
                                userId: this.lastID
                            });
                        }
                    );
                } catch (hashError) {
                    res.status(500).json({
                        success: false,
                        message: 'Password processing failed.'
                    });
                }
            }
        );
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error.'
        });
    }
});

app.post('/api/login', (req, res) => {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
        return res.status(400).json({
            success: false,
            message: 'Enter your username/email and password.'
        });
    }

    db.get(
        `SELECT user_id, full_name, username, email, password, role
         FROM users
         WHERE LOWER(username) = LOWER(?)
         OR LOWER(email) = LOWER(?)`,
        [identifier.trim(), identifier.trim()],
        async (err, user) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error.'
                });
            }

            if (!user || user.role !== 'student') {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid username/email or password.'
                });
            }

            try {
                const validPassword = await bcrypt.compare(
                    password,
                    user.password
                );

                if (!validPassword) {
                    return res.status(401).json({
                        success: false,
                        message: 'Invalid username/email or password.'
                    });
                }

                req.session.user = {
                    userId: user.user_id,
                    fullName: user.full_name,
                    username: user.username,
                    email: user.email,
                    role: user.role
                };

                res.json({
                    success: true,
                    message: 'Login successful!',
                    user: req.session.user
                });
            } catch (error) {
                res.status(500).json({
                    success: false,
                    message: 'Login failed.'
                });
            }
        }
    );
});

app.get('/api/me', requireLogin, (req, res) => {
    res.json({
        success: true,
        user: req.session.user
    });
});

app.post('/api/logout', requireLogin, (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Unable to log out.'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            success: true,
            message: 'Logged out successfully.'
        });
    });
});

app.listen(PORT, () => {
    console.log(`Quick-byte server running at http://localhost:${PORT}`);
});
