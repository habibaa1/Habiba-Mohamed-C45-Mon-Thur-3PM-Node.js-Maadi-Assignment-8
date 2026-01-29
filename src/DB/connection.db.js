import mongoose from 'mongoose'

export const authenticateDB = async() =>{
    try {
    await mongoose.connect(process.env.DB_URI, {
    serverSelectionTimeoutMS: 30000,
    });
        console.log(`Database connected successfully`);
    } catch (error) {
        console.log(`Error while connecting to database ${ error}`);
    }      
}
