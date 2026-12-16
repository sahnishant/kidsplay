import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const id = 'animals.homes.match.story-pair.generated.001';
const recipe = read('content/recipes/animal-home-story-activities.json').find(row => row.id === id);
assert.ok(recipe, 'tutorial recipe is missing');
assert.equal(recipe.sourceRef, 'knowledge.animals.homes.001');
assert.equal(recipe.engine, 'drag_to_target@1');
assert.deepEqual(recipe.entryIds, ['dog-kennel', 'rabbit-burrow']);
const question = read('content/questions/__generated-from-knowledge.json').find(row => row.id === id);
assert.ok(question, 'compile knowledge first: node scripts/compile-knowledge.mjs');
assert.equal(question.interaction.type, 'drag_to_target');
assert.deepEqual(question.solution.assignments, {
  'dog-kennel:subject': 'dog-kennel:object',
  'rabbit-burrow:subject': 'rabbit-burrow:object'
});
assert.ok(read('content/packs/free-animals.json').questionRefs.includes(id));

// The follow-up pair is a separate recipe over existing canonical rows.
const secondId = 'animals.homes.match.story-pair.generated.002';
const secondRecipe = read('content/recipes/animal-home-story-activities.json').find(row => row.id === secondId);
assert.ok(secondRecipe, 'second animal-homes story pair is missing');
assert.equal(secondRecipe.sourceRef, 'knowledge.animals.homes.001');
assert.equal(secondRecipe.engine, 'drag_to_target@1');
assert.deepEqual(secondRecipe.entryIds, ['horse-stable', 'cow-shed']);
const secondQuestion = read('content/questions/__generated-from-knowledge.json').find(row => row.id === secondId);
assert.ok(secondQuestion, 'second story pair was not compiled');
assert.equal(secondQuestion.interaction.type, 'drag_to_target');
assert.deepEqual(secondQuestion.solution.assignments, {
  'horse-stable:subject': 'horse-stable:object',
  'cow-shed:subject': 'cow-shed:object'
});
assert.ok(read('content/packs/free-animals.json').questionRefs.includes(secondId));
console.log('PASS: animal-homes story pairs, compiled answers and free pack references agree.');
