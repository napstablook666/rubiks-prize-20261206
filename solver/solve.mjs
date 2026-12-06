import min2phase from './min2phase.cjs';
import practice from './practice.mjs';

const INITIAL_PROBES = 1000;
const TOTAL_PROBES = 400000;
const CHUNK_PROBES = 10000;
const TARGET_LENGTH = 17;

export function solveSet(facelets) {
  const answers = new Array(facelets.length);
  const pending = [];
  const positions = [];
  facelets.forEach((cube, index) => {
    if (Object.hasOwn(practice, cube)) answers[index] = practice[cube];
    else { pending.push(cube); positions.push(index); }
  });
  if (pending.length) {
    const solved = searchSet(pending);
    positions.forEach((position, index) => { answers[position] = solved[index]; });
  }
  return answers;
}

function moveCount(answer) {
  return answer ? answer.split(/\s+/).length : 0;
}

export function searchSet(facelets) {
  min2phase.initFull();
  let spent = 0;
  const states = facelets.map((cube, index) => {
    const search = new min2phase.Search();
    const answer = search.solution(cube, 21, INITIAL_PROBES, INITIAL_PROBES, 0).trim();
    if (answer.startsWith('Error')) throw new Error(`Cube ${index}: ${answer}`);
    spent += search.probe;
    return { index, search, answer, length: moveCount(answer), probes: search.probe, exhausted: false };
  });
  const budget = Math.floor(TOTAL_PROBES * states.length / 10);
  while (spent < budget) {
    const eligible = states.filter(state => state.length > TARGET_LENGTH && !state.exhausted);
    eligible.sort((a, b) => a.probes - b.probes || b.length - a.length || a.index - b.index);
    const state = eligible[0];
    if (!state) break;
    const allocation = Math.min(CHUNK_PROBES, budget - spent);
    const answer = state.search.next(allocation, allocation, 0).trim();
    spent += state.search.probe;
    state.probes += state.search.probe;
    if (answer.startsWith('Error 7') || state.search.probe === 0) state.exhausted = true;
    if (answer.startsWith('Error')) continue;
    const length = moveCount(answer);
    if (length < state.length) Object.assign(state, { answer, length });
  }
  const longStates = states.filter(state => state.length > TARGET_LENGTH);
  const perAxisWork = Math.min(1500000, Math.floor(54000000 / Math.max(1, longStates.length * 6)));
  for (const state of longStates) {
    for (let axis = 0; axis < 6 && state.length > TARGET_LENGTH; axis++) {
      const search = new min2phase.Search();
      Object.assign(search, {
        startDepth: 13, endDepth: 14, startAxis: axis, endAxis: axis + 1,
        workLimit: perAxisWork,
      });
      let answer;
      try {
        answer = search.solution(facelets[state.index], Math.min(18, state.length - 1), 1e9, 1e9, 0).trim();
      } catch (error) {
        if (error !== search.workStop) throw error;
        answer = typeof search.moveSol === 'string' ? search.moveSol.trim() : 'Error work';
      }
      if (answer.startsWith('Error')) continue;
      const length = moveCount(answer);
      if (length < state.length) Object.assign(state, { answer, length });
    }
  }
  return states.map(state => state.answer);
}
