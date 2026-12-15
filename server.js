require('dotenv/config');
const app = require('./src/app');
const config = require('./src/config');

/**
 * Démarre le serveur après connexion à la base de données.
 */
const start = async () => {
    await config.connectDB();
    app.listen(config.port, () => console.log(`Server running on port ${config.port}`));
};

start().catch((err) => {
    console.error('Échec du démarrage du serveur :', err);
    process.exit(1);
});
