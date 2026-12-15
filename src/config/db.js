const mongoose = require('mongoose');
const { env } = require('./env');

/**
 * Ouvre la connexion Mongoose vers la base de données.
 */
const connectDB = async () => {
    await mongoose.connect(env.mongoUri);
    console.log('MongoDB connected successfully');
};

module.exports = { connectDB };
