const mongoose = require('mongoose');
const { ProjectModel } = require('../models/ProjectsModel');
const { invalidatePublicProjectsCache } = require('../controllers/ProjectsController');

const SEED_FLAG_KEY = 'seed_unbookstep_v1';
const UNBOOKSTEP_ID = new mongoose.Types.ObjectId('6a411c1431fb29ed7da0a501');

const seedFlagSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    appliedAt: { type: Date, default: Date.now },
  },
  { versionKey: false },
);

const PortfolioSeedFlagModel =
  mongoose.models.PortfolioSeedFlag || mongoose.model('PortfolioSeedFlag', seedFlagSchema);

const UNBOOKSTEP_PROJECT = {
  _id: UNBOOKSTEP_ID,
  title: 'Un BookStep — Open Tech Learning & Mentorship Platform',
  description:
    'A full-stack engineering learning platform featuring structured video courses, documentation-style written tutorials, AI study & mentor studio assistants, and community Q&A.',
  fullDescription:
    'Un BookStep (unbookstep.space) is a production-grade open tech learning platform built with Next.js 15, React 19, TypeScript, Express, MongoDB, and Redis.\n\nIt supports structured video courses alongside documentation-style written tutorials with syntax-highlighted code blocks, reading-time estimation, and live progress tracking. The platform includes two-step email OTP mentor onboarding, a dual-role Mentor & Admin Course Studio with curriculum readiness checks and review moderation workflows, community discussions, and multi-provider AI assistants (Groq, OpenRouter, Gemini) for grounded student Q&A, interactive quizzes, mentor application drafting, and Markdown syllabus planning—hardened with HttpOnly rotating JWTs, Argon2, CSRF protection, RBAC with stealth admin isolation, per-request CSP nonces, and SSR SEO/JSON-LD.',
  technologies: [
    'Next.js 15',
    'React 19',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'Express',
    'MongoDB',
    'Redis',
    'Multi-LLM AI',
    'JWT & RBAC',
    'CSP & SEO',
  ],
  badge: 'Open source',
  tint: '#1d1d1f',
  liveLink: 'https://unbookstep.space',
  githubLink: 'https://github.com/iamvivekverma/unbookstep',
  order: 1,
};

async function ensureFeaturedUnBookStep() {
  const alreadySeeded = await PortfolioSeedFlagModel.exists({ key: SEED_FLAG_KEY });
  if (alreadySeeded) {
    return false;
  }

  const existing = await ProjectModel.findOne({
    $or: [
      { _id: UNBOOKSTEP_ID },
      { liveLink: UNBOOKSTEP_PROJECT.liveLink },
      { title: /un\s*bookstep/i },
    ],
  })
    .select('_id')
    .lean();

  if (!existing) {
    await ProjectModel.updateMany({ order: { $gte: 1 } }, { $inc: { order: 1 } });
    await ProjectModel.create(UNBOOKSTEP_PROJECT);
    invalidatePublicProjectsCache();
  }

  await PortfolioSeedFlagModel.findOneAndUpdate(
    { key: SEED_FLAG_KEY },
    { $setOnInsert: { key: SEED_FLAG_KEY, appliedAt: new Date() } },
    { upsert: true },
  );

  return !existing;
}

module.exports = {
  UNBOOKSTEP_PROJECT,
  ensureFeaturedUnBookStep,
};
