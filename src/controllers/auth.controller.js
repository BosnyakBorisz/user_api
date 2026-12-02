const authService = require('../services/auth.service');
const userService = require('../services/user.service');

module.exports = {
    register: async (req, res) => res.status(200).json(await authService.register(req.body)),
    registerAdmin: async (req, res) =>
        res.status(201).json(await authService.registerAdmin(req.body)),
    login: async (req, res) => res.json(await authService.login(req.body)),
    me: async (req, res) => res.json(await userService.getById(req.user.id))
}
