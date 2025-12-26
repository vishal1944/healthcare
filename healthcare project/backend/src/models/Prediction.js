const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },
		age: { type: Number, required: true },
		gender: { type: String, enum: ['male', 'female'], required: true },
		contact: { type: String },
	},
	{ _id: false }
);

const VitalsSchema = new mongoose.Schema(
	{
		bloodPressure: { type: Number, required: true },
		sugarLevel: { type: Number, required: true },
		heartRate: { type: Number, required: true },
		bmi: { type: Number, required: true },
	},
	{ _id: false }
);

const ResultSchema = new mongoose.Schema(
	{
		condition: { type: String, required: true },
		probability: { type: Number, required: true },
		recommendations: { type: [String], default: [] },
	},
	{ _id: false }
);

const PredictionSchema = new mongoose.Schema(
	{
		patient: { type: PatientSchema, required: true },
		vitals: { type: VitalsSchema, required: true },
		symptoms: { type: String, default: '' },
		result: { type: ResultSchema, required: true },
		isSample: { type: Boolean, default: false, index: true },
		createdAt: { type: Date, default: () => new Date() },
	},
	{ versionKey: false }
);

PredictionSchema.index({ 'patient.name': 'text', symptoms: 'text', 'result.condition': 'text' });

module.exports = mongoose.model('Prediction', PredictionSchema);


