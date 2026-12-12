import { User } from '../models/user.model.js';


const editProfile = async (req, res) => {
    const { _id } = req.user;
    if (!_id) {
        return res.status(400).json({ message: 'User ID is required' });
    }

    const { name, bio } = req.body || {};
    try {
        // Validate the input data
        if (!name && !bio) {
            return res.status(400).json({ message: 'Nothing changed' });
        }

        // Update the user profile in the database
        const updatedUser = await User.findByIdAndUpdate(_id, { fullName: name, bio }, { new: true }).select('-password -refreshToken');
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'Profile updated successfully', user: updatedUser });
    } catch (error) {
        res.status(500).json({ message: 'Error in updating profile' });
    }
}



export default editProfile;