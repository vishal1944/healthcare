require('dotenv').config();
const mongoose = require('mongoose');
const path = require('path');

const { MONGODB_URI } = require('../config/env');
const Prediction = require(path.join(__dirname, '..', 'models', 'Prediction'));

if (!MONGODB_URI) {
	console.error('Missing MONGODB_URI');
	process.exit(1);
}

(async () => {
	try {
		await mongoose.connect(MONGODB_URI);
		const res = await Prediction.deleteMany({ isSample: true });
		console.log(`Deleted ${res.deletedCount} sample prediction records.`);
		process.exit(0);
	} catch (err) {
		console.error('Purge sample data failed:', err);
		process.exit(1);
	}
})();



