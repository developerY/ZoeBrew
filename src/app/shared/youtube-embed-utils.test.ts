import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildYouTubeEmbedUrl,
  clampVolume,
  createYouTubeCommand,
  extractYouTubeVideoId,
  parseYouTubePlayerMessage,
} from './youtube-embed-utils';

test('extractYouTubeVideoId parses youtu.be, watch, embed, shorts, and raw IDs strictly', () => {
  assert.equal(extractYouTubeVideoId('https://youtu.be/uCV6XlQ6odM'), 'uCV6XlQ6odM');
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/watch?v=uCV6XlQ6odM&t=12s'), 'uCV6XlQ6odM');
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/embed/uCV6XlQ6odM'), 'uCV6XlQ6odM');
  assert.equal(extractYouTubeVideoId('https://youtube.com/shorts/uCV6XlQ6odM'), 'uCV6XlQ6odM');
  assert.equal(extractYouTubeVideoId('uCV6XlQ6odM'), 'uCV6XlQ6odM');

  assert.equal(extractYouTubeVideoId('https://evil.example/uCV6XlQ6odM'), null);
  assert.equal(extractYouTubeVideoId('javascript:alert(1)'), null);
  assert.equal(extractYouTubeVideoId('too-short'), null);
  assert.equal(extractYouTubeVideoId(''), null);
});

test('buildYouTubeEmbedUrl produces a controlled JS-API-enabled embed URL', () => {
  const url = buildYouTubeEmbedUrl('https://youtu.be/uCV6XlQ6odM', 'https://zoebrew.com');
  assert.ok(url);
  assert.ok(url.startsWith('https://www.youtube.com/embed/uCV6XlQ6odM?'));
  assert.ok(url.includes('enablejsapi=1'));
  assert.ok(url.includes('controls=1'));
  assert.ok(url.includes('origin=https%3A%2F%2Fzoebrew.com'));

  assert.equal(buildYouTubeEmbedUrl('https://not-youtube.com/video'), null);
});

test('createYouTubeCommand serializes play, pause, mute, unMute, and setVolume commands', () => {
  assert.deepEqual(JSON.parse(createYouTubeCommand('playVideo')), {
    event: 'command',
    func: 'playVideo',
    args: [],
  });
  assert.deepEqual(JSON.parse(createYouTubeCommand('pauseVideo')), {
    event: 'command',
    func: 'pauseVideo',
    args: [],
  });
  assert.deepEqual(JSON.parse(createYouTubeCommand('mute')), {
    event: 'command',
    func: 'mute',
    args: [],
  });
  assert.deepEqual(JSON.parse(createYouTubeCommand('unMute')), {
    event: 'command',
    func: 'unMute',
    args: [],
  });
  assert.deepEqual(JSON.parse(createYouTubeCommand('setVolume', [75])), {
    event: 'command',
    func: 'setVolume',
    args: [75],
  });
});

test('clampVolume and parseYouTubePlayerMessage handle valid and invalid inputs safely', () => {
  assert.equal(clampVolume(-10), 0);
  assert.equal(clampVolume(150), 100);
  assert.equal(clampVolume(64.6), 65);
  assert.equal(clampVolume(Number.NaN), 100);

  const infoMsg = JSON.stringify({
    event: 'infoDelivery',
    info: {playerState: 1, muted: false, volume: 80},
  });
  assert.deepEqual(parseYouTubePlayerMessage(infoMsg), {
    playerState: 1,
    muted: false,
    volume: 80,
  });

  const stateMsg = JSON.stringify({event: 'onStateChange', info: 2});
  assert.deepEqual(parseYouTubePlayerMessage(stateMsg), {playerState: 2});

  assert.equal(parseYouTubePlayerMessage('not-json'), null);
  assert.equal(parseYouTubePlayerMessage({event: 'other'}), null);
});
