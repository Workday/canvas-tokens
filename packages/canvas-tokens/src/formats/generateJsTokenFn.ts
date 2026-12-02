import {FormatFnArguments, TransformedToken} from 'style-dictionary/types';
import {fileHeader, getReferences} from 'style-dictionary/utils';

import {getJsDoc, isComposite, SyntaxStyle, toCSSVarName} from '../../utils';

export type TokenFnOptions = {
  compositeTokens?: string[];
  /** Add the description, raw value and deprecation flag of each token to the declarations */
  includeJsDocs?: boolean;
  prefix: string;
  /** Name the variables `--<prefix>-<id>` without the token level, as the labs CSS files do */
  simpleNames?: boolean;
  syntaxStyle?: SyntaxStyle;
};

/** `fontSize` -> `font-size` */
const toKebab = (segment: string) => segment.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

/** Token levels that keep their name in the CSS variable, any other token is a system token */
const LEVELS = ['base', 'brand', 'component'];

/** Component tokens keep no level in the simple names, `component.system.icon` is `system-icon` */
const COMPONENT_ID = /^component\./;

/** Tokens named `*.default` can be used without the suffix in the simple names */
const DEFAULT_SUFFIX = '.default';

/** The `.default` of a token id is not part of the simple names */
const DEFAULT_ID = /\.default$/;

type TokenEntry = {id: string; name: string; doc: string; deprecated: boolean};

type Config = {
  prefix: string;
  simpleNames: boolean;
  palettes: string[];
  /** Ids that can omit their trailing `.default`, only with simple names */
  defaults: string[];
  tokens: TokenEntry[];
  typeTokens: Record<string, {doc: string; props: Record<string, string>}>;
};

/** Generate the `token` function that returns the typed `var()` of a token */
export const generateJsTokenFn = async ({dictionary, file, options}: FormatFnArguments) => {
  const {
    compositeTokens,
    includeJsDocs = false,
    prefix,
    simpleNames = false,
    syntaxStyle,
  } = options as TokenFnOptions;
  const header = await fileHeader({file});

  /**
   * `--cnvs-sys-opacity-disabled` -> `opacity.disabled`, `--cnvs-base-palette-blue-400` -> `blue.400`.
   * A hyphen inside a path segment stays, `--cnvs-sys-letter-spacing-body-sm` -> `letter-spacing.body.sm`
   */
  const getId = (token: TransformedToken) => {
    const id = toCSSVarName(token, prefix)
      .slice(`--${prefix}-`.length)
      .replace(/^(sys|base-palette)-/, '')
      .replace(/-/g, '.');

    return token.path
      .map(toKebab)
      .filter(segment => segment.includes('-'))
      .reduce((result, segment) => {
        const dotted = segment.replace(/-/g, '.').replace(/\./g, '\\.');
        return result.replace(new RegExp(`(^|\\.)${dotted}(?=\\.|$)`), `$1${segment}`);
      }, id);
  };

  const docOptions = {compositeTokens, tokens: dictionary.unfilteredTokens};
  const getDoc = (token: TransformedToken) => (includeJsDocs ? getJsDoc(token, docOptions) : '');

  const tokens = dictionary.allTokens.filter(token => token.path[0] !== 'dark');
  const isCompositeToken = (token: TransformedToken) => isComposite(token, compositeTokens);
  const valueTokens = tokens.filter(token => !isCompositeToken(token));
  const palettes = valueTokens
    .filter(token => token.filePath.includes('palette'))
    .map(token => getId(token).split('.')[0]);

  // Typography tokens are objects of the ids of the tokens they reference
  const typeTokens = Object.fromEntries(
    tokens.filter(isCompositeToken).map(token => {
      const values = token.original.$value as Record<string, string>;
      const props = Object.entries(values).map(([prop, value]) => {
        const [reference] = getReferences(value, dictionary.unfilteredTokens ?? {});
        return [prop, reference ? getId(reference) : value];
      });
      return [getId(token), {doc: getDoc(token), props: Object.fromEntries(props)}];
    })
  );

  const ids = new Set(valueTokens.map(getId));
  // A short id that is a token of its own stays that token
  const defaults = simpleNames
    ? [...ids]
        .filter(id => id.endsWith(DEFAULT_SUFFIX))
        .map(id => id.slice(0, -DEFAULT_SUFFIX.length))
        .filter(id => !ids.has(id))
    : [];

  const config: Config = {
    prefix,
    simpleNames,
    defaults,
    palettes: [...new Set(palettes)],
    tokens: valueTokens.map(token => {
      const id = getId(token);
      return {
        id,
        name: simpleNames
          ? `--${prefix}-${id
              .replace(COMPONENT_ID, '')
              .replace(DEFAULT_ID, '')
              .replace(/\./g, '-')}`
          : toCSSVarName(token, prefix),
        doc: getDoc(token),
        deprecated: !!token.$deprecated,
      };
    }),
    typeTokens,
  };

  return (
    header +
    (syntaxStyle === 'ts' ? generateDeclaration(config) : generateFunction(config, syntaxStyle))
  );
};

