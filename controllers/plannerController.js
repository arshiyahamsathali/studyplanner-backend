import StudyPlan from '../models/planner.js';

const saveStudyPlan = async (req, res) => {
  const { examDate, dailyHours, subjects, plan, weeklySummary } = req.body;

  try {
    const newPlan = new StudyPlan({
      userId: req.userId,
      examDate,
      dailyHours,
      subjects,
      plan,
      weeklySummary,
    });

    await newPlan.save();
    res.status(201).json({ message: 'Study plan saved successfully!' });
  } catch (error) {
    res.status(500).json({ error: 'Error saving study plan' });
  }
};

const getUserPlans = async (req, res) => {
  try {
    const plans = await StudyPlan.find({ userId: req.userId });
    res.status(200).json(plans);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching plans' });
  }
};

export { saveStudyPlan, getUserPlans };
