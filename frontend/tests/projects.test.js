import assert from 'node:assert/strict';
import test from 'node:test';

import { FALLBACK_PROJECTS } from '../src/features/projects/data/fallbackProjects.js';

test('FALLBACK_PROJECTS places Un BookStep directly after EmberKids with live URL, GitHub, and theme tint', () => {
  const emberIndex = FALLBACK_PROJECTS.findIndex((p) => p.liveLink === 'https://emberkidschess.com');
  const unBookStepIndex = FALLBACK_PROJECTS.findIndex((p) => p.liveLink === 'https://unbookstep.space');

  assert.equal(emberIndex, 0);
  assert.equal(unBookStepIndex, 1);

  const project = FALLBACK_PROJECTS[unBookStepIndex];
  assert.equal(project.title.includes('Un BookStep'), true);
  assert.equal(project.githubLink, 'https://github.com/iamvivekverma/unbookstep');
  assert.equal(project.tint, '#1d1d1f');
  assert.equal(project.badge, 'Open source');
  assert.ok(project.fullDescription.includes('unbookstep.space'));
});
