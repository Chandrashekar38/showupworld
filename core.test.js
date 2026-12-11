import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stats, streaks, newDemo, AWARDS } from './core.js';

test('sample comeback begins unresolved and is earned after returning', () => {
  const { logs, current } = newDemo();
  assert.deepEqual(stats(logs, current, false), {returned:0, late:0, open:true, episode:2,rate:null});
  assert.equal(stats({...logs,[current]:'done'},current,false).rate,100);
});

test('day two counts, later returns do not; consecutive misses are one break', () => {
  assert.equal(stats({0:'missed',1:'missed',2:'done'},2,true).returned,1);
  const late=stats({0:'missed',1:'missed',3:'done'},3,true);
  assert.equal(late.late,1);
  assert.equal(late.rate,0);
});

test('an elapsed unlogged day is a miss but today is still open', () => {
  const result=stats({0:'done'},2,true);
  assert.equal(result.episode,1);
  assert.equal(result.open,true);
});

test('a finished trial counts its final unlogged day as missed', () => {
  assert.equal(stats({0:'done'},1,true,true).episode,1);
});

test('an earned streak remains when the current streak resets', () => {
  const logs={0:'done',1:'done',2:'done',3:'missed'};
  assert.deepEqual(streaks(logs,3),{run:0,best:3});
  assert.deepEqual(streaks({...logs,4:'done'},4),{run:1,best:3});
});

test('all streak thresholds are defined and the full trial can earn the top badge', () => {
  assert.deepEqual(AWARDS.filter(x=>x.days).map(x=>x.days),[3,7,14,30]);
  assert.equal(streaks(Object.fromEntries(Array.from({length:30},(_,i)=>[i,'done'])),29).best,30);
});

