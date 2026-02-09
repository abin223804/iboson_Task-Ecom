import User from '../models/User.js'


export const createUser = async (req, res) => {

    try {
        const user = new User(req.body);

        await user.save();
        res.status(201).json(user)

    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


export const getUsers = async (req, res) => {

    const users = await User.find();
    res.json(users)
}


export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)

        if (!user) return res.status(404).json({ error: 'User not found ' })

        res.json(user)

    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


export const updateUser = async (req, res) => {

    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, {
            new: true, runValidators: true
        })

        if (!user) return res.status(404).json({ error: 'User not found' })
        res.json(user)

    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


export const deleteUser = async (req, res) => {


    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) return res.status(404).json({ error: 'User not found' })
        res.json({ message: 'User Deleted' })



    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}