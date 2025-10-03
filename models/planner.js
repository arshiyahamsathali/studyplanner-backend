import mongoose from 'mongoose';

const studyDaySchema = new mongoose.Schema({
  date: String,
  study: [
    {
      subject: String,
      hours: Number,
    },
  ],
});

const studyPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  examDate: String,
  dailyHours: Number,
  subjects: [
    {
      name: String,
      strength: String,
      difficulty: String,
    },
  ],
  plan: [studyDaySchema],
  weeklySummary: Object,
});

const StudyPlan = mongoose.model('StudyPlan', studyPlanSchema);

export default StudyPlan;
