const assert = require('node:assert/strict');
const test = require('node:test');

const { UNBOOKSTEP_PROJECT } = require('../src/lib/bootstrapFeaturedProjects');
const { ProjectModel } = require('../src/models/ProjectsModel');

test('Un BookStep featured project includes verified live URL, GitHub URL, and theme tint', () => {
  assert.equal(UNBOOKSTEP_PROJECT.liveLink, 'https://unbookstep.space');
  assert.equal(UNBOOKSTEP_PROJECT.githubLink, 'https://github.com/iamvivekverma/unbookstep');
  assert.equal(UNBOOKSTEP_PROJECT.tint, '#1d1d1f');
  assert.equal(UNBOOKSTEP_PROJECT.order, 1);
  assert.ok(UNBOOKSTEP_PROJECT.technologies.includes('Next.js 15'));
  assert.ok(UNBOOKSTEP_PROJECT.technologies.includes('Redis'));
});

test('ProjectModel schema supports card tint field', () => {
  const path = ProjectModel.schema.path('tint');
  assert.ok(path);
  assert.equal(path.instance, 'String');
});
