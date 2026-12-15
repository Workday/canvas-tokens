import type {TransformedToken} from 'style-dictionary';

/** Base shadow tokens are not output to CSS, the depth tokens get their values inlined */
export const isBaseShadowToken = (token: TransformedToken) =>
  token.filePath.includes('/base/') && token.path[0] === 'shadow';

export const isOldBaseTokens = (token: TransformedToken) =>
  token.filePath.includes('/base/') &&
  token.path[0] !== 'dark' &&
  !isBaseShadowToken(token) &&
  !checkExcluded(token);

export const isOldBrandTokens = (token: TransformedToken) =>
  token.filePath.includes('/brand/') && token.path[1] !== 'action';

export const isOldSystemTokens = (token: TransformedToken) =>
  token.filePath.includes('/system/') &&
  !token.name.includes('color-chart') &&
  !checkExcluded(token);

export const isSanaTokens = (token: TransformedToken) =>
  token.$type !== 'typography' &&
  token.path[0] !== 'dark' &&
  !['dark', 'action'].includes(token.path[1]) &&
  (token.$extensions?.['sana.canvas.tokens']?.themes?.canvas ||
    ['color', 'brand'].includes(token.path[0]));

export const isSanaDarkTokens = (token: TransformedToken) =>
  (token.filePath.includes('/base/') && token.path[0] === 'dark') ||
  /** Every Sana token is output in dark mode: with its dark value, or its default value as a fallback */
  isSanaTokens(token) ||
  (!(token.filePath.includes('/brand/') && token.path[1] === 'action') &&
    Boolean(token.$extensions?.['sana.canvas.tokens']?.modes?.dark));

export const isOklchToken = (token: any) => {
  return typeof token.original.$value === 'object' && token.original.$value?.colorSpace === 'oklch';
};

const checkExcluded = (token: TransformedToken) => {
  return token?.$extensions?.['sana.canvas.tokens']?.themes?.canvas?.$excluded === true;
};
