export const AVATAR_PALETTES = Object.freeze({
  skin: Object.freeze({ warm: 0x87543b, deep: 0x5a3427, rich: 0x75432f, light: 0xb97e5b }),
  clothing: Object.freeze({ indigo: 0x274b64, charcoal: 0x30363c, cream: 0xd8c8a6, green: 0x42634a, burgundy: 0x633f52 })
});

export const DEFAULT_AVATAR = Object.freeze({ displayName: 'Player', skin: 'rich', clothing: 'indigo' });

export function normalizeAvatar(value = {}) {
  const skin = Object.hasOwn(AVATAR_PALETTES.skin, value.skin) ? value.skin : DEFAULT_AVATAR.skin;
  const clothing = Object.hasOwn(AVATAR_PALETTES.clothing, value.clothing) ? value.clothing : DEFAULT_AVATAR.clothing;
  const displayName = String(value.displayName ?? DEFAULT_AVATAR.displayName).trim().replace(/[<>]/g, '').slice(0, 20) || DEFAULT_AVATAR.displayName;
  return { displayName, skin, clothing };
}

export function avatarColors(avatar) {
  const safe = normalizeAvatar(avatar);
  return { skin: AVATAR_PALETTES.skin[safe.skin], clothing: AVATAR_PALETTES.clothing[safe.clothing] };
}
