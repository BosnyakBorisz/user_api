const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('../config');
const userRepository = require('../repositories/user.repository');
const userService = require('../services/user.service');
const AppError = require('../utils/AppError');


const signToken = (user) => jwt.sign({ id: user.id, role: user.role }, config.jwt.secret, { expiresIn: config.jwt.expiresIn })

module.exports = {
    async register({ name, email, password }) {
        const user = await userService.create({ name, email, password, role: 'user' });
        return { user, token: signToken(user) };
    },
    async registerAdmin({ name, email, password }) {
        const user = await userService.create({
            name,
            email,
            password,
            role: 'admin'
        });
        return { user, token: signToken(user) };
    },
    async login({ email, password }) {
        if (!email || !password) throw new AppError('E-mail és jelszó kötelező!', 400);
        const user = await userRepository.findEmailWithPassword(email);
        if (!user || !await bcrypt.compare(password, user.password)) {
            throw new AppError('Hibás e-mail és jelszó!', 400);
        };
        const { password: _, ...safeUser } = user.toJSON();
        return { user: safeUser, token: signToken(user) };
    },
    verifyToken(token) {
        try {
            return jwt.verify(token, config.jwt.secret);
        } catch {
            throw new AppError('Érvénytelen vagy lejárt token!', 401);
        }
    }
}