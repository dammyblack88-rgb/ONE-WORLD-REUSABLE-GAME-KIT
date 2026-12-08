const MAX_MESSAGE_BYTES = 64 * 1024;

function waitForIceGathering(peer, timeoutMs = 12000) {
  if (peer.iceGatheringState === 'complete') return Promise.resolve();
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      peer.removeEventListener('icegatheringstatechange', check);
      reject(new Error('Local network discovery timed out. Keep both devices on the same Wi-Fi and try again.'));
    }, timeoutMs);
    function check() {
      if (peer.iceGatheringState === 'complete') {
        clearTimeout(timer);
        peer.removeEventListener('icegatheringstatechange', check);
        resolve();
      }
    }
    peer.addEventListener('icegatheringstatechange', check);
  });
}

function makePeer() {
  if (!globalThis.RTCPeerConnection) throw new Error('This browser does not support local multiplayer connections.');
  return new RTCPeerConnection({ iceServers: [] });
}

export function encodeSessionDescription(description) {
  if (!description?.type || !description?.sdp) throw new Error('Invalid local session description.');
  return JSON.stringify({ app: 'ONE_WORLD_LAN_V1', type: description.type, sdp: description.sdp });
}

export function decodeSessionDescription(code) {
  const data = JSON.parse(code);
  if (data.app !== 'ONE_WORLD_LAN_V1' || !['offer', 'answer'].includes(data.type) || typeof data.sdp !== 'string') {
    throw new Error('This is not a valid ONE WORLD local multiplayer code.');
  }
  return { type: data.type, sdp: data.sdp };
}

export function attachGameChannel(channel, { onMessage = () => {}, onState = () => {} } = {}) {
  channel.onopen = () => onState('connected');
  channel.onclose = () => onState('disconnected');
  channel.onerror = () => onState('error');
  channel.onmessage = event => {
    try {
      const payload = JSON.parse(event.data);
      if (typeof payload.type === 'string') onMessage(payload);
    } catch { /* Ignore malformed or untrusted peer messages. */ }
  };
  return {
    send(payload) {
      if (channel.readyState !== 'open') return false;
      const encoded = JSON.stringify(payload);
      if (new TextEncoder().encode(encoded).byteLength > MAX_MESSAGE_BYTES) return false;
      channel.send(encoded);
      return true;
    },
    close() { channel.close(); }
  };
}

export async function createLanHost({ onMessage, onState } = {}) {
  const peer = makePeer();
  const channel = peer.createDataChannel('one-world-state', { ordered: true });
  const connection = attachGameChannel(channel, { onMessage, onState });
  const offer = await peer.createOffer();
  await peer.setLocalDescription(offer);
  await waitForIceGathering(peer);
  return { peer, connection, code: encodeSessionDescription(peer.localDescription) };
}

export async function joinLanHost(code, { onMessage, onState } = {}) {
  const peer = makePeer();
  const connectionReady = new Promise((resolve, reject) => {
    peer.addEventListener('datachannel', event => resolve(attachGameChannel(event.channel, { onMessage, onState })), { once: true });
    peer.addEventListener('connectionstatechange', () => {
      if (peer.connectionState === 'failed') reject(new Error('Could not connect to the host on this Wi-Fi network.'));
    });
  });
  await peer.setRemoteDescription(decodeSessionDescription(code));
  const answer = await peer.createAnswer();
  await peer.setLocalDescription(answer);
  await waitForIceGathering(peer);
  const connection = await connectionReady;
  return { peer, connection, code: encodeSessionDescription(peer.localDescription) };
}

export async function completeLanHandshake(hostPeer, answerCode) {
  const answer = decodeSessionDescription(answerCode);
  if (answer.type !== 'answer') throw new Error('The host needs a join answer, not another offer.');
  await hostPeer.setRemoteDescription(answer);
}
