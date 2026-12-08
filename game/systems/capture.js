export async function captureAndShare(canvas, filename = 'one-world-moment.png') {
  if (!canvas || typeof canvas.toBlob !== 'function') {
    throw new Error('Screenshot capture is not supported by this browser.');
  }
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(value => value ? resolve(value) : reject(new Error('Could not capture the game frame.')), 'image/png');
  });
  const file = new File([blob], filename, { type: 'image/png' });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: 'ONE WORLD', text: 'A moment from my ONE WORLD adventure.' });
    return 'shared';
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
}
