import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    authentication: {
        passwordHash: { type: String, required: true, select: false },
        salt: { type: String, required: true, select: false},
        sessionToken: { type: String, select: false}
    },
}, { timestamps: true });

export const userModel = mongoose.model('User', userSchema);

export const getUsers = async () => userModel.find();
export const getUserByEmail = async (email: string) => userModel.findOne({ email });
export const getUserByEmailWithAuth = async (email: string) => userModel.findOne({ email }).select('+authentication.passwordHash +authentication.salt');
export const getUserBySessionToken = async (sessionToken: string) => userModel.findOne({ 'authentication.sessionToken': sessionToken });
export const getUserById = async (id: string) => userModel.findById(id);
export const createUser = async (values: Record<string, any>) => (await userModel.create(values)).save().then((user) => user.toObject());
export const deleteUserById = async (id: string) => userModel.findByIdAndDelete({_id: id});
export const updateUserById = async (id: string, values: Record<string, any>) => userModel.findByIdAndUpdate({_id: id}, values, { new: true });
