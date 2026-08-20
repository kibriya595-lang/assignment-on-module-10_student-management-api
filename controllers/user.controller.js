const User = require("../models/user.model");

const createUser = async (req, res) => {
    try {
        const info = req.body;

        const newUser = await User.create(info);
        if (newUser) {
            res.status(201).json({
                success: true,
                message: "User created successfully.",
                data: newUser
            });
        } else {
            res.json({
                error: "Invalid info."
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "500 Internal server error.!"
        });
    };
};

module.exports = {
    createUser
};