const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const { PORT, MONGODB_URI, CORS_ORIGIN } = require('./config/env');
const { connectToDatabase } = require('./config/db');

async function startServer() {
	await connectToDatabase(MONGODB_URI);

	const app = express();
	app.use(helmet());
	app.use(express.json());
	app.use(cors({ origin: CORS_ORIGIN, credentials: true }));

	app.get('/health', (_req, res) => {
		res.json({ status: 'ok' });
	});

	app.use((_req, res) => {
		res.status(404).json({ error: 'Not Found' });
	});

	app.listen(PORT, () => {
		console.log(`Backend running on http://localhost:${PORT}`);
	});
}

startServer().catch((err) => {
	console.error('Failed to start server:', err);
	process.exit(1);
});



