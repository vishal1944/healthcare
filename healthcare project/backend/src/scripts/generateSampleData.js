require('dotenv').config();
const mongoose = require('mongoose');
const path = require('path');
const { faker } = require('@faker-js/faker');

const { MONGODB_URI } = require('../config/env');
const Prediction = require(path.join(__dirname, '..', 'models', 'Prediction'));

const DEFAULT_COUNT = 250;

if (!MONGODB_URI) {
	console.error('Missing MONGODB_URI');
	process.exit(1);
}

function randInt(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDateInLastNDays(days) {
	const now = new Date();
	const past = new Date(now.getTime() - randInt(0, days) * 24 * 60 * 60 * 1000);
	past.setHours(randInt(0, 23), randInt(0, 59), randInt(0, 59), randInt(0, 999));
	return past;
}

function choose(arr) {
	return arr[Math.floor(Math.random() * arr.length)];
}

function generateOne() {
	const gender = choose(['male', 'female']);
	const age = randInt(18, 85);
	const bmi = Math.round((18 + Math.random() * 17) * 10) / 10; // 18 - 35
	const sugarLevel = randInt(70, 220); // mg/dL
	const bloodPressure = randInt(95, 180); // systolic approximation
	const heartRate = randInt(55, 120); // bpm

	const symptomsPool = [
		'fatigue',
		'frequent urination',
		'increased thirst',
		'blurred vision',
		'chest pain',
		'shortness of breath',
		'headache',
		'dizziness',
		'nausea',
		'sweating',
		'ankle swelling',
		'dry mouth',
	];
	const pickedSymptoms = Array.from({ length: randInt(1, 4) }, () => choose(symptomsPool));
	const symptomsText = Array.from(new Set(pickedSymptoms)).join(', ');

	let condition = 'Healthy';
	let probability = 0.25;

	if (sugarLevel >= 160 || (sugarLevel >= 140 && symptomsText.includes('frequent urination'))) {
		condition = 'Diabetes';
		probability = Math.min(0.6 + (sugarLevel - 140) / 200, 0.95);
	} else if (bloodPressure >= 145 || (bloodPressure >= 135 && symptomsText.includes('headache'))) {
		condition = 'Hypertension';
		probability = Math.min(0.55 + (bloodPressure - 130) / 150, 0.9);
	} else if ((heartRate >= 105 || bmi >= 32) && symptomsText.includes('chest pain')) {
		condition = 'Heart Disease';
		probability = 0.6 + Math.random() * 0.25;
	} else if (bmi >= 30) {
		condition = 'Obesity Risk';
		probability = 0.5 + (bmi - 30) / 20;
	} else {
		condition = 'Healthy';
		probability = 0.2 + Math.random() * 0.3;
	}

	const recs = {
		Diabetes: [
			'Reduce refined sugars and carbs',
			'30 minutes of daily exercise',
			'Monitor blood glucose regularly',
		],
		Hypertension: [
			'Reduce salt intake',
			'Manage stress and sleep',
			'Check BP twice weekly',
		],
		'Heart Disease': [
			'Consult a cardiologist',
			'Avoid strenuous activity until cleared',
			'Maintain a heart-healthy diet',
		],
		'Obesity Risk': [
			'Calorie deficit + high-protein diet',
			'Daily walking routine',
			'Track weight weekly',
		],
		Healthy: [
			'Maintain balanced diet',
			'Regular physical activity',
			'Annual health checkups',
		],
	};

	return {
		patient: {
			name: faker.person.fullName(),
			age,
			gender,
			contact: faker.phone.number(),
		},
		vitals: {
			bloodPressure,
			sugarLevel,
			heartRate,
			bmi,
		},
		symptoms: symptomsText,
		result: {
			condition,
			probability: Math.round(probability * 100) / 100,
			recommendations: recs[condition],
		},
		isSample: true,
		createdAt: randomDateInLastNDays(60),
	};
}

(async () => {
	try {
		const countArgIndex = process.argv.findIndex((a) => a === '--count');
		const count = countArgIndex !== -1 ? parseInt(process.argv[countArgIndex + 1], 10) || DEFAULT_COUNT : DEFAULT_COUNT;

		await mongoose.connect(MONGODB_URI);
		const docs = Array.from({ length: count }, () => generateOne());
		await Prediction.insertMany(docs, { ordered: false });
		console.log(`Inserted ${docs.length} sample prediction records.`);
		process.exit(0);
	} catch (err) {
		console.error('Generate sample data failed:', err);
		process.exit(1);
	}
})();