/** Get a union of string literals, `never` when empty */
const toUnion = (values: string[]) =>
  values.length ? values.map(value => `'${value}'`).join(' | ') : 'never';

/** Text of the lookup of the level an id keeps in its variable name, none without levels */
const getLevelText = ({simpleNames, palettes, tokens}: Config) => {
  const sysRoots = [
    ...new Set(
      tokens
        .map(({id}) => id.split('.')[0])
        .filter(root => !LEVELS.includes(root) && !palettes.includes(root))
    ),
  ];
  return simpleNames
    ? ''
    : `const levels = ${JSON.stringify(LEVELS)};
const palettes = ${JSON.stringify(palettes)};
const sysRoots = ${JSON.stringify(sysRoots)};

// Only palette and system tokens have a level, any other token (e.g. a removed one) has none
const getLevel = id => {
  const [root, second] = id.split('.');
  // Dark palettes are \`--<prefix>-base-palette-dark-<name>-<step>\`
  if (root === 'dark' && palettes.includes(second)) return 'base-palette-';
  if (palettes.includes(root)) return 'base-palette-';
  return sysRoots.includes(root) ? 'sys-' : '';
};

`;
};

/** Text of the object of the ids each type token references */
const getTypeTokensText = ({typeTokens}: Config) => {
  const typeProps = Object.fromEntries(Object.entries(typeTokens).map(([id, t]) => [id, t.props]));
  return `const typeTokens = ${JSON.stringify(typeProps, null, 2)};\n\n`;
};

/** Text of the function that maps an id to its CSS variable name */
const getVarNameText = ({prefix, simpleNames}: Config) => {
  const level = simpleNames ? '' : '${getLevel(id)}';
  const path = simpleNames
    ? `id.replace(${COMPONENT_ID}, '').replace(${DEFAULT_ID}, '')`
    : 'id';
  return `const toVarName = id =>
  id.startsWith('--') ? id : \`--${prefix}-${level}\${${path}.replace(/\\./g, '-').toLowerCase()}\`;\n\n`;
};

/** Text of the exported `token` function */
const getTokenFnText = (syntaxStyle?: SyntaxStyle) => {
  const isCommonJs = syntaxStyle === 'commonjs';

  return `${isCommonJs ? '' : 'export '}function token(id, fallback) {
  if (typeTokens[id]) {
    return Object.fromEntries(
      Object.entries(typeTokens[id]).map(([prop, ref]) => [prop, \`var(\${toVarName(ref)})\`])
    );
  }

  const name = toVarName(id);
  if (!fallback) return \`var(\${name})\`;

  // A fallback that is already a var() stays unchanged
  return \`var(\${name}, \${fallback.startsWith('var(') ? fallback : \`var(\${fallback})\`})\`;
}
${isCommonJs ? 'exports.token = token;\n' : ''}`;
};

/** Generate the `token` implementation for ES modules or CommonJS */
const generateFunction = (config: Config, syntaxStyle?: SyntaxStyle) =>
  getLevelText(config) +
  getTypeTokensText(config) +
  getVarNameText(config) +
  getTokenFnText(syntaxStyle);

/** Indent a JS Doc block, or nothing when the token has none */
const indentDoc = (doc: string) =>
  doc
    .split('\n')
    .filter(Boolean)
    .map(line => `  ${line}\n`)
    .join('');

/** Text of the interface of the CSS variable of each token */
const getTokensInterfaceText = ({tokens}: Config) => {
  const lines = tokens.map(({id, name, doc}) => `${indentDoc(doc)}  '${id}': '${name}';`);
  return `/** The CSS variable of each token */\nexport interface Tokens {\n${lines.join(
    '\n'
  )}\n}\n`;
};

