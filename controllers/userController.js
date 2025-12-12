const User = require('../models/userModel');

// Get all users
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.render('index', { users });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Show add user form
exports.showAddUser = (req, res) => {
    res.render('addUser');
};

// Create user
exports.createUser = async (req, res) => {
    try {
        const { name, email, age } = req.body;
        const user = new User({ name, email, age });
        await user.save();
        res.redirect('/');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Show edit user form
exports.showEditUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.render('editUser', { user });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Update user
exports.updateUser = async (req, res) => {
    try {
        const { name, email, age } = req.body;
        await User.findByIdAndUpdate(req.params.id, { name, email, age });
        res.redirect('/');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        res.status(500).send(err.message);
    }
};
