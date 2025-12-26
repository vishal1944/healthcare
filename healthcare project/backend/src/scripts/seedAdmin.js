require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');

const { MONGODB_URI } = require('../config/env');
const User = require(path.join(__dirname, '..', 'models', 'User'));

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@health.local';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@12345';

if (!MONGODB_URI) {
	console.error('Missing MONGODB_URI');
	process.exit(1);
}

(async () => {
	try {
		await mongoose.connect(MONGODB_URI);
		const existing = await User.findOne({ email: ADMIN_EMAIL });

		if (existing) {
			if (process.argv.includes('--reset')) {
				const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
				existing.passwordHash = passwordHash;
				existing.role = 'admin';
				await existing.save();
				console.log(`Admin password reset for ${ADMIN_EMAIL}`);
			} else {
				console.log(`Admin already exists: ${ADMIN_EMAIL}`);
			}
			process.exit(0);
		}

		const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
		await User.create({ email: ADMIN_EMAIL, passwordHash, role: 'admin' });
		console.log(`Admin created: ${ADMIN_EMAIL}`);
		process.exit(0);
	} catch (err) {
		console.error('Seed admin failed:', err);
		process.exit(1);
	}
})();



