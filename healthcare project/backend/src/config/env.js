require('dotenv').config();

const getNumber = (value, fallback) => {
	const parsed = Number(value);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

module.exports = {
	PORT: getNumber(process.env.PORT, 5000),
	MONGODB_URI: process.env.MONGODB_URI || '',
	JWT_SECRET: process.env.JWT_SECRET || 'replace_me',
	ML_SERVICE_URL: process.env.ML_SERVICE_URL || 'http://localhost:8000',
	CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
};