/** Text of the interface of the tokens each type token references */
const getTypeTokensInterfaceText = ({typeTokens}: Config) => {
  const types = Object.entries(typeTokens).map(([id, {doc, props}]) => {
    const lines = Object.entries(props).map(([prop, value]) => `    ${prop}: '${value}';`);
    return `${indentDoc(doc)}  '${id}': {\n${lines.join('\n')}\n  };`;
  });
  return `/** The tokens each type token references */\nexport interface TypeTokens {\n${types.join(
    '\n'
  )}\n}\n`;
};

/** Text of the helper types that derive the token unions and variable names */
const getHelperTypesText = ({tokens, defaults}: Config) => {
  const deprecated = tokens.filter(token => token.deprecated).map(({id}) => id);

  return `export type TypeToken = keyof TypeTokens;
export type Token = keyof Tokens;
export type DeprecatedToken = ${toUnion(deprecated)};
export type ActiveToken = Exclude<Token, DeprecatedToken>;
${
  defaults.length
    ? `\n// Tokens named \`*.default\` can omit the suffix\nexport type DefaultToken = ${toUnion(
        defaults
      )};\n`
    : ''
}
// A referenced token missing from \`Tokens\` has no variable
type VarName<T> = T extends Token ? Tokens[T] : never;

// A fallback is a variable name or a var(), which stays unchanged
type Fallback = \`--\${string}\` | \`var(\${string})\`;
type FallbackVar<F extends Fallback> = F extends \`var(\${string})\` ? F : \`var(\${F})\`;
`;
};

/**
 * Text of the `token` overloads. Each token gets its own so the JS Doc of the token
 * (raw value, deprecation) shows up for the call, followed by the overloads for any token
 */
const getOverloadsText = ({tokens, typeTokens, defaults}: Config) => {
  const names = new Map(tokens.map(({id, name}) => [id, name]));

  const typeOverloads = Object.entries(typeTokens).map(([id, {doc, props}]) => {
    const lines = Object.entries(props).map(
      ([prop, ref]) => `  ${prop}: \`var(${names.get(ref) ?? '--unknown'})\`;`
    );
    return `${doc}export declare function token(token: '${id}'): {\n${lines.join('\n')}\n};\n`;
  });

  const tokenOverloads = tokens.flatMap(({id, name, doc}) => [
    `${doc}export declare function token(token: '${id}'): \`var(${name})\`;\n`,
    `${doc}export declare function token<F extends Fallback>(
  token: '${id}',
  fallback: F
): \`var(${name}, \${FallbackVar<F>})\`;\n`,
  ]);

  const defaultOverloads = defaults.flatMap(short => {
    const full = `${short}${DEFAULT_SUFFIX}`;
    const name = names.get(full);
    const doc = tokens.find(({id}) => id === full)?.doc ?? '';
    return [
      `${doc}export declare function token(token: '${short}'): \`var(${name})\`;\n`,
      `${doc}export declare function token<F extends Fallback>(
  token: '${short}',
  fallback: F
): \`var(${name}, \${FallbackVar<F>})\`;\n`,
    ];
  });

  return `${[...typeOverloads, ...tokenOverloads, ...defaultOverloads].join('')}
// Overloads of a union of tokens, which have no single JS Doc
export declare function token<T extends TypeToken>(
  token: T
): {[K in keyof TypeTokens[T]]: \`var(\${VarName<TypeTokens[T][K]>})\`};
${
  defaults.length
    ? `export declare function token<T extends DefaultToken>(
  token: T
): \`var(\${Tokens[\`\${T}.default\`]})\`;
export declare function token<T extends DefaultToken, F extends Fallback>(
  token: T,
  fallback: F
): \`var(\${Tokens[\`\${T}.default\`]}, \${FallbackVar<F>})\`;
`
    : ''
}export declare function token<T extends Token>(token: T): \`var(\${Tokens[T]})\`;
export declare function token<T extends Token, F extends Fallback>(
  token: T,
  fallback: F
): \`var(\${Tokens[T]}, \${FallbackVar<F>})\`;

// A dynamic (widened) string gets a generated variable name. String literals stay checked,
// so a typo is a type error. A removed token can still be used with \`as any\`
export declare function token<T extends string>(
  token: string extends T ? T : never,
  fallback?: Fallback
): string;
`;
};

/** Generate the types of `token` */
const generateDeclaration = (config: Config) =>
  [
    getTokensInterfaceText(config),
    getTypeTokensInterfaceText(config),
    getHelperTypesText(config),
    getOverloadsText(config),
  ].join('\n');
