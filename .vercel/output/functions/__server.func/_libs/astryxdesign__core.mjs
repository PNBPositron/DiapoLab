import { r as reactExports, j as jsxRuntimeExports } from "./react.mjs";
import { p as props } from "./stylexjs__stylex.mjs";
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? reactExports.useLayoutEffect : reactExports.useEffect;
const colorDefaults = {
  // Core semantic
  "--color-accent": "light-dark(#0064E0, #0171E3)",
  "--color-accent-muted": "light-dark(#0082FB33, #0082FB3F)",
  "--color-on-accent": "light-dark(#FFFFFF, #FFFFFF)",
  "--color-neutral": "light-dark(rgba(5, 54, 89, 0.1), rgba(223, 226, 229, 0.2))",
  "--color-background-surface": "light-dark(#FFFFFF, #1F1F22)",
  "--color-background-body": "light-dark(#F1F4F7, #111112)",
  "--color-overlay": "light-dark(#01122866, #11111299)",
  "--color-overlay-hover": "light-dark(#0536590C, #FFFFFF0C)",
  "--color-overlay-pressed": "light-dark(#05365919, #FFFFFF19)",
  "--color-background-muted": "light-dark(#0536590C, #1111127F)",
  // Text
  "--color-text-primary": "light-dark(#0A1317, #DFE2E5)",
  // Secondary text also sits on translucent fills: the stock palette tints
  // (Card's `gray` variant, for one) and the `--color-neutral` fill (a
  // SegmentedControl track, AvatarGroup's overflow). They lift the page under
  // them, and these stops keep the text at 4.5:1 there.
  "--color-text-secondary": "light-dark(#445564, #B0B5BB)",
  "--color-text-disabled": "light-dark(#A4B0BC, #6F747C)",
  "--color-text-accent": "light-dark(#0064E0, #3E9EFB)",
  "--color-on-dark": "light-dark(#FFFFFF, #FFFFFF)",
  "--color-on-light": "light-dark(#000000, #000000)",
  // Icon
  "--color-icon-accent": "light-dark(#0064E0, #2694FE)",
  "--color-icon-primary": "light-dark(#0A1317, #DFE2E5)",
  "--color-icon-secondary": "light-dark(#4E606F, #AAAFB5)",
  "--color-icon-disabled": "light-dark(#A4B0BC, #6F747C)",
  // Surface variants
  "--color-background-card": "light-dark(#FFFFFF, #1F1F22)",
  "--color-background-popover": "light-dark(#FFFFFF, #28292C)",
  "--color-background-inverted": "light-dark(#0A1317, #FFFFFF)",
  "--color-background-error-inverted": "light-dark(#AA071E, #E3193B)",
  // Status fills (architecture:theme-tokens INV11). Each `--color-<status>` is
  // the strong status fill, and `--color-on-<status>` is content on it at
  // 4.5:1 or more. `-muted` is the pale fill, with `--color-on-<status>-muted`.
  // Info is independent of the accent.
  "--color-info": "light-dark(#0064E0, #0064E0)",
  "--color-info-muted": "light-dark(#0082FB33, #0082FB3F)",
  "--color-on-info": "light-dark(#FFFFFF, #FFFFFF)",
  "--color-success": "light-dark(#0D8626, #0D8626)",
  "--color-success-muted": "light-dark(#0B991F33, #0B991F3F)",
  "--color-on-success": "light-dark(#FFFFFF, #FFFFFF)",
  "--color-error": "light-dark(#E3193B, #F5394F)",
  "--color-error-muted": "light-dark(#E3193B33, #F5394F3F)",
  // Dark error is light enough that white misses 4.5:1, so its content is dark.
  "--color-on-error": "light-dark(#FFFFFF, #0A1317)",
  "--color-warning": "light-dark(#E9AF08, #F2C00B)",
  "--color-warning-muted": "light-dark(#E2A40033, #E2A4003F)",
  "--color-on-warning": "light-dark(#0A1317, #0A1317)",
  // Status text on the default page and card surfaces, 4.5:1 or more.
  "--color-text-info": "var(--color-text-blue)",
  "--color-text-success": "var(--color-text-green)",
  "--color-text-warning": "var(--color-text-yellow)",
  "--color-text-error": "var(--color-text-red)",
  // Status icons and borders on those surfaces follow the text role.
  "--color-icon-info": "var(--color-text-info)",
  "--color-icon-success": "var(--color-text-success)",
  "--color-icon-warning": "var(--color-text-warning)",
  "--color-icon-error": "var(--color-text-error)",
  "--color-border-info": "var(--color-text-info)",
  "--color-border-success": "var(--color-text-success)",
  "--color-border-warning": "var(--color-text-warning)",
  "--color-border-error": "var(--color-text-error)",
  // Content on pale status fills.
  "--color-on-info-muted": "var(--color-text-blue)",
  "--color-on-success-muted": "var(--color-text-green)",
  "--color-on-warning-muted": "var(--color-text-yellow)",
  "--color-on-error-muted": "var(--color-text-red)",
  // Border
  "--color-border": "light-dark(#05365919, #F2F4F619)",
  "--color-border-emphasized": "light-dark(#CCD3DB, #494D53)",
  // Effects
  "--color-skeleton": "light-dark(#CCD3DB, #5A5E66)",
  // "Channel on body" — slim affordances that need to read against body
  // luminance (ProgressBar tracks, Slider rails, Switch off-state). Default
  // is the same low-contrast surface as --color-skeleton; themes can
  // override per their neutral ramp if 1-D channels need more weight.
  "--color-track": "light-dark(#CCD3DB, #5A5E66)",
  "--color-shadow": "light-dark(rgba(5, 54, 89, 0.1), rgba(0, 0, 0, 0.3))",
  // Hover tint: black in light mode, white in dark mode - used with color-mix for hover states
  "--color-tint-hover": "light-dark(black, white)",
  // Blue
  "--color-background-blue": "light-dark(#0171E333, #0171E333)",
  "--color-border-blue": "light-dark(#0064E0, #2694FE)",
  // Blue 650 / 500
  "--color-icon-blue": "light-dark(#0064E0, #2694FE)",
  "--color-text-blue": "light-dark(#042F97, #AFD7FF)",
  // Cyan
  "--color-background-cyan": "light-dark(#03A7D733, #03A7D733)",
  "--color-border-cyan": "light-dark(#089DD0, #0171A4)",
  // Cyan 500 / 650
  "--color-icon-cyan": "light-dark(#00ACC1, #26C6DA)",
  "--color-text-cyan": "light-dark(#014975, #A1EEF9)",
  // Gray
  "--color-background-gray": "light-dark(#0A131733, #666A724C)",
  "--color-border-gray": "light-dark(#647685, #748695)",
  // Gray 600 / 550
  "--color-icon-gray": "light-dark(#4E606F, #AAAFB5)",
  "--color-text-gray": "light-dark(#0A1317, #E7EAED)",
  // Green
  "--color-background-green": "light-dark(#24BB5E33, #24BB5E33)",
  "--color-border-green": "light-dark(#0D8626, #0B991F)",
  // Green 600 / 550
  "--color-icon-green": "light-dark(#0D8626, #26A756)",
  "--color-text-green": "light-dark(#09441F, #A5F690)",
  // Orange
  "--color-background-orange": "light-dark(#F2790233, #F2790233)",
  "--color-border-orange": "light-dark(#EB6E00, #B34A01)",
  // Orange 500 / 650
  "--color-icon-orange": "light-dark(#E9690B, #FB8C00)",
  "--color-text-orange": "light-dark(#6B2203, #FDB876)",
  // Pink
  "--color-background-pink": "light-dark(#E638B333, #E638B333)",
  "--color-border-pink": "light-dark(#F351C0, #C02294)",
  // Pink 500 / 650
  "--color-icon-pink": "light-dark(#C2185B, #EC407A)",
  "--color-text-pink": "light-dark(#650053, #FEADE3)",
  // Purple
  "--color-background-purple": "light-dark(#7952FF33, #7952FF33)",
  "--color-border-purple": "light-dark(#9081FF, #7340FE)",
  // Purple 500 / 650
  "--color-icon-purple": "light-dark(#5B08D8, #7952FF)",
  "--color-text-purple": "light-dark(#3E0697, #B3B0FE)",
  // Red
  "--color-background-red": "light-dark(#E3193B33, #E3193B33)",
  "--color-border-red": "light-dark(#E3193B, #F5394F)",
  "--color-icon-red": "light-dark(#D31130, #E3193B)",
  "--color-text-red": "light-dark(#7B0210, #FFB2B8)",
  // Teal
  "--color-background-teal": "light-dark(#0DB7AF33, #0DB7AF33)",
  "--color-border-teal": "light-dark(#08A3A3, #08767D)",
  // Teal 500 / 650
  "--color-icon-teal": "light-dark(#009688, #26A69A)",
  "--color-text-teal": "light-dark(#083943, #40DCCD)",
  // Yellow
  "--color-background-yellow": "light-dark(#E2A40033, #E2A40033)",
  "--color-border-yellow": "light-dark(#C58600, #B47700)",
  // Yellow 500 / 550
  "--color-icon-yellow": "light-dark(#FBC02D, #FFEE58)",
  "--color-text-yellow": "light-dark(#753F07, #FBCE03)"
  // Syntax highlighting
};
const durationDefaults = {
  "--duration-fast-min": "130ms",
  "--duration-fast": "175ms",
  "--duration-fast-max": "230ms",
  "--duration-medium-min": "310ms",
  "--duration-medium": "410ms",
  "--duration-medium-max": "550ms",
  "--duration-slow-min": "730ms",
  "--duration-slow": "975ms",
  "--duration-slow-max": "1300ms",
  /** The standard dismissal duration. */
  "--duration-exit": "var(--duration-fast)"
};
const easeDefaults = {
  "--ease-standard": "cubic-bezier(0.24, 1, 0.4, 1)"
};
const textSizeDefaults = {
  // Full geometric scale: round(14 × 1.2^step) / 16, default base=14, ratio=1.2
  "--font-size-4xs": "0.375rem",
  // step -5: 6px (14 × 1.2⁻⁵ ≈ 5.63 → 6)
  "--font-size-3xs": "0.4375rem",
  // step -4: 7px (14 × 1.2⁻⁴ ≈ 6.75 → 7)
  "--font-size-2xs": "0.5rem",
  // step -3: 8px (14 × 1.2⁻³ ≈ 8.10 → 8)
  "--font-size-xs": "0.625rem",
  // step -2: 10px (14 × 1.2⁻² ≈ 9.72 → 10)
  "--font-size-sm": "0.75rem",
  // step -1: 12px (14 × 1.2⁻¹ ≈ 11.67 → 12)
  "--font-size-base": "0.875rem",
  // step  0: 14px — base anchor
  "--font-size-lg": "1.0625rem",
  // step +1: 17px (14 × 1.2¹ ≈ 16.8 → 17)
  "--font-size-xl": "1.25rem",
  // step +2: 20px (14 × 1.2² ≈ 20.16 → 20)
  "--font-size-2xl": "1.5rem",
  // step +3: 24px (14 × 1.2³ ≈ 24.19 → 24)
  "--font-size-3xl": "1.8125rem",
  // step +4: 29px (14 × 1.2⁴ ≈ 29.03 → 29)
  "--font-size-4xl": "2.1875rem",
  // step +5: 35px (14 × 1.2⁵ ≈ 34.84 → 35)
  "--font-size-5xl": "2.625rem"
  // step +6: 42px (14 × 1.2⁶ ≈ 41.80 → 42)
};
const typeScaleDefaults = {
  // Sizes are var() references to raw size tokens.
  // Line heights are hardcoded computed values (4px grid snapped, tiered target).
  // When typography.scale is used in defineTheme, both raw tokens AND these semantic
  // tokens are overridden together.
  //
  // Step mapping: h6=-2, h5=-1, h4=0(base), h3=+1, h2=+2, h1=+3
  //
  // Heading tokens
  "--text-heading-1-size": "var(--font-size-2xl)",
  // step +3: 24px
  "--text-heading-1-weight": "var(--font-weight-semibold)",
  "--text-heading-1-leading": "1.3333",
  // 24px → 32px (target 1.4, 4px snap)
  "--text-heading-2-size": "var(--font-size-xl)",
  // step +2: 20px
  "--text-heading-2-weight": "var(--font-weight-semibold)",
  "--text-heading-2-leading": "1.4",
  // 20px → 28px (target 1.4, 4px snap)
  "--text-heading-3-size": "var(--font-size-lg)",
  // step +1: 17px
  "--text-heading-3-weight": "var(--font-weight-semibold)",
  "--text-heading-3-leading": "1.4118",
  // 17px → 24px (target 1.5, 4px snap)
  "--text-heading-4-size": "var(--font-size-base)",
  // step  0: 14px — base anchor
  "--text-heading-4-weight": "var(--font-weight-semibold)",
  "--text-heading-4-leading": "1.4286",
  // 14px → 20px (target 1.5, 4px snap)
  "--text-heading-5-size": "var(--font-size-sm)",
  // step -1: 12px
  "--text-heading-5-weight": "var(--font-weight-semibold)",
  "--text-heading-5-leading": "1.6667",
  // 12px → 20px (target 1.5, 4px snap)
  "--text-heading-6-size": "var(--font-size-xs)",
  // step -2: 10px
  "--text-heading-6-weight": "var(--font-weight-semibold)",
  "--text-heading-6-leading": "1.6",
  // 10px → 16px (target 1.5, min dominated)
  // Text tokens — body/label/code at base(0), large at +1, supporting at -1
  "--text-body-size": "var(--font-size-base)",
  // 14px
  "--text-body-weight": "var(--font-weight-normal)",
  "--text-body-leading": "1.4286",
  // 14px → 20px
  "--text-large-size": "var(--font-size-lg)",
  // 17px
  "--text-large-weight": "var(--font-weight-semibold)",
  "--text-large-leading": "1.4118",
  // 17px → 24px
  "--text-label-size": "var(--font-size-base)",
  // 14px
  "--text-label-weight": "var(--font-weight-medium)",
  "--text-label-leading": "1.4286",
  // 14px → 20px
  "--text-code-size": "var(--font-size-base)",
  // 14px
  "--text-code-weight": "var(--font-weight-normal)",
  "--text-code-leading": "1.4286",
  // 14px → 20px
  "--text-supporting-size": "var(--font-size-sm)",
  // 12px
  "--text-supporting-weight": "var(--font-weight-normal)",
  "--text-supporting-leading": "1.6667",
  // 12px → 20px
  // Display tokens — continue the geometric progression above h1.
  // Display 1 = step +6 (largest, 42px), Display 3 = step +4 (29px, closest to h1).
  // Line heights are tighter (~1.2) than headings (~1.3) since large text reads better tight.
  // Font weight is normal (400) to balance the visual presence of large sizes.
  "--text-display-1-size": "var(--font-size-5xl)",
  // 42px (14 × 1.2⁶, largest)
  "--text-display-1-weight": "var(--font-weight-normal)",
  "--text-display-1-leading": "1.2381",
  "--text-display-2-size": "var(--font-size-4xl)",
  // 35px (14 × 1.2⁵)
  "--text-display-2-weight": "var(--font-weight-normal)",
  "--text-display-2-leading": "1.2571",
  "--text-display-3-size": "var(--font-size-3xl)",
  // 29px (14 × 1.2⁴, closest to h1)
  "--text-display-3-weight": "var(--font-weight-normal)",
  "--text-display-3-leading": "1.2414"
};
const COLOR_MODE_KEYS = ["@light", "@dark"];
function readEntries(value, read) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return value;
  }
  const entries = Object.entries(value);
  let changed = false;
  const kept = [];
  for (const [key, entry] of entries) {
    const set = entry === void 0 ? void 0 : read(entry, key);
    if (set === void 0) {
      changed = true;
      continue;
    }
    changed ||= set !== entry;
    kept.push([key, set]);
  }
  if (entries.length > 0 && kept.length === 0) {
    return void 0;
  }
  return changed ? Object.fromEntries(kept) : value;
}
function withoutUndefined(value, key) {
  const set = readEntries(value, withoutUndefined);
  return set === void 0 && !COLOR_MODE_KEYS.includes(key) ? {} : set;
}
function withoutUnsetComponents(map) {
  return readEntries(map, (rules) => readEntries(rules, (styles) => readEntries(styles, withoutUndefined)));
}
function deepMergeComponents(inheritedMap, ownMap) {
  const base = withoutUnsetComponents(inheritedMap);
  const overrides = withoutUnsetComponents(ownMap);
  if (!base && !overrides) {
    return void 0;
  }
  if (!base) {
    return overrides;
  }
  if (!overrides) {
    return base;
  }
  const result = {};
  for (const [component, rules] of Object.entries(base)) {
    result[component] = {
      ...rules
    };
  }
  for (const [component, rules] of Object.entries(overrides)) {
    if (!result[component]) {
      result[component] = {
        ...rules
      };
    } else {
      for (const [key, styles] of Object.entries(rules)) {
        const merged = {
          ...result[component][key],
          ...styles
        };
        for (const mode of COLOR_MODE_KEYS) {
          const inherited = result[component][key]?.[mode];
          const own = styles[mode];
          if (typeof inherited === "object" && typeof own === "object") {
            merged[mode] = {
              ...inherited,
              ...own
            };
          }
        }
        result[component][key] = merged;
      }
    }
  }
  return result;
}
const STEP_TO_SIZE_TOKEN = {
  [-5]: "--font-size-4xs",
  [-4]: "--font-size-3xs",
  [-3]: "--font-size-2xs",
  [-2]: "--font-size-xs",
  [-1]: "--font-size-sm",
  [0]: "--font-size-base",
  [1]: "--font-size-lg",
  [2]: "--font-size-xl",
  [3]: "--font-size-2xl",
  [4]: "--font-size-3xl",
  [5]: "--font-size-4xl",
  [6]: "--font-size-5xl"
};
const HEADING_STEPS = {
  1: 3,
  2: 2,
  3: 1,
  4: 0,
  5: -1,
  6: -2
};
const TEXT_STEPS = {
  body: 0,
  large: 1,
  label: 0,
  code: 0,
  supporting: -1,
  "display-1": 6,
  // largest — continues progression above h1
  "display-2": 5,
  "display-3": 4
  // closest to h1
};
const DEFAULT_HEADING_WEIGHTS = {
  1: "var(--font-weight-semibold)",
  2: "var(--font-weight-semibold)",
  3: "var(--font-weight-semibold)",
  4: "var(--font-weight-semibold)",
  5: "var(--font-weight-semibold)",
  6: "var(--font-weight-semibold)"
};
const DEFAULT_TEXT_WEIGHTS = {
  body: "var(--font-weight-normal)",
  large: "var(--font-weight-semibold)",
  label: "var(--font-weight-medium)",
  code: "var(--font-weight-normal)",
  supporting: "var(--font-weight-normal)",
  "display-1": "var(--font-weight-normal)",
  "display-2": "var(--font-weight-normal)",
  "display-3": "var(--font-weight-normal)"
};
function computeSize(base, ratio, step) {
  return Math.round(base * Math.pow(ratio, step));
}
function pxToRem(px) {
  const rem = Math.round(px / 16 * 1e4) / 1e4;
  return `${rem}rem`;
}
function targetLeadingRatio(fontSize) {
  return fontSize < 20 ? 1.5 : fontSize < 32 ? 1.4 : 1.25;
}
function computeLeading(fontSize) {
  const target = targetLeadingRatio(fontSize);
  const rawLh = fontSize * target;
  const snappedLh = Math.max(Math.round(rawLh / 4) * 4, Math.ceil((fontSize + 4) / 4) * 4);
  return Math.round(snappedLh / fontSize * 1e4) / 1e4;
}
function expandTypeScale(config) {
  const {
    base,
    ratio,
    weights
  } = config;
  const tokens = {};
  const headingWeights = {
    ...DEFAULT_HEADING_WEIGHTS,
    ...weights?.heading
  };
  const textWeights = {
    ...DEFAULT_TEXT_WEIGHTS,
    ...weights?.text
  };
  for (let step = -5; step <= 6; step++) {
    const size = computeSize(base, ratio, step);
    tokens[STEP_TO_SIZE_TOKEN[step]] = pxToRem(size);
  }
  for (const [levelStr, step] of Object.entries(HEADING_STEPS)) {
    const level = Number(levelStr);
    const size = computeSize(base, ratio, step);
    const leading = computeLeading(size);
    tokens[`--text-heading-${level}-size`] = `var(${STEP_TO_SIZE_TOKEN[step]})`;
    tokens[`--text-heading-${level}-weight`] = headingWeights[level];
    tokens[`--text-heading-${level}-leading`] = `${leading}`;
  }
  for (const [type, step] of Object.entries(TEXT_STEPS)) {
    const size = computeSize(base, ratio, step);
    const leading = computeLeading(size);
    tokens[`--text-${type}-size`] = `var(${STEP_TO_SIZE_TOKEN[step]})`;
    tokens[`--text-${type}-weight`] = textWeights[type];
    tokens[`--text-${type}-leading`] = `${leading}`;
  }
  return tokens;
}
const TEXT_FONT_FAMILIES = {
  body: "var(--font-family-body)",
  large: "var(--font-family-body)",
  label: "var(--font-family-body)",
  code: "var(--font-family-code)",
  supporting: "var(--font-family-body)",
  "display-1": "var(--font-family-heading)",
  "display-2": "var(--font-family-heading)",
  "display-3": "var(--font-family-heading)"
};
function generateTypeScaleComponents(_config) {
  const components = {};
  const headingRules = {};
  for (const level of [1, 2, 3, 4, 5, 6]) {
    headingRules[`level:${level}`] = {
      fontFamily: "var(--font-family-heading)",
      fontSize: `var(--text-heading-${level}-size)`,
      fontWeight: `var(--text-heading-${level}-weight)`,
      lineHeight: `var(--text-heading-${level}-leading)`
    };
  }
  for (const type of ["display-1", "display-2", "display-3"]) {
    headingRules[`type:${type}`] = {
      fontFamily: "var(--font-family-heading)",
      fontSize: `var(--text-${type}-size)`,
      lineHeight: `var(--text-${type}-leading)`
    };
  }
  components.heading = headingRules;
  const textRules = {};
  for (const type of ["body", "large", "label", "code", "supporting", "display-1", "display-2", "display-3"]) {
    textRules[`type:${type}`] = {
      fontFamily: TEXT_FONT_FAMILIES[type],
      fontSize: `var(--text-${type}-size)`,
      lineHeight: `var(--text-${type}-leading)`
    };
  }
  components.text = textRules;
  return components;
}
function roundMs(ms) {
  return Math.round(ms / 5) * 5;
}
function expandMotionScale(config) {
  const {
    fast,
    medium,
    slow,
    ratio,
    easing
  } = config;
  const tokens = {
    // Duration primitives
    "--duration-fast-min": `${roundMs(fast * ratio)}ms`,
    "--duration-fast": `${roundMs(fast)}ms`,
    "--duration-fast-max": `${roundMs(fast / ratio)}ms`,
    "--duration-medium-min": `${roundMs(medium * ratio)}ms`,
    "--duration-medium": `${roundMs(medium)}ms`,
    "--duration-medium-max": `${roundMs(medium / ratio)}ms`
  };
  if (slow != null) {
    tokens["--duration-slow-min"] = `${roundMs(slow * ratio)}ms`;
    tokens["--duration-slow"] = `${roundMs(slow)}ms`;
    tokens["--duration-slow-max"] = `${roundMs(slow / ratio)}ms`;
  }
  if (easing) {
    tokens["--ease-standard"] = easing;
  }
  return tokens;
}
const TEMPO_RANGE = {
  min: 0.75,
  max: 1.5
};
const CHARACTERS = ["crisp", "standard", "expressive"];
function resolveKnobs(config) {
  const tempoIsSet = typeof config?.tempo === "number" && Number.isFinite(config.tempo);
  const tempo = tempoIsSet ? Math.min(TEMPO_RANGE.max, Math.max(TEMPO_RANGE.min, config.tempo)) : 1;
  const character = config?.character != null && CHARACTERS.includes(config.character) ? config.character : "standard";
  return {
    tempo,
    character,
    reducedMotion: "system",
    tempoIsSet
  };
}
function scanTopLevel(input, visit) {
  let depth = 0;
  let quote = null;
  let isEscaped = false;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (quote !== null) {
      if (isEscaped) {
        isEscaped = false;
      } else if (char === "\\") {
        isEscaped = true;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === "(") {
      depth++;
      continue;
    }
    if (char === ")") {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth === 0 && visit(i)) {
      return;
    }
  }
}
function splitTopLevelWhitespace(input) {
  const parts = [];
  let start = 0;
  scanTopLevel(input, (i) => {
    if (/\s/.test(input[i])) {
      if (i > start) {
        parts.push(input.slice(start, i));
      }
      start = i + 1;
    }
    return false;
  });
  if (input.length > start) {
    parts.push(input.slice(start));
  }
  return parts;
}
const CHARACTER_EASE = {
  crisp: "cubic-bezier(0, 0, 0.2, 1)",
  standard: null,
  expressive: "cubic-bezier(0.3, 1.2, 0.5, 1)"
};
function resolveMotionKnobs(config) {
  return resolveKnobs(config);
}
function isScaleConfig(config) {
  return "fast" in config && "medium" in config && "ratio" in config;
}
function msOf(value) {
  return Number.parseFloat(value);
}
const MOTION_TEMPO_PROPERTY = "--_astryx-motion-tempo";
const REDUCED_MOTION_PROPERTY = "--_astryx-reduced-motion";
const TIMED_DURATION_DEFAULTS = Object.entries(durationDefaults).filter(([, value]) => !value.startsWith("var("));
function durationTokensAt(tempo) {
  const tokens = {};
  for (const [name, value] of TIMED_DURATION_DEFAULTS) {
    tokens[name] = `${Math.round(msOf(value) * tempo)}ms`;
  }
  return tokens;
}
function preTempoName(token) {
  return token.replace(/^--duration-/, "--_astryx-pre-tempo-duration-");
}
function expandThemeMotion(config) {
  const knobs = resolveMotionKnobs(config);
  const tokens = {};
  if (knobs.tempoIsSet) {
    Object.assign(tokens, durationTokensAt(knobs.tempo));
    for (const [name, value] of TIMED_DURATION_DEFAULTS) {
      tokens[preTempoName(name)] = value;
    }
    tokens[MOTION_TEMPO_PROPERTY] = String(knobs.tempo);
  }
  if (isScaleConfig(config)) {
    const scale = expandMotionScale(config);
    Object.assign(tokens, scale);
    if (knobs.tempoIsSet) {
      for (const [name, value] of Object.entries(scale)) {
        if (name.startsWith("--duration-")) {
          tokens[preTempoName(name)] = value;
        }
      }
    }
  }
  const scaleEasing = isScaleConfig(config) && config.easing != null ? config.easing : null;
  const ease = CHARACTER_EASE[knobs.character] ?? (config.character != null ? scaleEasing ?? easeDefaults["--ease-standard"] : scaleEasing);
  if (ease != null) {
    tokens["--ease-entrance"] = ease;
    tokens["--ease-move"] = ease;
  }
  return tokens;
}
function expandRadiusScale(config) {
  const {
    base,
    multiplier
  } = config;
  return {
    "--radius-none": "0px",
    "--radius-inner": `${Math.round(base * 1 * multiplier)}px`,
    "--radius-element": `${Math.round(base * 2 * multiplier)}px`,
    "--radius-container": `${Math.round(base * 3 * multiplier)}px`,
    "--radius-page": `${Math.round(base * 7 * multiplier)}px`,
    "--radius-full": "9999px"
  };
}
const NAMED_COLORS = {
  transparent: {
    r: 0,
    g: 0,
    b: 0,
    a: 0
  },
  black: {
    r: 0,
    g: 0,
    b: 0,
    a: 1
  },
  white: {
    r: 255,
    g: 255,
    b: 255,
    a: 1
  }
};
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
function expandShorthand(body) {
  return body.split("").map((c) => c + c).join("");
}
function parseHex(hex) {
  if (typeof hex !== "string") {
    return null;
  }
  const body = hex.trim().replace(/^#/, "");
  const normalized = body.length === 3 || body.length === 4 ? expandShorthand(body) : body;
  if (normalized.length !== 6 && normalized.length !== 8 || !/^[0-9a-fA-F]+$/.test(normalized)) {
    return null;
  }
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
    a: normalized.length === 8 ? parseInt(normalized.slice(6, 8), 16) / 255 : 1
  };
}
function parseRgb(value) {
  const open = value.indexOf("(");
  if (open === -1 || !value.trim().endsWith(")")) {
    return null;
  }
  const body = value.slice(open + 1, value.lastIndexOf(")")).replace(/\//g, " ");
  const parts = body.split(/[\s,]+/).map((p) => p.trim()).filter(Boolean);
  if (parts.length < 3) {
    return null;
  }
  const channel = (p) => {
    const n = p.endsWith("%") ? parseFloat(p) / 100 * 255 : parseFloat(p);
    return clamp(n, 0, 255);
  };
  const r = channel(parts[0]);
  const g = channel(parts[1]);
  const b = channel(parts[2]);
  if ([r, g, b].some(Number.isNaN)) {
    return null;
  }
  let a = 1;
  if (parts.length >= 4) {
    const raw = parts[3];
    a = raw.endsWith("%") ? parseFloat(raw) / 100 : parseFloat(raw);
    if (Number.isNaN(a)) {
      return null;
    }
    a = clamp(a, 0, 1);
  }
  return {
    r,
    g,
    b,
    a
  };
}
function parseColor(value) {
  const trimmed = value.trim();
  const name = trimmed.toLowerCase();
  if (Object.hasOwn(NAMED_COLORS, name)) {
    return {
      ...NAMED_COLORS[name]
    };
  }
  if (trimmed.startsWith("#")) {
    return parseHex(trimmed);
  }
  if (/^rgba?\(/i.test(trimmed)) {
    return parseRgb(trimmed);
  }
  return null;
}
function formatHex(r, g, b) {
  const channel = (c) => clamp(Math.round(c), 0, 255).toString(16).padStart(2, "0").toUpperCase();
  return `#${channel(r)}${channel(g)}${channel(b)}`;
}
function relativeLuminance$1(color) {
  const channel = (c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
}
function compositeOver(foreground, backdrop) {
  const a = foreground.a;
  return {
    r: foreground.r * a + backdrop.r * (1 - a),
    g: foreground.g * a + backdrop.g * (1 - a),
    b: foreground.b * a + backdrop.b * (1 - a),
    a: 1
  };
}
function resolve(value, label) {
  if (typeof value !== "string") {
    return value;
  }
  const parsed = parseColor(value);
  if (parsed === null) {
    throw new TypeError(`contrastRatio: could not parse ${label} "${value}"`);
  }
  return parsed;
}
function contrastRatio$1(foreground, background) {
  const bg = resolve(background, "background");
  if (bg.a < 1) {
    throw new TypeError("contrastRatio: background must be opaque — composite it over its backdrop first");
  }
  let fg = resolve(foreground, "foreground");
  if (fg.a < 1) {
    fg = compositeOver(fg, bg);
  }
  const lumA = relativeLuminance$1(fg);
  const lumB = relativeLuminance$1(bg);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}
function srgbToLinear(c) {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}
function linearToSrgb(c) {
  const s = c <= 31308e-7 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  return Math.round(Math.min(255, Math.max(0, s * 255)));
}
function linearRgbToXyz(r, g, b) {
  return [0.4124564 * r + 0.3575761 * g + 0.1804375 * b, 0.2126729 * r + 0.7151522 * g + 0.072175 * b, 0.0193339 * r + 0.119192 * g + 0.9503041 * b];
}
function xyzToLinearRgb(x, y, z) {
  return [3.2404542 * x - 1.5371385 * y - 0.4985314 * z, -0.969266 * x + 1.8760108 * y + 0.041556 * z, 0.0556434 * x - 0.2040259 * y + 1.0572252 * z];
}
const D65_WHITE = [0.95047, 1, 1.08883];
function labF(t) {
  const delta = 6 / 29;
  return t > delta * delta * delta ? Math.cbrt(t) : t / (3 * delta * delta) + 4 / 29;
}
function labFInv(t) {
  const delta = 6 / 29;
  return t > delta ? t * t * t : 3 * delta * delta * (t - 4 / 29);
}
function xyzToLab(x, y, z) {
  const fx = labF(x / D65_WHITE[0]);
  const fy = labF(y / D65_WHITE[1]);
  const fz = labF(z / D65_WHITE[2]);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
function labToXyz(L, a, b) {
  const fy = (L + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;
  return [labFInv(fx) * D65_WHITE[0], labFInv(fy) * D65_WHITE[1], labFInv(fz) * D65_WHITE[2]];
}
function toneToY(tone) {
  return labFInv((tone + 16) / 116);
}
function hexToRgb(hex) {
  const parsed = parseHex(hex);
  if (parsed === null) {
    return [0, 0, 0];
  }
  return [parsed.r, parsed.g, parsed.b];
}
function hexToHct(hex) {
  const [r, g, b] = hexToRgb(hex);
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);
  const [x, y, z] = linearRgbToXyz(lr, lg, lb);
  const [L, a, bLab] = xyzToLab(x, y, z);
  const hueRad = Math.atan2(bLab, a);
  let hue = hueRad * 180 / Math.PI;
  if (hue < 0) {
    hue += 360;
  }
  const chroma = Math.sqrt(a * a + bLab * bLab);
  const tone = L;
  return {
    hue,
    chroma,
    tone: Math.max(0, Math.min(100, tone))
  };
}
function hctToHex(hct) {
  const {
    hue,
    chroma,
    tone
  } = hct;
  if (tone <= 0) {
    return "#000000";
  }
  if (tone >= 100) {
    return "#FFFFFF";
  }
  if (chroma < 0.5) {
    const gray = toneToGray(tone);
    return formatHex(gray, gray, gray);
  }
  let lo = 0;
  let hi = chroma;
  let bestHex = "#000000";
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) / 2;
    const candidate = hctComponentToHex(hue, mid, tone);
    if (candidate !== null) {
      bestHex = candidate;
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return bestHex;
}
function toneToGray(tone) {
  const y = toneToY(tone);
  return linearToSrgb(y);
}
function hctComponentToHex(hue, chroma, tone) {
  const hueRad = hue * Math.PI / 180;
  const a = Math.cos(hueRad) * chroma;
  const b = Math.sin(hueRad) * chroma;
  const L = tone;
  const [x, y, z] = labToXyz(L, a, b);
  const [lr, lg, lb] = xyzToLinearRgb(x, y, z);
  const r = linearToSrgb(lr);
  const g = linearToSrgb(lg);
  const bVal = linearToSrgb(lb);
  const rLin = srgbToLinear(r);
  const gLin = srgbToLinear(g);
  const bLin = srgbToLinear(bVal);
  const tolerance = 0.02;
  if (Math.abs(rLin - lr) > tolerance || Math.abs(gLin - lg) > tolerance || Math.abs(bLin - lb) > tolerance) {
    return null;
  }
  if (r < 0 || r > 255 || g < 0 || g > 255 || bVal < 0 || bVal > 255) {
    return null;
  }
  return formatHex(r, g, bVal);
}
const PALETTE_TONES = [0, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100];
function tonalPalette(hue, chroma) {
  const result = {};
  for (const tone of PALETTE_TONES) {
    result[tone] = hctToHex({
      hue,
      chroma,
      tone
    });
  }
  return result;
}
function hexWithAlpha(hex, alpha) {
  const alphaHex = Math.round(alpha * 255).toString(16).padStart(2, "0").toUpperCase();
  return hex + alphaHex;
}
const NEUTRAL_CHROMA = {
  warm: 7,
  cool: 5,
  neutral: 3
};
const NEUTRAL_VARIANT_CHROMA = {
  warm: 10,
  cool: 8,
  neutral: 6
};
const DEFAULT_ACCENT_SEED = "#0064E0";
function ld(light, dark) {
  return `light-dark(${light}, ${dark})`;
}
function accentWithAlpha(alpha) {
  return `color-mix(in srgb, var(--color-accent) ${alpha * 100}%, transparent)`;
}
const NON_TEXT_MIN_CONTRAST = 3;
function ensureContrastTone(hue, chroma, startTone, step, background, minRatio) {
  let tone = startTone;
  let hex = hctToHex({
    hue,
    chroma,
    tone
  });
  while (contrastRatio$1(hex, background) < minRatio && tone + step >= 0 && tone + step <= 100) {
    tone += step;
    hex = hctToHex({
      hue,
      chroma,
      tone
    });
  }
  return hex;
}
function expandColorScale(config) {
  const {
    accent,
    neutralStyle = "cool",
    contrast = "standard"
  } = config;
  const [lightAccent, darkAccent] = Array.isArray(accent) ? accent : [accent, accent];
  const lightSeed = hexToHct(lightAccent ?? DEFAULT_ACCENT_SEED);
  const sameSeed = darkAccent === lightAccent;
  const darkSeed = sameSeed ? lightSeed : hexToHct(darkAccent ?? DEFAULT_ACCENT_SEED);
  const neutralChroma = NEUTRAL_CHROMA[neutralStyle] ?? 5;
  const neutralVariantChroma = NEUTRAL_VARIANT_CHROMA[neutralStyle] ?? 8;
  const PL = tonalPalette(lightSeed.hue, Math.max(lightSeed.chroma, 48));
  const NL = tonalPalette(lightSeed.hue, neutralChroma);
  const NVL = tonalPalette(lightSeed.hue, neutralVariantChroma);
  const PD = sameSeed ? PL : tonalPalette(darkSeed.hue, Math.max(darkSeed.chroma, 48));
  const ND = sameSeed ? NL : tonalPalette(darkSeed.hue, neutralChroma);
  const NVD = sameSeed ? NVL : tonalPalette(darkSeed.hue, neutralVariantChroma);
  const isHigh = contrast === "high";
  const textPrimaryLightTone = isHigh ? 0 : 10;
  const textPrimaryDarkTone = isHigh ? 99 : 90;
  const textSecondaryLightTone = isHigh ? 20 : 30;
  const textSecondaryDarkTone = isHigh ? 80 : 70;
  const borderSubtleAlpha = isHigh ? 0.2 : 0.1;
  const borderEmphasizedStartLight = isHigh ? 50 : 70;
  const borderEmphasizedStartDark = isHigh ? 50 : 30;
  const borderEmphasized = ld(ensureContrastTone(lightSeed.hue, neutralVariantChroma, borderEmphasizedStartLight, -1, NL[99], NON_TEXT_MIN_CONTRAST), ensureContrastTone(darkSeed.hue, neutralVariantChroma, borderEmphasizedStartDark, 1, ND[10], NON_TEXT_MIN_CONTRAST));
  return {
    // Core semantic — only with a seed accent. Without one these fall through
    // to colorDefaults, whose --color-accent is NOT what the default seed
    // derives: defaulting the seed instead of omitting the tokens would
    // recolor every neutral-only theme. Nullish and not truthy, matching the
    // seed above, so a supplied-but-malformed accent keeps its old behavior.
    ...accent != null ? {
      "--color-accent": ld(PL[40], PD[80]),
      // Derived accent tokens reference --color-accent instead of baking its
      // resolved hex, so a scoped override of the base token re-accents the
      // whole subtree at runtime. --color-on-accent stays baked: it is a
      // contrast computation against the accent, which CSS cannot express.
      "--color-accent-muted": ld(accentWithAlpha(0.2), accentWithAlpha(0.25)),
      "--color-on-accent": ld(PL[100], PD[20])
    } : null,
    "--color-neutral": ld(hexWithAlpha(NL[10], 0.1), hexWithAlpha(ND[90], 0.2)),
    "--color-background-surface": ld(NL[99], ND[10]),
    "--color-background-body": ld(NL[95], ND[5]),
    "--color-overlay": ld(hexWithAlpha(NL[10], 0.4), hexWithAlpha(ND[10], 0.6)),
    "--color-overlay-hover": ld(hexWithAlpha(NL[10], 0.05), hexWithAlpha(ND[100], 0.05)),
    "--color-overlay-pressed": ld(hexWithAlpha(NL[10], 0.1), hexWithAlpha(ND[100], 0.1)),
    "--color-background-muted": ld(hexWithAlpha(NL[10], 0.05), hexWithAlpha(ND[10], 0.5)),
    // Text
    "--color-text-primary": ld(NL[textPrimaryLightTone], ND[textPrimaryDarkTone]),
    "--color-text-secondary": ld(NVL[textSecondaryLightTone], NVD[textSecondaryDarkTone]),
    "--color-text-disabled": ld(NVL[60], NVD[40]),
    "--color-text-accent": "var(--color-accent)",
    // Icon
    "--color-icon-accent": "var(--color-accent)",
    "--color-icon-primary": ld(NL[textPrimaryLightTone], ND[textPrimaryDarkTone]),
    "--color-icon-secondary": ld(NVL[textSecondaryLightTone], NVD[textSecondaryDarkTone]),
    "--color-icon-disabled": ld(NVL[60], NVD[40]),
    // Surface variants
    "--color-background-card": ld(NL[99], ND[10]),
    "--color-background-popover": ld(NL[99], ND[20]),
    "--color-background-inverted": ld(NL[10], ND[99]),
    // Border
    // Decorative hairline — not a WCAG 1.4.11 boundary. High contrast
    // doubles the alpha so structural boundaries stay perceivable.
    "--color-border": ld(hexWithAlpha(NL[10], borderSubtleAlpha), hexWithAlpha(ND[95], borderSubtleAlpha)),
    "--color-border-emphasized": borderEmphasized,
    // Effects
    "--color-skeleton": ld(NVL[70], NVD[30]),
    // Channel-on-body surface (ProgressBar/Slider tracks, Switch off-state).
    // Defaults to the same NV[70]/NV[30] ramp stop as --color-skeleton.
    "--color-track": ld(NVL[70], NVD[30]),
    "--color-shadow": ld(hexWithAlpha(NL[0], 0.1), hexWithAlpha(ND[0], 0.3)),
    "--color-tint-hover": ld("black", "white")
  };
}
function resolveTokenValue$1(value, {
  strict = false
} = {}) {
  if (typeof value === "string") {
    return value;
  }
  if (Array.isArray(value) && value.length === 2 && typeof value[0] === "string" && typeof value[1] === "string") {
    return `light-dark(${value[0]}, ${value[1]})`;
  }
  if (strict) {
    throw new Error("Theme token values must be CSS strings or [light, dark] string tuples.");
  }
  if (Array.isArray(value)) {
    return `light-dark(${value[0]}, ${value[1]})`;
  }
  return value;
}
function resolveFontWeight(weight) {
  if (typeof weight === "number") {
    return String(weight);
  }
  const named = {
    normal: "var(--font-weight-normal)",
    medium: "var(--font-weight-medium)",
    semibold: "var(--font-weight-semibold)",
    bold: "var(--font-weight-bold)"
  };
  return named[weight] ?? weight;
}
function buildFontFamily(family, fallbacks) {
  if (!family) {
    return void 0;
  }
  const quoted = family.includes(" ") ? `"${family}"` : family;
  if (fallbacks) {
    return `${quoted}, ${fallbacks}`;
  }
  return quoted;
}
function buildTypeScaleConfig(typo) {
  if (!typo.scale) {
    return void 0;
  }
  const headingWeights = {};
  const headingRole = typo.heading;
  if (headingRole?.weights) {
    for (const [level, w] of Object.entries(headingRole.weights)) {
      if (w) {
        headingWeights[Number(level)] = resolveFontWeight(w);
      }
    }
  }
  const defaultHeadingWeight = headingRole?.weight ? resolveFontWeight(headingRole.weight) : void 0;
  if (defaultHeadingWeight) {
    for (let i = 1; i <= 6; i++) {
      if (!(i in headingWeights)) {
        headingWeights[i] = defaultHeadingWeight;
      }
    }
  }
  const textWeights = {};
  if (typo.body?.weight) {
    textWeights.body = resolveFontWeight(typo.body.weight);
  }
  if (typo.code?.weight) {
    textWeights.code = resolveFontWeight(typo.code.weight);
  }
  return {
    base: typo.scale.base,
    ratio: typo.scale.ratio,
    weights: {
      ...Object.keys(headingWeights).length > 0 ? {
        heading: headingWeights
      } : {},
      ...Object.keys(textWeights).length > 0 ? {
        text: textWeights
      } : {}
    }
  };
}
function buildFontFamilyTokens(typo) {
  const tokens = {};
  const bodyFamily = buildFontFamily(typo.body?.family, typo.body?.fallbacks);
  const headingFamily = buildFontFamily(typo.heading?.family, typo.heading?.fallbacks) ?? bodyFamily;
  const codeFamily = buildFontFamily(typo.code?.family, typo.code?.fallbacks);
  if (bodyFamily) {
    tokens["--font-family-body"] = bodyFamily;
  }
  if (headingFamily) {
    tokens["--font-family-heading"] = headingFamily;
  }
  if (codeFamily) {
    tokens["--font-family-code"] = codeFamily;
  }
  return tokens;
}
function resolveThemeValues(input, seed, {
  strictTokens = false,
  inheritedCharacter,
  standardBeneath
} = {}) {
  const tokens = {
    ...seed?.tokens
  };
  const typo = input.typography;
  const typeScaleConfig = typo ? buildTypeScaleConfig(typo) : void 0;
  if (input.color) {
    Object.assign(tokens, expandColorScale(input.color));
  }
  if (typeScaleConfig) {
    Object.assign(tokens, expandTypeScale(typeScaleConfig));
  }
  if (input.radius) {
    Object.assign(tokens, expandRadiusScale(input.radius));
  }
  if (input.motion) {
    const motion = expandThemeMotion(input.motion);
    Object.assign(tokens, motion);
    let writesDurations = false;
    for (const [name, value] of Object.entries(motion)) {
      const preTempo = preTempoName(name);
      if (preTempo !== name) {
        writesDurations = true;
        if (!(preTempo in motion)) {
          tokens[preTempo] = value;
        }
      }
    }
    if (writesDurations && !(MOTION_TEMPO_PROPERTY in motion)) {
      tokens[MOTION_TEMPO_PROPERTY] = "1";
    }
  }
  if (typo) {
    Object.assign(tokens, buildFontFamilyTokens(typo));
  }
  if (input.syntax) {
    const prefix = "--color-syntax-";
    for (const [key, value] of Object.entries(input.syntax.tokens)) {
      tokens[prefix + key] = value;
    }
  }
  if (input.tokens) {
    const own2 = input.tokens;
    for (const [key, value] of Object.entries(input.tokens)) {
      if (value !== void 0) {
        tokens[key] = resolveTokenValue$1(value, {
          strict: strictTokens
        });
        const preTempo = preTempoName(key);
        if (preTempo !== key && own2[preTempo] === void 0) {
          tokens[preTempo] = tokens[key];
        }
      }
    }
  }
  const own = input.tokens ?? {};
  const ownCharacter = input.motion != null && "character" in input.motion ? input.motion.character : void 0;
  const character = ownCharacter ?? inheritedCharacter;
  if (ownCharacter === "standard" || own["--ease-standard"] !== void 0 && (character === void 0 || character === "standard")) {
    const standard = tokens["--ease-standard"] ?? standardBeneath ?? easeDefaults["--ease-standard"];
    for (const name of ["--ease-entrance", "--ease-move"]) {
      if (own[name] === void 0) {
        tokens[name] = standard;
      }
    }
  }
  let components = withoutUnsetComponents(input.components);
  if (typeScaleConfig) {
    components = deepMergeComponents(generateTypeScaleComponents(), input.components);
  }
  return {
    tokens,
    components
  };
}
const CSS_NAME_CHARACTER = String.raw`(?:[-_a-zA-Z0-9]|\P{ASCII}|\\(?:[0-9a-fA-F]{1,6}[ \t\r\n\f]?|[^\r\n\f]))`;
const CSS_VAR_PATTERN = new RegExp(`var\\(\\s*(--${CSS_NAME_CHARACTER}*)(?=\\s*(?:,|\\)))`, "giu");
function hasOwn(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key);
}
function resolveTokenValue(value, path) {
  if (typeof value === "string") {
    return value;
  }
  if (Array.isArray(value) && value.length === 2 && typeof value[0] === "string" && typeof value[1] === "string") {
    return `light-dark(${value[0]}, ${value[1]})`;
  }
  throw new Error(`${path} must be a CSS string or a [light, dark] string tuple.`);
}
class SelfReferenceError extends Error {
}
function collectCustomPropertyReferences(value, refs, holding = /* @__PURE__ */ new Set()) {
  if (typeof value === "string") {
    CSS_VAR_PATTERN.lastIndex = 0;
    for (let match = CSS_VAR_PATTERN.exec(value); match; match = CSS_VAR_PATTERN.exec(value)) {
      refs.add(match[1]);
    }
    return;
  }
  if (value && typeof value === "object") {
    if (holding.has(value)) {
      throw new SelfReferenceError();
    }
    holding.add(value);
    const nested = Array.isArray(value) ? value : Object.values(value);
    for (const item of nested) {
      collectCustomPropertyReferences(item, refs, holding);
    }
    holding.delete(value);
  }
}
function assertNoTokenCycles(tokenValues, context, relevantNames, contextOf) {
  const dependencies = /* @__PURE__ */ new Map();
  for (const [name, value] of Object.entries(tokenValues)) {
    const refs = /* @__PURE__ */ new Set();
    try {
      collectCustomPropertyReferences(value, refs, /* @__PURE__ */ new Set([tokenValues]));
    } catch (error) {
      if (!(error instanceof SelfReferenceError)) {
        throw error;
      }
      const where = contextOf?.(name) ?? context;
      throw new Error(`${where ? `${where}: ` : ""}tokens refers to itself: the value of ${name} holds an object it sits in, so it never ends and is no token value.`, {
        cause: error
      });
    }
    dependencies.set(name, [...refs].filter((reference) => hasOwn(tokenValues, reference)));
  }
  const findCyclePath = (start, component) => {
    const path = [start];
    const onPath = new Set(path);
    const search = (name) => {
      for (const dependency of dependencies.get(name) ?? []) {
        if (!component.has(dependency)) {
          continue;
        }
        if (dependency === start) {
          path.push(start);
          return true;
        }
        if (onPath.has(dependency)) {
          continue;
        }
        path.push(dependency);
        onPath.add(dependency);
        if (search(dependency)) {
          return true;
        }
        onPath.delete(dependency);
        path.pop();
      }
      return false;
    };
    search(start);
    return path;
  };
  let nextIndex = 0;
  const indexes = /* @__PURE__ */ new Map();
  const lowlinks = /* @__PURE__ */ new Map();
  const stack = [];
  const onStack = /* @__PURE__ */ new Set();
  const visit = (name) => {
    const index = nextIndex++;
    indexes.set(name, index);
    lowlinks.set(name, index);
    stack.push(name);
    onStack.add(name);
    for (const dependency of dependencies.get(name) ?? []) {
      if (!indexes.has(dependency)) {
        visit(dependency);
        lowlinks.set(name, Math.min(lowlinks.get(name) ?? index, lowlinks.get(dependency) ?? 0));
      } else if (onStack.has(dependency)) {
        lowlinks.set(name, Math.min(lowlinks.get(name) ?? index, indexes.get(dependency) ?? 0));
      }
    }
    if (lowlinks.get(name) !== index) {
      return;
    }
    const component = [];
    let member;
    do {
      member = stack.pop() ?? name;
      onStack.delete(member);
      component.push(member);
    } while (member !== name);
    const hasCycle = component.length > 1 || (dependencies.get(component[0]) ?? []).includes(component[0]);
    if (!hasCycle || relevantNames && !component.some((componentName) => relevantNames.has(componentName))) {
      return;
    }
    const start = component.find((componentName) => relevantNames?.has(componentName)) ?? component[0];
    const cycle = findCyclePath(start, new Set(component)).join(" -> ");
    throw new Error(`${context ? `${context}: ` : ""}Theme token cycle detected: ${cycle}.`);
  };
  for (const name of Object.keys(tokenValues)) {
    if (!indexes.has(name)) {
      visit(name);
    }
  }
}
function resolveAdaptationLocalTokens(themeName, ruleIndex, declarations, rootLocalTokens) {
  const path = `defineTheme("${themeName}").adaptations.rules[${ruleIndex}].value.localTokens`;
  if (declarations === void 0) {
    return void 0;
  }
  if (declarations === null || typeof declarations !== "object" || Array.isArray(declarations)) {
    throw new Error(`${path} must be a token map.`);
  }
  const resolved = {};
  for (const [name, value] of Object.entries(declarations)) {
    if (value === void 0) {
      continue;
    }
    if (!rootLocalTokens || !hasOwn(rootLocalTokens, name)) {
      throw new Error(`${path}["${name}"] cannot enroll a theme-local token. Declare it in the root theme or an exact enrolled base first.`);
    }
    resolved[name] = resolveTokenValue(value, `${path}["${name}"]`);
  }
  return Object.keys(resolved).length > 0 ? resolved : void 0;
}
const WIDTH_BREAKPOINT_NAMES = ["sm", "md", "lg", "xl", "2xl"];
const DEFAULT_WIDTH_BREAKPOINTS = Object.freeze({
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536
});
function widthBelowFeature(px) {
  return `(width < ${px}px)`;
}
function heightBelowFeature(px) {
  return `(height < ${px}px)`;
}
function widthFromFeature(px) {
  return `(width >= ${px}px)`;
}
const COMPACT_HEIGHT_BELOW = 500;
function compactDefinition(points = DEFAULT_WIDTH_BREAKPOINTS) {
  const width = widthBelowFeature(points.md);
  const height = heightBelowFeature(COMPACT_HEIGHT_BELOW);
  return Object.freeze({
    widthBelow: points.md,
    heightBelow: COMPACT_HEIGHT_BELOW,
    query: `${width}, ${height}`,
    coarsePointerQuery: `${width} and (pointer: coarse), ${height} and (pointer: coarse)`
  });
}
compactDefinition();
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function assertRecord(value, path) {
  if (!isRecord(value)) {
    throw new Error(`${path} must be an object.`);
  }
}
function assertAllowedKeys(value, allowed, path) {
  for (const key of Object.keys(value)) {
    if (!allowed.has(key)) {
      throw new Error(`${path}.${key} is not supported.`);
    }
  }
}
function cloneData(value, path = "value", holding = /* @__PURE__ */ new Set()) {
  if (Array.isArray(value) || isRecord(value)) {
    if (holding.has(value)) {
      throw new Error(`${path} holds an object it sits in, so it never ends and is no theme value.`);
    }
    holding.add(value);
    try {
      if (Array.isArray(value)) {
        const cloned = [];
        for (const [i, item] of value.entries()) {
          cloned.push(cloneData(item, `${path}[${i}]`, holding));
        }
        return cloned;
      }
      return Object.fromEntries(Object.entries(value).map(([key, nested]) => [key, cloneData(nested, `${path}.${key}`, holding)]));
    } finally {
      holding.delete(value);
    }
  }
  return value;
}
const BREAKPOINT_NAMES = new Set(WIDTH_BREAKPOINT_NAMES);
const RULE_KEYS = /* @__PURE__ */ new Set(["when", "value"]);
const CONDITION_AXES = ["width", "pointer", "contrast", "motion"];
const CONDITION_KEYS = new Set(CONDITION_AXES);
const WIDTH_CONDITION_KEYS = /* @__PURE__ */ new Set(["from", "below"]);
const VALUE_KEYS = /* @__PURE__ */ new Set(["typography", "color", "radius", "motion", "tokens", "localTokens", "components"]);
function normalizeBreakpointOverrides(value, path) {
  assertRecord(value, path);
  assertAllowedKeys(value, BREAKPOINT_NAMES, path);
  const result = {};
  for (const name of WIDTH_BREAKPOINT_NAMES) {
    const point = value[name];
    if (point === void 0) {
      continue;
    }
    if (typeof point !== "number" || !Number.isFinite(point) || point <= 0) {
      throw new Error(`${path}.${name} must be a finite positive number of CSS pixels.`);
    }
    result[name] = point;
  }
  return result;
}
function assertCompleteBreakpoints(value, path) {
  const overrides = normalizeBreakpointOverrides(value, path);
  for (const name of WIDTH_BREAKPOINT_NAMES) {
    if (overrides[name] === void 0) {
      throw new Error(`${path}.${name} is missing from the effective breakpoint map.`);
    }
  }
  return overrides;
}
function assertIncreasingBreakpoints(points, path) {
  let previous;
  for (const name of WIDTH_BREAKPOINT_NAMES) {
    if (previous !== void 0 && points[name] <= points[previous]) {
      throw new Error(`${path} must be strictly increasing: ${name} (${points[name]}) is not above ${previous} (${points[previous]}).`);
    }
    previous = name;
  }
}
function normalizeCondition(value, path) {
  assertRecord(value, path);
  assertAllowedKeys(value, CONDITION_KEYS, path);
  const defined = Object.fromEntries(Object.entries(value).filter(([, nested]) => nested !== void 0));
  if (Object.keys(defined).length === 0) {
    throw new Error(`${path} must contain at least one condition.`);
  }
  const condition = cloneData(defined, path);
  if (condition.width !== void 0) {
    assertRecord(condition.width, `${path}.width`);
    assertAllowedKeys(condition.width, WIDTH_CONDITION_KEYS, `${path}.width`);
    if (condition.width.from === void 0 && condition.width.below === void 0) {
      throw new Error(`${path}.width must contain \`from\`, \`below\`, or both.`);
    }
    for (const edge of ["from", "below"]) {
      const name = condition.width[edge];
      if (name !== void 0 && (typeof name !== "string" || !BREAKPOINT_NAMES.has(name))) {
        throw new Error(`${path}.width.${edge} must be one of ${WIDTH_BREAKPOINT_NAMES.join(", ")}.`);
      }
    }
  }
  if (condition.pointer !== void 0 && condition.pointer !== "coarse" && condition.pointer !== "fine") {
    throw new Error(`${path}.pointer must be 'coarse' or 'fine'.`);
  }
  if (condition.contrast !== void 0 && condition.contrast !== "more" && condition.contrast !== "less" && condition.contrast !== "no-preference") {
    throw new Error(`${path}.contrast must be 'more', 'less', or 'no-preference'.`);
  }
  if (condition.motion !== void 0 && condition.motion !== "reduce" && condition.motion !== "no-preference") {
    throw new Error(`${path}.motion must be 'reduce' or 'no-preference'.`);
  }
  return condition;
}
function normalizeValue(value, path) {
  assertRecord(value, path);
  assertAllowedKeys(value, VALUE_KEYS, path);
  for (const key of VALUE_KEYS) {
    const nested = value[key];
    if (nested !== void 0 && !isRecord(nested)) {
      throw new Error(`${path}.${key} must be an object.`);
    }
  }
  return cloneData(value, path);
}
function normalizeRule(value, path) {
  assertRecord(value, path);
  assertAllowedKeys(value, RULE_KEYS, path);
  if (!Object.prototype.hasOwnProperty.call(value, "when")) {
    throw new Error(`${path}.when is required.`);
  }
  if (!Object.prototype.hasOwnProperty.call(value, "value")) {
    throw new Error(`${path}.value is required.`);
  }
  return {
    when: normalizeCondition(value.when, `${path}.when`),
    value: normalizeValue(value.value, `${path}.value`)
  };
}
function normalizeRules(value, path) {
  if (!Array.isArray(value)) {
    throw new Error(`${path} must be an array of {when, value} objects.`);
  }
  for (let index = 0; index < value.length; index++) {
    if (!Object.prototype.hasOwnProperty.call(value, index)) {
      throw new Error(`${path}[${index}] must be present.`);
    }
  }
  return value.map((rule, index) => normalizeRule(rule, `${path}[${index}]`));
}
function normalizeThemeAdaptations(themeName, inherited, input) {
  const rootPath = `defineTheme("${themeName}").adaptations`;
  let inheritedPoints = {
    ...DEFAULT_WIDTH_BREAKPOINTS
  };
  let inheritedRules = [];
  if (inherited !== void 0) {
    assertRecord(inherited, `defineTheme("${themeName}").extends.__adaptations`);
    assertAllowedKeys(inherited, /* @__PURE__ */ new Set(["widthBreakpoints", "rules"]), `defineTheme("${themeName}").extends.__adaptations`);
    inheritedPoints = assertCompleteBreakpoints(inherited.widthBreakpoints, `defineTheme("${themeName}").extends.__adaptations.widthBreakpoints`);
    inheritedRules = normalizeRules(inherited.rules, `defineTheme("${themeName}").extends.__adaptations.rules`);
  }
  let ownPoints = {};
  let ownRules = [];
  const widthBreakpoints = {
    ...inheritedPoints,
    ...ownPoints
  };
  assertIncreasingBreakpoints(widthBreakpoints, `${rootPath}.widthBreakpoints`);
  return {
    widthBreakpoints,
    rules: [...inheritedRules, ...ownRules]
  };
}
function mergeRole(root, rule) {
  if (!root) {
    return rule;
  }
  if (!rule) {
    return root;
  }
  return {
    ...root,
    ...rule,
    weights: root.weights || rule.weights ? {
      ...root.weights,
      ...rule.weights
    } : void 0
  };
}
function assertFiniteNumber(value, path) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`${path} must be a finite number.`);
  }
}
function completeTypography(root, rule, path) {
  const writesScale = rule.scale !== void 0 || [rule.body, rule.heading, rule.code].some((role) => role?.weight !== void 0 || role?.weights !== void 0);
  let scale = writesScale ? root?.scale : void 0;
  if (rule.scale !== void 0) {
    const base = rule.scale.base ?? root?.scale?.base;
    const ratio = rule.scale.ratio ?? root?.scale?.ratio;
    if (base === void 0 || ratio === void 0) {
      throw new Error(`${path}.scale must supply both \`base\` and \`ratio\` unless the missing field exists on the effective root typography axis.`);
    }
    assertFiniteNumber(base, `${path}.scale.base`);
    assertFiniteNumber(ratio, `${path}.scale.ratio`);
    scale = {
      base,
      ratio
    };
  } else if (writesScale && scale === void 0) {
    throw new Error(`${path} sets typography weights without an effective root scale. Supply \`scale.base\` and \`scale.ratio\` in the same rule.`);
  }
  return {
    ...scale ? {
      scale
    } : {},
    body: mergeRole(root?.body, rule.body),
    heading: mergeRole(root?.heading, rule.heading),
    code: mergeRole(root?.code, rule.code)
  };
}
function completeRadius(root, rule, path) {
  const base = rule.base ?? root?.base;
  const multiplier = rule.multiplier ?? root?.multiplier;
  if (base === void 0 || multiplier === void 0) {
    throw new Error(`${path} must supply both \`base\` and \`multiplier\` unless the missing field exists on the effective root radius axis.`);
  }
  assertFiniteNumber(base, `${path}.base`);
  assertFiniteNumber(multiplier, `${path}.multiplier`);
  return {
    base,
    multiplier
  };
}
function completeMotion(root, rule, path) {
  if (rule.reducedMotion !== void 0) {
    throw new Error(`${path}.reducedMotion is a theme-wide setting: set it on the theme's own motion, not in an adaptation rule.`);
  }
  const tempo = rule.tempo ?? root?.tempo;
  const character = rule.character ?? root?.character;
  const knobs = {
    ...tempo !== void 0 ? {
      tempo
    } : {},
    ...character !== void 0 ? {
      character
    } : {}
  };
  if (knobs.tempo !== void 0) {
    assertFiniteNumber(knobs.tempo, `${path}.tempo`);
  }
  const rootScale = root != null && "fast" in root ? root : {};
  const writesScale = rule.fast !== void 0 || rule.medium !== void 0 || rule.ratio !== void 0 || rule.slow !== void 0 || rule.easing !== void 0;
  if (!writesScale && "fast" in rootScale === false) {
    return knobs;
  }
  const fast = rule.fast ?? rootScale.fast;
  const medium = rule.medium ?? rootScale.medium;
  const ratio = rule.ratio ?? rootScale.ratio;
  if (fast === void 0 || medium === void 0 || ratio === void 0) {
    throw new Error(`${path} must supply \`fast\`, \`medium\`, and \`ratio\` unless each missing field exists on the effective root motion axis.`);
  }
  assertFiniteNumber(fast, `${path}.fast`);
  assertFiniteNumber(medium, `${path}.medium`);
  assertFiniteNumber(ratio, `${path}.ratio`);
  const slow = rule.slow ?? rootScale.slow;
  if (slow !== void 0) {
    assertFiniteNumber(slow, `${path}.slow`);
  }
  const easing = rule.easing ?? rootScale.easing;
  return {
    fast,
    medium,
    ratio,
    ...slow !== void 0 ? {
      slow
    } : {},
    ...easing !== void 0 ? {
      easing
    } : {},
    ...knobs
  };
}
function valueToThemeInput(themeName, ruleIndex, value, axes) {
  const path = `defineTheme("${themeName}").adaptations.rules[${ruleIndex}].value`;
  return {
    typography: value.typography ? completeTypography(axes.typography, value.typography, `${path}.typography`) : void 0,
    color: value.color ? {
      ...axes.color,
      ...value.color
    } : void 0,
    radius: value.radius ? completeRadius(axes.radius, value.radius, `${path}.radius`) : void 0,
    motion: value.motion ? completeMotion(axes.motion, value.motion, `${path}.motion`) : void 0,
    tokens: value.tokens,
    components: value.components
  };
}
function assertConcreteLeaf(value, path) {
  if (typeof value === "string") {
    if (/\b(?:NaN|undefined)\b/.test(value)) {
      throw new Error(`${path} resolved to the invalid CSS value "${value}".`);
    }
    return;
  }
  if (isRecord(value)) {
    for (const [key, nested] of Object.entries(value)) {
      assertConcreteLeaf(nested, `${path}.${key}`);
    }
    return;
  }
  throw new Error(`${path} must resolve to a concrete CSS string.`);
}
function mediaQueryForCondition(themeName, ruleIndex, condition, points) {
  const path = `defineTheme("${themeName}").adaptations.rules[${ruleIndex}].when`;
  const parts = [];
  if (condition.width) {
    const from = condition.width.from;
    const below = condition.width.below;
    if (from !== void 0 && below !== void 0 && points[from] >= points[below]) {
      throw new Error(`${path}.width must resolve to \`from < below\`; ${from} is ${points[from]}px and ${below} is ${points[below]}px.`);
    }
    if (from !== void 0) {
      parts.push(widthFromFeature(points[from]));
    }
    if (below !== void 0) {
      parts.push(widthBelowFeature(points[below]));
    }
  }
  if (condition.pointer !== void 0) {
    parts.push(`(pointer: ${condition.pointer})`);
  }
  if (condition.contrast !== void 0) {
    parts.push(`(prefers-contrast: ${condition.contrast})`);
  }
  if (condition.motion !== void 0) {
    parts.push(`(prefers-reduced-motion: ${condition.motion})`);
  }
  if (parts.length === 0) {
    throw new Error(`${path} must contain at least one concrete condition.`);
  }
  return parts.join(" and ");
}
const ENVIRONMENT_VALUES = {
  pointer: ["coarse", "fine", "none"],
  contrast: ["more", "less", "no-preference", "custom"],
  motion: ["reduce", "no-preference"]
};
const COMPLETE_ENVIRONMENT_VALUES = ENVIRONMENT_VALUES;
function conditionMatchesEnvironment(condition, points, environment) {
  const from = condition.width?.from;
  if (from !== void 0 && environment.width < points[from]) {
    return false;
  }
  const below = condition.width?.below;
  if (below !== void 0 && environment.width >= points[below]) {
    return false;
  }
  if (condition.pointer !== void 0 && condition.pointer !== environment.pointer) {
    return false;
  }
  if (condition.contrast !== void 0 && condition.contrast !== environment.contrast) {
    return false;
  }
  if (condition.motion !== void 0 && condition.motion !== environment.motion) {
    return false;
  }
  return true;
}
function assertNoReachableTokenCycles(themeName, points, rootTokens, rootLocalTokens, rules) {
  const tokenRuleIndexes = rules.flatMap((rule, index) => Object.keys(rule.tokens).length > 0 || rule.localTokens && Object.keys(rule.localTokens).length > 0 ? [index] : []);
  if (tokenRuleIndexes.length === 0) {
    return;
  }
  const widthEnvironments = [0, ...WIDTH_BREAKPOINT_NAMES.map((name) => points[name])];
  const checkedMatchSets = /* @__PURE__ */ new Set();
  for (const width of widthEnvironments) {
    for (const pointer of COMPLETE_ENVIRONMENT_VALUES.pointer) {
      for (const contrast of COMPLETE_ENVIRONMENT_VALUES.contrast) {
        for (const motion of COMPLETE_ENVIRONMENT_VALUES.motion) {
          const environment = {
            width,
            pointer,
            contrast,
            motion
          };
          const matchingRuleIndexes = tokenRuleIndexes.filter((index) => conditionMatchesEnvironment(rules[index].when, points, environment));
          if (matchingRuleIndexes.length === 0) {
            continue;
          }
          const signature = matchingRuleIndexes.join(",");
          if (checkedMatchSets.has(signature)) {
            continue;
          }
          checkedMatchSets.add(signature);
          const effective = {
            ...rootTokens,
            ...rootLocalTokens
          };
          const relevantNames = /* @__PURE__ */ new Set();
          for (const index of matchingRuleIndexes) {
            const rule = rules[index];
            Object.assign(effective, rule.tokens, rule.localTokens);
            for (const name of Object.keys(rule.tokens)) {
              relevantNames.add(name);
            }
            for (const name of Object.keys(rule.localTokens ?? {})) {
              relevantNames.add(name);
            }
          }
          const indexes = matchingRuleIndexes.join(", ");
          const queries = matchingRuleIndexes.map((index) => rules[index].query).join("; ");
          const ruleContext = `defineTheme("${themeName}").adaptations ${matchingRuleIndexes.length === 1 ? "rule" : "overlapping rules"} [${indexes}] (${queries})`;
          assertNoTokenCycles(
            effective,
            ruleContext,
            relevantNames,
            // A value no matching rule sets is the theme's own root token (a
            // root local token that holds itself is refused before this).
            (name) => relevantNames.has(name) ? ruleContext : `defineTheme("${themeName}").tokens`
          );
        }
      }
    }
  }
}
function omitRootTypeScaleDefaults(resolved, root, authored) {
  if (!resolved || !root) {
    return resolved;
  }
  const components = {};
  for (const [component, rules] of Object.entries(resolved)) {
    for (const [key, styles] of Object.entries(rules)) {
      const writes = Object.fromEntries(Object.entries(styles).filter(([property]) => root[component]?.[key]?.[property] === void 0 || Object.hasOwn(authored?.[component]?.[key] ?? {}, property)));
      if (Object.keys(writes).length > 0) {
        (components[component] ??= {})[key] = writes;
      }
    }
  }
  return Object.keys(components).length > 0 ? components : void 0;
}
function resolveThemeAdaptationRules(themeName, adaptations, axes, rootTokens, rootLocalTokens, rootComponents) {
  if (adaptations.rules.length === 0) {
    return void 0;
  }
  const resolvedRules = adaptations.rules.map((rule, index) => {
    const input = valueToThemeInput(themeName, index, rule.value, axes);
    const resolved = resolveThemeValues(
      input,
      void 0,
      // Authored adaptation values are a new surface with no legacy
      // acceptance to preserve, so a malformed token is rejected here rather
      // than emitted. The root path stays lenient for compatibility.
      // SYNC: packages/core/src/theme/resolveThemeValues.ts (resolveTokenValue)
      // A rule without motion of its own keeps the theme's character, so its
      // explicit --ease-standard leaves that character's curves alone; one
      // at 'standard' matches the theme's --ease-standard.
      {
        strictTokens: true,
        inheritedCharacter: axes.motion?.character,
        standardBeneath: rootTokens["--ease-standard"]
      }
    );
    for (const [name, value] of Object.entries(resolved.tokens)) {
      assertConcreteLeaf(value, `defineTheme("${themeName}").adaptations.rules[${index}].value.tokens["${name}"]`);
    }
    if (resolved.components) {
      assertConcreteLeaf(resolved.components, `defineTheme("${themeName}").adaptations.rules[${index}].value.components`);
    }
    for (const name of Object.keys(rule.value.tokens ?? {})) {
      if (rootLocalTokens && Object.prototype.hasOwnProperty.call(rootLocalTokens, name)) {
        throw new Error(`defineTheme("${themeName}").adaptations.rules[${index}].value.tokens["${name}"] matches an enrolled theme-local declaration; write it through value.localTokens instead.`);
      }
    }
    const localTokens = resolveAdaptationLocalTokens(themeName, index, rule.value.localTokens, rootLocalTokens);
    return {
      when: rule.when,
      query: mediaQueryForCondition(themeName, index, rule.when, adaptations.widthBreakpoints),
      tokens: resolved.tokens,
      localTokens,
      components: input.typography?.scale ? omitRootTypeScaleDefaults(
        resolved.components,
        rootComponents,
        // A value the rule leaves undefined is no write of its own.
        withoutUnsetComponents(rule.value.components)
      ) : resolved.components
    };
  });
  assertNoReachableTokenCycles(themeName, adaptations.widthBreakpoints, rootTokens, rootLocalTokens, resolvedRules);
  return resolvedRules;
}
function sharedKey(name, version) {
  return /* @__PURE__ */ Symbol.for(`@astryxdesign/core/${name}/v${version}`);
}
function realmValue(key, create, accepts = () => true) {
  const realm = globalThis;
  if (Object.hasOwn(realm, key)) {
    const existing = realm[key];
    return accepts(existing) ? existing : create();
  }
  const value = create();
  realm[key] = value;
  return value;
}
function sharedState(name, version, create) {
  return realmValue(sharedKey(name, version), create);
}
function sharedForReact(name, version, create) {
  const byReact = realmValue(sharedKey(`react/${name}`, version), () => /* @__PURE__ */ new WeakMap(), (value2) => value2 instanceof WeakMap);
  if (byReact.has(reactExports.createElement)) {
    return byReact.get(reactExports.createElement);
  }
  const value = create();
  byReact.set(reactExports.createElement, value);
  return value;
}
const themeRegistry = sharedForReact("theme/theme-registry/themes", 1, () => /* @__PURE__ */ new Map());
function registerTheme(theme) {
  themeRegistry.set(theme.name, theme);
}
function isDefinedTheme(theme) {
  return typeof theme === "object" && theme !== null && "name" in theme && "tokens" in theme && !("styles" in theme);
}
const NAMESPACE = "astryx";
const classPrefix = NAMESPACE;
const dataAttrNamespace = NAMESPACE;
const cssVarNamespace = NAMESPACE;
function dataAttr(name) {
  return `data-${dataAttrNamespace}-${name}`;
}
function cssVar(name) {
  return `--${cssVarNamespace}-${name}`;
}
function themeDataAttributeName(prop) {
  return `data-${prop.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`;
}
function escapeAttributeValue(value) {
  let escaped = "";
  for (const char of value) {
    const codePoint = char.codePointAt(0) ?? 0;
    if (char === '"' || char === "\\" || codePoint < 32 || codePoint === 127) {
      escaped += `\\${(codePoint === 0 ? 65533 : codePoint).toString(16)} `;
    } else {
      escaped += char;
    }
  }
  return escaped;
}
function parseStyleKey(key) {
  if (key === "base") {
    return "";
  }
  return key.split("+").map((part) => {
    const separator = part.indexOf(":");
    const prop = separator === -1 ? part : part.slice(0, separator);
    const value = separator === -1 ? part : part.slice(separator + 1);
    return `[${themeDataAttributeName(prop)}="${escapeAttributeValue(value)}"]`;
  }).join("");
}
const PHYSICAL_RADIUS_CORNERS = ["top-left", "top-right", "bottom-right", "bottom-left"];
const LOGICAL_RADIUS_CORNERS = ["start-start", "start-end", "end-start", "end-end"];
const derivedVarRegistry = {
  avatar: [{
    property: "borderRadius",
    vars: ["--_avatar-radius"]
  }],
  banner: [{
    property: "borderRadius",
    vars: ["--_banner-radius"]
  }],
  "bottom-sheet": [{
    property: "padding",
    expand: "container"
  }],
  button: [{
    property: "borderRadius",
    vars: ["--_button-radius"]
  }],
  card: [{
    property: "borderRadius",
    vars: ["--_card-radius"],
    corners: true
  }, {
    property: "padding",
    expand: "container"
  }],
  "chat-composer": [{
    property: "borderRadius",
    vars: ["--_chat-composer-radius"]
  }, {
    property: "padding",
    vars: ["--_chat-composer-padding"]
  }],
  "checkbox-input": [{
    property: "gap",
    vars: ["--_checkbox-input-gap"],
    replaces: true
  }],
  dialog: [{
    property: "borderRadius",
    vars: ["--_dialog-radius"],
    corners: true
  }, {
    property: "padding",
    expand: "container"
  }],
  drawer: [{
    property: "padding",
    expand: "container"
  }],
  "context-menu": [{
    property: "borderRadius",
    vars: ["--_dropdown-menu-radius"],
    corners: true
  }, {
    property: "padding",
    vars: ["--_dropdown-menu-padding"]
  }],
  "dropdown-menu": [{
    property: "borderRadius",
    vars: ["--_dropdown-menu-radius"],
    corners: true
  }, {
    property: "padding",
    vars: ["--_dropdown-menu-padding"]
  }],
  field: [{
    property: "borderRadius",
    vars: ["--_field-radius"]
  }],
  "hover-card": [{
    property: "borderRadius",
    vars: ["--_hovercard-radius"]
  }],
  icon: [{
    property: "width",
    vars: ["--_icon-width"],
    replaces: true
  }, {
    property: "height",
    vars: ["--_icon-height"],
    replaces: true
  }],
  item: [{
    property: "paddingInline",
    vars: ["--_item-inset-inline"]
  }],
  "number-input": [{
    property: "padding",
    expand: "container"
  }, {
    property: "borderRadius",
    vars: ["--_field-radius"]
  }],
  popover: [{
    property: "borderRadius",
    vars: ["--_popover-radius"]
  }],
  "progress-bar-mark": [{
    property: "width",
    vars: ["--_progressbar-mark-width"],
    replaces: true
  }, {
    property: "height",
    vars: ["--_progressbar-mark-height"],
    replaces: true
  }],
  section: [{
    property: "padding",
    expand: "container"
  }],
  "segmented-control": [{
    property: "borderRadius",
    vars: ["--_segmented-control-radius"]
  }, {
    property: "padding",
    vars: ["--_segmented-control-padding"]
  }],
  "switch-field": [{
    property: "gap",
    vars: ["--_switch-field-gap"],
    replaces: true
  }],
  "switch-thumb": [{
    property: "width",
    vars: ["--_switch-thumb-width"],
    replaces: true
  }, {
    property: "height",
    vars: ["--_switch-thumb-height"],
    replaces: true
  }],
  // A pinned column replays its row's fill from --table-row-overlay: a
  // theme's row background reaches it through the same variable.
  "table-row": [{
    property: "backgroundColor",
    vars: ["--table-row-overlay"]
  }],
  "text-area": [{
    property: "paddingInline",
    vars: ["--_textarea-inline-padding"],
    replaces: true
  }]
};
function getDerivedVars(component, property) {
  const entries = derivedVarRegistry[component];
  if (!entries) {
    return [];
  }
  return entries.filter((e) => e.property === property);
}
const toLinear = (v) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const fromLinear = (v) => {
  const c = v <= 31308e-7 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  return c * 255;
};
function composite(top, under) {
  const a = top.a;
  return {
    r: top.r * a + under.r * (1 - a),
    g: top.g * a + under.g * (1 - a),
    b: top.b * a + under.b * (1 - a),
    a: 1
  };
}
function relativeLuminance({
  r,
  g,
  b
}) {
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}
function contrastRatio(foreground, background) {
  const bg = background.a < 1 ? composite(background, {
    r: 255,
    g: 255,
    b: 255
  }) : background;
  const fg = foreground.a < 1 ? composite(foreground, bg) : foreground;
  const a = relativeLuminance(fg);
  const b = relativeLuminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
function toOklch({
  r,
  g,
  b
}) {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    l: L,
    c: Math.hypot(A, B),
    h: Math.atan2(B, A)
  };
}
function oklchToLinear({
  l: L,
  c,
  h
}) {
  const A = c * Math.cos(h);
  const B = c * Math.sin(h);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
function fromOklch(color) {
  let c = color.c;
  for (let i = 0; i < 40; i++) {
    const rgb = oklchToLinear({
      ...color,
      c
    });
    if (rgb.every((v) => v >= -1e-4 && v <= 1 + 1e-4)) {
      const [r2, g2, b2] = rgb.map((v) => fromLinear(Math.min(1, Math.max(0, v))));
      return {
        r: r2,
        g: g2,
        b: b2,
        a: 1
      };
    }
    c *= 0.9;
  }
  const [r, g, b] = oklchToLinear({
    ...color,
    c: 0
  }).map((v) => fromLinear(Math.min(1, Math.max(0, v))));
  return {
    r,
    g,
    b,
    a: 1
  };
}
const STATUS_CHROMA_FLOOR = 0.03;
const STATUS_LIGHTNESS_RANGE = [0.2, 0.95];
function isChromatic(color) {
  const {
    l,
    c
  } = toOklch(color);
  return c >= STATUS_CHROMA_FLOOR && l >= STATUS_LIGHTNESS_RANGE[0] && l <= STATUS_LIGHTNESS_RANGE[1];
}
function solveLightness(color, backdrops, ratio) {
  const passes = (candidate) => backdrops.every((backdrop) => contrastRatio(candidate, backdrop) >= ratio);
  const opaque = {
    ...color,
    a: 1
  };
  if (passes(opaque)) {
    return opaque;
  }
  const meanLuminance = backdrops.reduce((sum, b) => sum + relativeLuminance(b), 0) / backdrops.length;
  const base = toOklch(opaque);
  const darker = meanLuminance > 0.18;
  let lo = darker ? 0 : base.l;
  let hi = darker ? base.l : 1;
  const at = (l) => fromOklch({
    ...base,
    l
  });
  const target = darker ? at(0) : at(1);
  if (!passes(target)) {
    return null;
  }
  for (let i = 0; i < 32; i++) {
    const mid = (lo + hi) / 2;
    const ok = passes(at(mid));
    if (darker) {
      if (ok) {
        lo = mid;
      } else {
        hi = mid;
      }
    } else if (ok) {
      hi = mid;
    } else {
      lo = mid;
    }
  }
  const solved = at(darker ? lo : hi);
  return passes(solved) ? solved : target;
}
function parseConcreteColor(value) {
  return value === void 0 ? null : parseColor(value);
}
function toHex(color) {
  const hex = formatHex(color.r, color.g, color.b);
  if (color.a >= 1) {
    return hex;
  }
  const alpha = Math.round(color.a * 255).toString(16).padStart(2, "0").toUpperCase();
  return `${hex}${alpha}`;
}
const STATUS_NAMES = ["info", "success", "warning", "error"];
const TEXT_RATIO = 4.5;
const SOLVE_RATIO = TEXT_RATIO + 0.08;
const MODES = ["light", "dark"];
function statusSourceToken(status) {
  return `--color-${status}`;
}
function splitTopLevel(input) {
  const parts = [];
  let depth = 0;
  let current = "";
  for (const ch of input) {
    if (ch === "(") {
      depth++;
    }
    if (ch === ")") {
      depth--;
    }
    if (ch === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  parts.push(current.trim());
  return parts;
}
function resolveToken(tokens, name, mode, seen = /* @__PURE__ */ new Set()) {
  if (seen.has(name)) {
    return void 0;
  }
  const raw = tokens[name] ?? colorDefaults[name];
  return resolveValue(tokens, raw, mode, /* @__PURE__ */ new Set([...seen, name]));
}
function resolveValue(tokens, raw, mode, seen) {
  if (Array.isArray(raw)) {
    return resolveValue(tokens, raw[mode === "light" ? 0 : 1], mode, seen);
  }
  if (typeof raw !== "string") {
    return void 0;
  }
  const value = raw.trim();
  if (/^light-dark\(/i.test(value) && value.endsWith(")")) {
    const [light, dark] = splitTopLevel(value.slice(value.indexOf("(") + 1, -1));
    return resolveValue(tokens, mode === "light" ? light : dark, mode, seen);
  }
  const ref = /^var\(\s*(--[\w-]+)\s*(?:,(.*))?\)$/s.exec(value);
  if (ref) {
    const resolved = resolveToken(tokens, ref[1], mode, seen);
    return resolved ?? (ref[2] ? resolveValue(tokens, ref[2], mode, seen) : void 0);
  }
  return value;
}
const CORE_TOKENS = {};
function resolveModes(tokens) {
  const names = /* @__PURE__ */ new Set([...Object.keys(colorDefaults), ...Object.keys(tokens)]);
  const at = (mode) => {
    const out = {};
    for (const name of names) {
      const value = resolveToken(tokens, name, mode);
      if (value !== void 0) {
        out[name] = value;
      }
    }
    return out;
  };
  return {
    light: at("light"),
    dark: at("dark")
  };
}
let coreCache;
function core() {
  coreCache ??= resolveModes(CORE_TOKENS);
  return coreCache;
}
function statusHue(status, resolved, mode) {
  const color = parseConcreteColor(resolved[statusSourceToken(status)]);
  if (color !== null && isChromatic(color)) {
    return {
      ...color,
      a: 1
    };
  }
  const fallback = parseConcreteColor(core()[mode][statusSourceToken(status)]);
  return fallback === null ? null : {
    ...fallback,
    a: 1
  };
}
function opaqueOver(color, under) {
  return color.a < 1 ? composite(color, under) : color;
}
function deriveForMode(status, resolved, mode) {
  const source = parseConcreteColor(resolved[statusSourceToken(status)]);
  const hue = statusHue(status, resolved, mode);
  const surface = parseConcreteColor(resolved["--color-background-surface"]);
  const cardColor = parseConcreteColor(resolved["--color-background-card"]);
  const muted = parseConcreteColor(resolved[`--color-${status}-muted`]);
  const onDark = parseConcreteColor(resolved["--color-on-dark"]);
  const onLight = parseConcreteColor(resolved["--color-on-light"]);
  if (source === null || hue === null || surface === null || cardColor === null || muted === null || onDark === null || onLight === null) {
    return null;
  }
  const opaqueSurface = opaqueOver(surface, {
    r: 255,
    g: 255,
    b: 255
  });
  const card = opaqueOver(cardColor, opaqueSurface);
  const fill = opaqueOver(source, opaqueSurface);
  const roles = {};
  const lightInk = opaqueOver(onDark, fill);
  const darkInk = opaqueOver(onLight, fill);
  const themeInk = contrastRatio(lightInk, fill) >= contrastRatio(darkInk, fill) ? lightInk : darkInk;
  const white = {
    r: 255,
    g: 255,
    b: 255,
    a: 1
  };
  const black = {
    r: 0,
    g: 0,
    b: 0,
    a: 1
  };
  roles.on = contrastRatio(themeInk, fill) >= TEXT_RATIO ? themeInk : contrastRatio(white, fill) >= contrastRatio(black, fill) ? white : black;
  const text = solveLightness(hue, [opaqueSurface, card], SOLVE_RATIO);
  if (text !== null) {
    roles.text = text;
  }
  const pale = composite(muted.a < 1 ? muted : {
    ...muted,
    a: 1
  }, opaqueSurface);
  const onMuted = solveLightness(hue, [pale], SOLVE_RATIO);
  if (onMuted !== null) {
    roles.onMuted = onMuted;
  }
  return roles;
}
const ROLE_TOKENS = {
  on: (s) => `--color-on-${s}`,
  text: (s) => `--color-text-${s}`,
  onMuted: (s) => `--color-on-${s}-muted`
};
function deriveStatusRoleTokens(tokens, localTokens = {}) {
  const authored = new Set(Object.keys(tokens));
  const surfaceSet = authored.has("--color-background-surface") || authored.has("--color-background-card");
  const inkSet = authored.has("--color-on-dark") || authored.has("--color-on-light");
  const resolved = resolveModes({
    ...localTokens,
    ...tokens
  });
  const entries = [];
  for (const status of STATUS_NAMES) {
    const fillSet = authored.has(statusSourceToken(status));
    const mutedSet = authored.has(`--color-${status}-muted`);
    const affects = {
      on: fillSet || inkSet,
      text: fillSet || surfaceSet,
      onMuted: fillSet || mutedSet || surfaceSet
    };
    if (!affects.on && !affects.text && !affects.onMuted) {
      continue;
    }
    const perMode = MODES.map((mode) => deriveForMode(status, resolved[mode], mode));
    if (perMode.some((r) => r === null)) {
      continue;
    }
    for (const key of Object.keys(ROLE_TOKENS)) {
      const token = ROLE_TOKENS[key](status);
      if (!affects[key] || authored.has(token)) {
        continue;
      }
      const [light, dark] = perMode.map((r) => r?.[key]);
      if (light === void 0 || dark === void 0) {
        continue;
      }
      entries.push([token, `light-dark(${toHex(light)}, ${toHex(dark)})`]);
    }
  }
  return entries;
}
function isNewline(ch) {
  return ch === "\n" || ch === "\r" || ch === "\f";
}
function isWhitespace(ch) {
  return ch === " " || ch === "	" || isNewline(ch);
}
function isHexDigit(ch) {
  return /^[0-9a-fA-F]$/.test(ch);
}
function isNameStart(ch) {
  return /^[A-Za-z_]$/.test(ch) || ch.charCodeAt(0) >= 128;
}
function isNameChar(ch) {
  return isNameStart(ch) || /^[0-9-]$/.test(ch);
}
function preprocess(input) {
  const normalized = input.replace(/\r\n?|\f/g, "\n").replace(/\0/g, "�");
  let output = "";
  for (let index = 0; index < normalized.length; index++) {
    const code = normalized.charCodeAt(index);
    if (code >= 55296 && code <= 56319) {
      const next = normalized.charCodeAt(index + 1);
      if (next >= 56320 && next <= 57343) {
        output += normalized[index] + normalized[index + 1];
        index++;
      } else {
        output += "�";
      }
    } else if (code >= 56320 && code <= 57343) {
      output += "�";
    } else {
      output += normalized[index];
    }
  }
  return output;
}
const NON_PRINTABLE = /[\x01-\x08\x0b\x0e-\x1f\x7f]/;
function isValidEscape(input, pos) {
  return input[pos] === "\\" && pos + 1 < input.length && !isNewline(input[pos + 1]);
}
function startsIdent(input, pos) {
  const ch = input[pos];
  if (ch === "-") {
    const next = input[pos + 1];
    return next !== void 0 && (next === "-" || isNameStart(next) || isValidEscape(input, pos + 1));
  }
  if (ch === "\\") {
    return isValidEscape(input, pos);
  }
  return ch !== void 0 && isNameStart(ch);
}
function consumeEscape(input, pos) {
  if (isHexDigit(input[pos])) {
    let end = pos;
    while (end < input.length && end - pos < 6 && isHexDigit(input[end])) {
      end++;
    }
    if (end < input.length && isWhitespace(input[end])) {
      end++;
    }
    return end;
  }
  const code = input.codePointAt(pos) ?? 0;
  return pos + (code > 65535 ? 2 : 1);
}
function consumeIdent(input, pos) {
  let name = "";
  let i = pos;
  while (i < input.length) {
    const ch = input[i];
    if (isNameChar(ch)) {
      name += ch;
      i++;
    } else if (isValidEscape(input, i)) {
      const end = consumeEscape(input, i + 1);
      if (isHexDigit(input[i + 1])) {
        const hex = input.slice(i + 1, end).trim();
        const code = parseInt(hex, 16);
        name += code === 0 || code > 1114111 || code >= 55296 && code <= 57343 ? "�" : String.fromCodePoint(code);
      } else {
        name += input.slice(i + 1, end);
      }
      i = end;
    } else {
      break;
    }
  }
  return {
    end: i,
    name
  };
}
function consumeString(input, pos) {
  const quote = input[pos];
  let i = pos + 1;
  while (i < input.length) {
    const ch = input[i];
    if (ch === quote) {
      return {
        end: i + 1
      };
    }
    if (isNewline(ch)) {
      return {
        reason: "a newline inside a quoted string makes a bad string"
      };
    }
    if (ch === "\\") {
      if (i + 1 >= input.length) {
        break;
      }
      i = isNewline(input[i + 1]) ? i + 2 : consumeEscape(input, i + 1);
      continue;
    }
    i++;
  }
  return {
    reason: `an unclosed ${quote} string would swallow the rest of the rule`
  };
}
function consumeUrl(input, pos) {
  let i = pos;
  while (i < input.length) {
    const ch = input[i];
    if (ch === ")") {
      return {
        end: i + 1
      };
    }
    if (isWhitespace(ch)) {
      while (i < input.length && isWhitespace(input[i])) {
        i++;
      }
      if (i >= input.length) {
        break;
      }
      if (input[i] === ")") {
        return {
          end: i + 1
        };
      }
      return {
        reason: "whitespace inside an unquoted url() makes a bad url"
      };
    }
    if (NON_PRINTABLE.test(ch)) {
      return {
        reason: "a non-printable character inside url() makes a bad url"
      };
    }
    if (ch === '"' || ch === "'" || ch === "(") {
      return {
        reason: `"${ch}" inside an unquoted url() makes a bad url; quote the URL instead`
      };
    }
    if (ch === "\\") {
      if (!isValidEscape(input, i)) {
        return {
          reason: "a stray backslash inside url() makes a bad url"
        };
      }
      i = consumeEscape(input, i + 1);
      continue;
    }
    i++;
  }
  return {
    reason: "an unclosed url( would swallow the rest of the rule"
  };
}
const CLOSER = {
  "(": ")",
  "[": "]",
  "{": "}"
};
function checkDeclarationValue(input) {
  const value = preprocess(input);
  const open = [];
  let i = 0;
  while (i < value.length) {
    const ch = value[i];
    if (ch === "/" && value[i + 1] === "*") {
      const close = value.indexOf("*/", i + 2);
      if (close === -1) {
        return "an unclosed /* comment would swallow the rest of the rule";
      }
      i = close + 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const result = consumeString(value, i);
      if ("reason" in result) {
        return result.reason;
      }
      i = result.end;
      continue;
    }
    if (startsIdent(value, i)) {
      const ident = consumeIdent(value, i);
      i = ident.end;
      if (value[i] === "(" && ident.name.toLowerCase() === "url") {
        let j = i + 1;
        while (j < value.length && isWhitespace(value[j])) {
          j++;
        }
        if (value[j] === '"' || value[j] === "'") {
          open.push(")");
          i = i + 1;
          continue;
        }
        const result = consumeUrl(value, j);
        if ("reason" in result) {
          return result.reason;
        }
        i = result.end;
      }
      continue;
    }
    if (ch === "\\") {
      if (i + 1 >= value.length) {
        return "a trailing backslash would escape the declaration terminator";
      }
      i = isNewline(value[i + 1]) ? i + 1 : consumeEscape(value, i + 1);
      continue;
    }
    if (ch === "(" || ch === "[" || ch === "{") {
      if (ch === "{" && open.length === 0) {
        return 'an unquoted "{" would open a nested block';
      }
      open.push(CLOSER[ch]);
      i++;
      continue;
    }
    if (ch === ")" || ch === "]" || ch === "}") {
      if (open.length === 0) {
        return ch === "}" ? 'an unquoted "}" would close the rule' : `an unbalanced "${ch}" has nothing to close`;
      }
      const expected = open.pop();
      if (expected !== ch) {
        return `"${ch}" does not close the open "${expected === ")" ? "(" : expected === "]" ? "[" : "{"}"`;
      }
      i++;
      continue;
    }
    if (ch === ";" && open.length === 0) {
      return 'an unquoted ";" would end the declaration';
    }
    i++;
  }
  if (open.length > 0) {
    const closer = open[open.length - 1];
    const opener = closer === ")" ? "(" : closer === "]" ? "[" : "{";
    return `an unclosed "${opener}" would swallow the rest of the rule`;
  }
  return null;
}
function skipWhitespaceAndComments(input, start) {
  let index = start;
  for (; ; ) {
    while (index < input.length && isWhitespace(input[index])) {
      index++;
    }
    if (input[index] !== "/" || input[index + 1] !== "*") {
      return index;
    }
    const close = input.indexOf("*/", index + 2);
    if (close === -1) {
      return input.length;
    }
    index = close + 2;
  }
}
function varReferenceAt(input, openParen) {
  const start = skipWhitespaceAndComments(input, openParen + 1);
  if (!startsIdent(input, start)) {
    return null;
  }
  const token = consumeIdent(input, start);
  if (!token.name.startsWith("--")) {
    return null;
  }
  const end = skipWhitespaceAndComments(input, token.end);
  return input[end] === "," || input[end] === ")" ? token.name : null;
}
function startsNumber(input, position) {
  const first = input[position];
  const second = input[position + 1];
  const third = input[position + 2];
  if (first === "+" || first === "-") {
    return /^[0-9]$/.test(second ?? "") || second === "." && /^[0-9]$/.test(third ?? "");
  }
  return /^[0-9]$/.test(first ?? "") || first === "." && /^[0-9]$/.test(second ?? "");
}
function consumeNumber(input, position) {
  let index = position;
  if (input[index] === "+" || input[index] === "-") {
    index++;
  }
  while (/^[0-9]$/.test(input[index] ?? "")) {
    index++;
  }
  if (input[index] === "." && /^[0-9]$/.test(input[index + 1] ?? "")) {
    index += 2;
    while (/^[0-9]$/.test(input[index] ?? "")) {
      index++;
    }
  }
  if ((input[index] === "e" || input[index] === "E") && (/^[0-9]$/.test(input[index + 1] ?? "") || (input[index + 1] === "+" || input[index + 1] === "-") && /^[0-9]$/.test(input[index + 2] ?? ""))) {
    index++;
    if (input[index] === "+" || input[index] === "-") {
      index++;
    }
    while (/^[0-9]$/.test(input[index] ?? "")) {
      index++;
    }
  }
  return index;
}
const DECLARATION_ANALYSIS_CACHE = /* @__PURE__ */ new Map();
const MAX_DECLARATION_ANALYSIS_CACHE = 4096;
function analyzeDeclarationValue(input) {
  const cached = DECLARATION_ANALYSIS_CACHE.get(input);
  if (cached !== void 0) {
    return cached;
  }
  const reason = checkDeclarationValue(input);
  if (reason !== null) {
    const analysis2 = {
      reason,
      references: [],
      important: false,
      singleVarReference: null
    };
    if (DECLARATION_ANALYSIS_CACHE.size >= MAX_DECLARATION_ANALYSIS_CACHE) {
      DECLARATION_ANALYSIS_CACHE.clear();
    }
    DECLARATION_ANALYSIS_CACHE.set(input, analysis2);
    return analysis2;
  }
  const value = preprocess(input);
  const references = [];
  const open = [];
  const topLevelTokens = [];
  const firstTopLevelTokens = [];
  let topLevelTokenCount = 0;
  const recordTopLevel = (token) => {
    if (open.length === 0) {
      topLevelTokenCount++;
      if (firstTopLevelTokens.length === 0) {
        firstTopLevelTokens.push(token);
      }
      topLevelTokens.push(token);
      if (topLevelTokens.length > 2) {
        topLevelTokens.shift();
      }
    }
  };
  let index = 0;
  while (index < value.length) {
    const character = value[index];
    if (isWhitespace(character)) {
      index++;
      continue;
    }
    if (character === "/" && value[index + 1] === "*") {
      index = value.indexOf("*/", index + 2) + 2;
      continue;
    }
    if (character === '"' || character === "'") {
      recordTopLevel({
        type: "other",
        value: character
      });
      const string = consumeString(value, index);
      index = "end" in string ? string.end : value.length;
      continue;
    }
    if (character === "#") {
      const nameStart = index + 1;
      if (isNameChar(value[nameStart]) || isValidEscape(value, nameStart)) {
        recordTopLevel({
          type: "other",
          value: "#"
        });
        index = consumeIdent(value, nameStart).end;
        continue;
      }
    }
    if (character === "@" && startsIdent(value, index + 1)) {
      recordTopLevel({
        type: "other",
        value: "@"
      });
      index = consumeIdent(value, index + 1).end;
      continue;
    }
    if (startsNumber(value, index)) {
      recordTopLevel({
        type: "other",
        value: character
      });
      index = consumeNumber(value, index);
      if (startsIdent(value, index)) {
        index = consumeIdent(value, index).end;
      } else if (value[index] === "%") {
        index++;
      }
      continue;
    }
    if (startsIdent(value, index)) {
      const ident = consumeIdent(value, index);
      index = ident.end;
      const isFunction = value[index] === "(";
      const reference = isFunction && ident.name.toLowerCase() === "var" ? varReferenceAt(value, index) : null;
      recordTopLevel(reference !== null ? {
        type: "var-function",
        value: ident.name,
        reference
      } : {
        type: isFunction ? "other" : "ident",
        value: ident.name
      });
      if (isFunction) {
        if (reference !== null) {
          references.push(reference);
        }
        if (ident.name.toLowerCase() === "url") {
          let body = index + 1;
          while (body < value.length && isWhitespace(value[body])) {
            body++;
          }
          if (value[body] !== '"' && value[body] !== "'") {
            const url = consumeUrl(value, body);
            index = "end" in url ? url.end : value.length;
            continue;
          }
        }
        open.push(")");
        index++;
      }
      continue;
    }
    if (character === "(" || character === "[" || character === "{") {
      recordTopLevel({
        type: "other",
        value: character
      });
      open.push(CLOSER[character]);
      index++;
      continue;
    }
    if (character === ")" || character === "]" || character === "}") {
      open.pop();
      index++;
      continue;
    }
    if (character === "!") {
      recordTopLevel({
        type: "delim",
        value: character
      });
    } else {
      recordTopLevel({
        type: "other",
        value: character
      });
    }
    index++;
  }
  const previousTopLevel = topLevelTokens.at(-2);
  const lastTopLevel = topLevelTokens.at(-1);
  const important = previousTopLevel?.type === "delim" && previousTopLevel.value === "!" && lastTopLevel?.type === "ident" && lastTopLevel.value.toLowerCase() === "important";
  const firstTopLevelToken = firstTopLevelTokens[0];
  const singleVarReference = topLevelTokenCount - (important ? 2 : 0) === 1 && firstTopLevelToken?.type === "var-function" ? firstTopLevelToken.reference ?? null : null;
  const analysis = {
    reason: null,
    references,
    important,
    singleVarReference
  };
  if (DECLARATION_ANALYSIS_CACHE.size >= MAX_DECLARATION_ANALYSIS_CACHE) {
    DECLARATION_ANALYSIS_CACHE.clear();
  }
  DECLARATION_ANALYSIS_CACHE.set(input, analysis);
  return analysis;
}
function canonicalizeDeclarationName(input) {
  const name = preprocess(input);
  if (name.length === 0 || !startsIdent(name, 0)) {
    return null;
  }
  const ident = consumeIdent(name, 0);
  return ident.end === name.length ? ident.name : null;
}
function checkDeclarationName(input) {
  const name = preprocess(input);
  if (name.length === 0 || !startsIdent(name, 0)) {
    return "a property name must be a CSS identifier";
  }
  const {
    end
  } = consumeIdent(name, 0);
  if (end !== name.length) {
    return `a property name must be one CSS identifier; "${name[end]}" cannot appear in one`;
  }
  return null;
}
const SCOPED_REFERENCE_DEFAULTS = [
  ["--color-text-info", "--color-text-blue"],
  ["--color-text-success", "--color-text-green"],
  ["--color-text-warning", "--color-text-yellow"],
  ["--color-text-error", "--color-text-red"],
  ["--color-on-info-muted", "--color-text-blue"],
  ["--color-on-success-muted", "--color-text-green"],
  ["--color-on-warning-muted", "--color-text-yellow"],
  ["--color-on-error-muted", "--color-text-red"],
  // Icon and border roles follow the text role, set or derived.
  ["--color-icon-info", "--color-text-info"],
  ["--color-icon-success", "--color-text-success"],
  ["--color-icon-warning", "--color-text-warning"],
  ["--color-icon-error", "--color-text-error"],
  ["--color-border-info", "--color-text-info"],
  ["--color-border-success", "--color-text-success"],
  ["--color-border-warning", "--color-text-warning"],
  ["--color-border-error", "--color-text-error"],
  ["--duration-exit", "--duration-fast"],
  ["--radius-chat", "--radius-container"]
];
const STATUS_ROLE_ORDER = new Map(SCOPED_REFERENCE_DEFAULTS.map(([role], index) => [role, index]));
function stringifyTokenValue(value) {
  if (typeof value === "string") {
    return value;
  }
  return String(value);
}
function assignTokenCascade(state, ...tokenSets) {
  for (const tokens of tokenSets) {
    for (const [rawToken, rawValue] of Object.entries(tokens ?? {})) {
      if (rawValue === void 0) {
        continue;
      }
      const token = canonicalizeDeclarationName(rawToken);
      const value = stringifyTokenValue(rawValue);
      const analysis = analyzeDeclarationValue(value);
      if (token === null || analysis.reason !== null) {
        continue;
      }
      if (state.important.has(token) && !analysis.important) {
        continue;
      }
      state.values[token] = value;
      if (analysis.important) {
        state.important.add(token);
      } else {
        state.important.delete(token);
      }
    }
  }
}
function createTokenCascade(...tokenSets) {
  const state = {
    values: {},
    important: /* @__PURE__ */ new Set()
  };
  assignTokenCascade(state, ...tokenSets);
  return state;
}
function tokenValuesWouldHaveCycleWithValue(tokens, relevantToken, candidateValue) {
  const stack = [...analyzeDeclarationValue(candidateValue).references];
  const visited = /* @__PURE__ */ new Set();
  while (stack.length > 0) {
    const token = stack.pop();
    if (token === void 0) {
      continue;
    }
    if (token === relevantToken) {
      return true;
    }
    if (visited.has(token) || !Object.prototype.hasOwnProperty.call(tokens, token)) {
      continue;
    }
    visited.add(token);
    for (const reference of analyzeDeclarationValue(stringifyTokenValue(tokens[token])).references) {
      if (reference === relevantToken || Object.prototype.hasOwnProperty.call(tokens, reference)) {
        stack.push(reference);
      }
    }
  }
  return false;
}
const WIDTH_CELL_RANK = {
  sm: 1,
  md: 2,
  lg: 3,
  xl: 4,
  "2xl": 5
};
function adaptationConditionMatchesCell(condition, widthRank, pointer, contrast, motion) {
  const from = condition.width?.from;
  if (from !== void 0 && widthRank < WIDTH_CELL_RANK[from]) {
    return false;
  }
  const below = condition.width?.below;
  if (below !== void 0 && widthRank >= WIDTH_CELL_RANK[below]) {
    return false;
  }
  return (condition.pointer === void 0 || condition.pointer === pointer) && (condition.contrast === void 0 || condition.contrast === contrast) && (condition.motion === void 0 || condition.motion === motion);
}
const REACHABLE_MATCH_SET_CACHE = /* @__PURE__ */ new WeakMap();
function reachableAdaptationMatchSets(rules) {
  const cached = REACHABLE_MATCH_SET_CACHE.get(rules);
  if (cached !== void 0) {
    return cached;
  }
  const matchSets = /* @__PURE__ */ new Map();
  for (let widthRank = 0; widthRank <= 5; widthRank++) {
    for (const pointer of ["coarse", "fine", "none"]) {
      for (const contrast of ["more", "less", "no-preference", "custom"]) {
        for (const motion of ["reduce", "no-preference"]) {
          const indexes = rules.flatMap((rule, index) => adaptationConditionMatchesCell(rule.when, widthRank, pointer, contrast, motion) ? [index] : []);
          matchSets.set(indexes.join(","), indexes);
        }
      }
    }
  }
  const reachable = [...matchSets.values()];
  REACHABLE_MATCH_SET_CACHE.set(rules, reachable);
  return reachable;
}
function effectiveAdaptationTokenValues(rootTokens, rootLocalTokens, rootAliases, rules, matchingRuleIndexes, conditionalAliases = []) {
  const effective = createTokenCascade(rootTokens, Object.fromEntries(rootAliases), rootLocalTokens);
  for (const index of matchingRuleIndexes) {
    const rule = rules[index];
    assignTokenCascade(effective, rule.tokens, Object.fromEntries(conditionalAliases[index] ?? []), rule.localTokens);
  }
  for (const index of matchingRuleIndexes) {
    assignTokenCascade(effective, Object.fromEntries(authoredStatusRoleEntries(rules[index].tokens)));
  }
  return effective.values;
}
function generatedScopedStatusRoleDefaults(tokens, localTokens = {}, rules = []) {
  const entries = deriveStatusRoleTokens(tokens, localTokens);
  const authoredRoot = createTokenCascade(tokens, Object.fromEntries(entries), localTokens).values;
  const states = reachableAdaptationMatchSets(rules).map((indexes) => ({
    indexes,
    values: effectiveAdaptationTokenValues(tokens, localTokens, entries, rules, indexes)
  }));
  for (const [role, source] of SCOPED_REFERENCE_DEFAULTS) {
    const alias = `var(${source})`;
    if (authoredRoot[role] !== void 0 || authoredRoot[source] === void 0 && !entries.some(([emitted]) => emitted === source)) {
      continue;
    }
    const isSafe = states.every(({
      values
    }) => values[role] !== void 0 || !tokenValuesWouldHaveCycleWithValue(values, role, alias));
    if (isSafe) {
      entries.push([role, alias]);
      for (const {
        values
      } of states) {
        if (values[role] === void 0) {
          values[role] = alias;
        }
      }
    }
  }
  return entries.sort(([a], [b]) => (STATUS_ROLE_ORDER.get(a) ?? 0) - (STATUS_ROLE_ORDER.get(b) ?? 0));
}
function authoredStatusRoleEntries(tokens) {
  const canonicalTokens = createTokenCascade(tokens).values;
  return SCOPED_REFERENCE_DEFAULTS.flatMap(([role]) => {
    const value = canonicalTokens[role];
    return value === void 0 ? [] : [[role, stringifyTokenValue(value)]];
  });
}
const typography = {
  /**
   * Large Title, in points per content size category (xSmall … AX5).
   * @source measured: UIKit lab (injected host app), iOS 26.2 simulator,
   *   iPhone 17 Pro, UIFont.preferredFont(forTextStyle:compatibleWith:) at
   *   each content size category, Oct 23 2026
   * @source measured: Mobile Safari, iOS 26.2 simulator, iPhone 17 Pro,
   *   computed font-size of `font: -apple-system-title0` at each category,
   *   Oct 24 2026
   * @source apple-docs https://developer.apple.com/design/human-interface-guidelines/typography
   */
  largeTitle: [31, 32, 33, 34, 36, 38, 40, 44, 48, 52, 56, 60],
  /**
   * Title 1, in points per content size category (xSmall … AX5).
   * @source measured: UIKit lab (injected host app), iOS 26.2 simulator,
   *   iPhone 17 Pro, UIFont.preferredFont(forTextStyle:compatibleWith:) at
   *   each content size category, Oct 23 2026
   * @source measured: Mobile Safari, iOS 26.2 simulator, iPhone 17 Pro,
   *   computed font-size of `font: -apple-system-title1` at each category,
   *   Oct 24 2026
   * @source apple-docs https://developer.apple.com/design/human-interface-guidelines/typography
   */
  title1: [25, 26, 27, 28, 30, 32, 34, 38, 43, 48, 53, 58],
  /**
   * Title 2, in points per content size category (xSmall … AX5).
   * @source measured: UIKit lab (injected host app), iOS 26.2 simulator,
   *   iPhone 17 Pro, UIFont.preferredFont(forTextStyle:compatibleWith:) at
   *   each content size category, Oct 23 2026
   * @source measured: Mobile Safari, iOS 26.2 simulator, iPhone 17 Pro,
   *   computed font-size of `font: -apple-system-title2` at each category,
   *   Oct 24 2026
   * @source apple-docs https://developer.apple.com/design/human-interface-guidelines/typography
   */
  title2: [19, 20, 21, 22, 24, 26, 28, 34, 39, 44, 50, 56],
  /**
   * Title 3, in points per content size category (xSmall … AX5).
   * @source measured: UIKit lab (injected host app), iOS 26.2 simulator,
   *   iPhone 17 Pro, UIFont.preferredFont(forTextStyle:compatibleWith:) at
   *   each content size category, Oct 23 2026
   * @source measured: Mobile Safari, iOS 26.2 simulator, iPhone 17 Pro,
   *   computed font-size of `font: -apple-system-title3` at each category,
   *   Oct 24 2026
   * @source apple-docs https://developer.apple.com/design/human-interface-guidelines/typography
   */
  title3: [17, 18, 19, 20, 22, 24, 26, 31, 37, 43, 49, 55],
  /**
   * Body, in points per content size category (xSmall … AX5). Every
   * category has its own Body size, so Body alone identifies the category.
   * @source measured: UIKit lab (injected host app), iOS 26.2 simulator,
   *   iPhone 17 Pro, UIFont.preferredFont(forTextStyle:compatibleWith:) at
   *   each content size category, Oct 23 2026
   * @source measured: Mobile Safari, iOS 26.2 simulator, iPhone 17 Pro,
   *   computed font-size of `font: -apple-system-body` at each category,
   *   Oct 24 2026
   * @source apple-docs https://developer.apple.com/design/human-interface-guidelines/typography
   */
  body: [14, 15, 16, 17, 19, 21, 23, 28, 33, 40, 47, 53],
  /**
   * Footnote, in points per content size category (xSmall … AX5).
   * @source measured: UIKit lab (injected host app), iOS 26.2 simulator,
   *   iPhone 17 Pro, UIFont.preferredFont(forTextStyle:compatibleWith:) at
   *   each content size category, Oct 23 2026
   * @source measured: Mobile Safari, iOS 26.2 simulator, iPhone 17 Pro,
   *   computed font-size of `font: -apple-system-footnote` at each category,
   *   Oct 24 2026
   * @source apple-docs https://developer.apple.com/design/human-interface-guidelines/typography
   */
  footnote: [12, 12, 12, 13, 15, 17, 19, 23, 27, 33, 38, 44],
  /**
   * Caption 1, in points per content size category (xSmall … AX5).
   * @source measured: UIKit lab (injected host app), iOS 26.2 simulator,
   *   iPhone 17 Pro, UIFont.preferredFont(forTextStyle:compatibleWith:) at
   *   each content size category, Oct 23 2026
   * @source measured: Mobile Safari, iOS 26.2 simulator, iPhone 17 Pro,
   *   computed font-size of `font: -apple-system-caption1` at each category,
   *   Oct 24 2026
   * @source apple-docs https://developer.apple.com/design/human-interface-guidelines/typography
   */
  caption1: [11, 11, 11, 12, 14, 16, 18, 22, 26, 32, 37, 43],
  /**
   * Caption 2, in points per content size category (xSmall … AX5).
   * @source measured: UIKit lab (injected host app), iOS 26.2 simulator,
   *   iPhone 17 Pro, UIFont.preferredFont(forTextStyle:compatibleWith:) at
   *   each content size category, Oct 23 2026
   * @source measured: Mobile Safari, iOS 26.2 simulator, iPhone 17 Pro,
   *   computed font-size of `font: -apple-system-caption2` at each category,
   *   Oct 24 2026
   * @source apple-docs https://developer.apple.com/design/human-interface-guidelines/typography
   */
  caption2: [11, 11, 11, 11, 13, 15, 17, 20, 24, 29, 34, 40]
};
const TEXT_SIZE_PROBE = "data-astryx-text-size-probe";
function markTextSizeProbe(element) {
  element.setAttribute(TEXT_SIZE_PROBE, "");
}
let observer = null;
const callbacks = /* @__PURE__ */ new Map();
function getObserver() {
  if (typeof ResizeObserver === "undefined") {
    return null;
  }
  if (!observer) {
    observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const targetCallbacks = callbacks.get(entry.target);
        if (targetCallbacks) {
          for (const cb of [...targetCallbacks.keys()]) {
            cb(entry);
          }
        }
      }
    });
  }
  return observer;
}
function observeResize(element, callback) {
  const existing = callbacks.get(element);
  if (existing) {
    existing.set(callback, (existing.get(callback) ?? 0) + 1);
  } else {
    callbacks.set(element, /* @__PURE__ */ new Map([[callback, 1]]));
  }
  getObserver()?.observe(element);
  const entry = {
    target: element
  };
  callback(entry);
  let isSubscribed = true;
  return () => {
    if (!isSubscribed) {
      return;
    }
    isSubscribed = false;
    unobserveResize(element, callback);
  };
}
function unobserveResize(element, callback) {
  const targetCallbacks = callbacks.get(element);
  if (callback != null) {
    const registrationCount = targetCallbacks?.get(callback);
    if (targetCallbacks == null || registrationCount == null) {
      return;
    }
    if (registrationCount > 1) {
      targetCallbacks.set(callback, registrationCount - 1);
      return;
    }
    targetCallbacks.delete(callback);
    if (targetCallbacks.size > 0) {
      return;
    }
  }
  callbacks.delete(element);
  if (observer) {
    observer.unobserve(element);
    if (callbacks.size === 0) {
      observer.disconnect();
      observer = null;
    }
  }
}
const LARGE = 3;
function columnForBodySize(px) {
  return typography.body.findIndex((size) => Math.abs(size - px) < 0.5);
}
const FONT_SIZE_STEP_STYLES = {
  "--font-size-4xs": "caption2",
  "--font-size-3xs": "caption2",
  "--font-size-2xs": "caption2",
  "--font-size-xs": "caption1",
  "--font-size-sm": "footnote",
  "--font-size-base": "body",
  "--font-size-lg": "title3",
  "--font-size-xl": "title2",
  "--font-size-2xl": "title1",
  "--font-size-3xl": "title1",
  "--font-size-4xl": "largeTitle",
  "--font-size-5xl": "largeTitle"
};
function dynamicTypeScaleProperty(style) {
  return `--_dynamic-type-${style.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`;
}
const SCALED_STYLES = Object.keys(typography).filter((style) => Object.values(FONT_SIZE_STEP_STYLES).includes(style));
function formatScale(scale) {
  return String(Number(scale.toFixed(4)));
}
function scaleRuleForColumn(column) {
  if (column < 0 || column === LARGE) {
    return "";
  }
  return scaleRule((style) => formatScale(typography[style][column] / typography[style][LARGE]));
}
const PREFERRED_TEXT_SCALE = "env(preferred-text-scale, 1)";
function preferredTextScaleRule() {
  return scaleRule(() => PREFERRED_TEXT_SCALE);
}
function scaleRule(scaleOf) {
  const declarations = (entries) => entries.map(([name, value]) => `  ${name}: ${value};`).join("\n");
  return `@layer astryx-base {
:root {
${declarations(scaledFontSizeEntries(textSizeDefaults))}
}
}
:root {
${declarations(SCALED_STYLES.map((style) => [dynamicTypeScaleProperty(style), scaleOf(style)]))}
}`;
}
function scaledStepProperty(step) {
  return `--_scaled-${step.slice(2)}`;
}
function scaledFontSizeEntries(tokens) {
  const steps = Object.keys(FONT_SIZE_STEP_STYLES);
  const fixedValue = (name) => {
    const [value, important] = splitImportant(name && tokens[name] || "");
    return isFixedSize(value) ? {
      value,
      important
    } : null;
  };
  return steps.flatMap((name, index) => {
    const own = fixedValue(name);
    if (own === null) {
      return [];
    }
    const {
      value,
      important
    } = own;
    const scaled = `calc(${value} * var(${dynamicTypeScaleProperty(FONT_SIZE_STEP_STYLES[name])}, 1))`;
    const next = steps[index + 1];
    const nextOwn = fixedValue(next);
    let expression = scaled;
    if (next !== void 0 && (tokens[next] === void 0 || nextOwn)) {
      const ownPx = lengthInPx(value);
      const nextPx = nextOwn && lengthInPx(nextOwn.value);
      expression = ownPx !== null && nextPx != null && ownPx <= nextPx ? `min(${scaled}, var(${scaledStepProperty(next)}))` : `min(${scaled}, max(var(${scaledStepProperty(next)}, ${value}), ${value}))`;
    }
    return [[scaledStepProperty(name), expression], [name, `var(${scaledStepProperty(name)})${important}`]];
  });
}
const TEXT_SIZE_STEPS = Object.entries(typeScaleDefaults).flatMap(([name, value]) => {
  const step = /^var\((--font-size-[a-z0-9]+)\)$/.exec(value)?.[1];
  return name.endsWith("-size") && step !== void 0 && step in FONT_SIZE_STEP_STYLES ? [[name, step]] : [];
});
function isFixedSize(value) {
  return /\d[a-z]/i.test(value) && !/var\(|%|\d(?:em|ex|ch|ic|cap|lh)\b/i.test(value);
}
function readerTextSizeEntries(entries) {
  const scaled = new Map(scaledFontSizeEntries(Object.fromEntries(entries)));
  const fixedSteps = new Map(TEXT_SIZE_STEPS);
  return entries.flatMap(([name, raw]) => {
    const step = scaled.get(name);
    if (step !== void 0) {
      const property = scaledStepProperty(name);
      return [[property, scaled.get(property) ?? ""], [name, step]];
    }
    const [value, important] = splitImportant(raw);
    const reads = fixedSteps.get(name);
    return [[name, reads !== void 0 && isFixedSize(value) ? `calc(${value} * var(${dynamicTypeScaleProperty(FONT_SIZE_STEP_STYLES[reads])}, 1))${important}` : raw]];
  });
}
function splitImportant(value) {
  const match = /\s*!\s*important\s*$/i.exec(value);
  return match ? [value.slice(0, match.index), " !important"] : [value, ""];
}
function lengthInPx(value) {
  const match = /^(-?\d*\.?\d+)(px|rem)$/.exec(value?.trim() ?? "");
  if (match == null) {
    return null;
  }
  return Number(match[1]) * (match[2] === "rem" ? 16 : 1);
}
function syncReaderTextSize(doc) {
  let shared = sharedSyncs.get(doc);
  if (shared == null) {
    const stop = startReaderTextSizeSync(doc);
    if (stop == null) {
      return void 0;
    }
    shared = {
      holders: 0,
      stop
    };
    sharedSyncs.set(doc, shared);
  }
  shared.holders += 1;
  const held = shared;
  let isReleased = false;
  return () => {
    if (isReleased) {
      return;
    }
    isReleased = true;
    held.holders -= 1;
    if (held.holders === 0) {
      sharedSyncs.delete(doc);
      held.stop();
    }
  };
}
const sharedSyncs = /* @__PURE__ */ new WeakMap();
function startReaderTextSizeSync(doc) {
  const view = doc.defaultView;
  if (view == null || typeof view.CSSStyleSheet !== "function" || !Array.isArray(doc.adoptedStyleSheets)) {
    return void 0;
  }
  if (!view.CSS?.supports?.("font", "-apple-system-body")) {
    return startPreferredTextScale(doc, view);
  }
  const probe = doc.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  markTextSizeProbe(probe);
  probe.style.cssText = "position:fixed;inset:0 auto auto 0;inline-size:1em;block-size:1em;visibility:hidden;pointer-events:none;font:-apple-system-body";
  (doc.body ?? doc.documentElement).append(probe);
  const sheet = new view.CSSStyleSheet();
  doc.adoptedStyleSheets = [...doc.adoptedStyleSheets, sheet];
  const read = () => sheet.replaceSync(scaleRuleForColumn(columnForBodySize(Number.parseFloat(view.getComputedStyle(probe).fontSize))));
  const stopObserving = observeResize(probe, read);
  return () => {
    stopObserving();
    probe.remove();
    doc.adoptedStyleSheets = doc.adoptedStyleSheets.filter((adopted) => adopted !== sheet);
  };
}
function startPreferredTextScale(doc, view) {
  if (doc.querySelector('meta[name="text-scale"][content="scale" i]') != null) {
    return void 0;
  }
  const sheet = new view.CSSStyleSheet();
  sheet.replaceSync(preferredTextScaleRule());
  doc.adoptedStyleSheets = [...doc.adoptedStyleSheets, sheet];
  return () => {
    doc.adoptedStyleSheets = doc.adoptedStyleSheets.filter((adopted) => adopted !== sheet);
  };
}
const PRESS_ON = '[data-astryx-press="on"]';
const PRESSABLE = "[data-astryx-pressable]";
const PRESS_BELIEVED_SELECTOR = `:is(${PRESS_ON}, ${PRESS_ON} :where(:not(${PRESSABLE}, ${PRESS_ON} ${PRESSABLE} *)), :where(:not(${PRESSABLE})):has(${PRESS_ON}))`;
const ROOT_SCHEME = "data-astryx-scheme";
function setRootScheme(root, scheme) {
  if (scheme === null) {
    root.removeAttribute(ROOT_SCHEME);
  } else {
    root.setAttribute(ROOT_SCHEME, scheme);
  }
}
function rootSchemeIs(scheme) {
  return `html[${ROOT_SCHEME}="${scheme}"]`;
}
const ROOT_SCHEME_UNNAMED = `html:not([${ROOT_SCHEME}])`;
const MEDIA_DARK_PAGE = "data-astryx-media-dark-page";
function mediaDarkPageIs(side) {
  return `[${MEDIA_DARK_PAGE}="${side}"]`;
}
function pickInvertedSide(background, ambient, onDark, onLight) {
  if (onDark === null || onLight === null) {
    return null;
  }
  const dark = contrastRatio$1(onDark, background);
  const light = contrastRatio$1(onLight, background);
  return dark >= light ? "dark" : "light";
}
const INVERTED_SURFACE_TOKENS = ["--color-background-inverted", "--color-background-error-inverted"];
function invertedSideIn(resolved, token) {
  const fill = parseColor(resolved[token] ?? "");
  if (fill === null || fill.a < 1) {
    return null;
  }
  const side = pickInvertedSide(fill, null, parseColor(resolved["--color-on-dark"] ?? ""), parseColor(resolved["--color-on-light"] ?? ""));
  return side === "dark" || side === "light" ? side : null;
}
function darkPageSides(resolved) {
  const sides = /* @__PURE__ */ new Set();
  for (const token of INVERTED_SURFACE_TOKENS) {
    const onLight = invertedSideIn(resolved.light, token);
    const onDark = invertedSideIn(resolved.dark, token);
    if (onLight !== null && onDark !== null && onLight !== onDark) {
      sides.add(onDark);
    }
  }
  return sides;
}
function themeScopeStart(name) {
  return `[data-${dataAttrNamespace}-theme="${name}"]`;
}
const THEME_SCOPE_TO = `[data-${dataAttrNamespace}-theme]`;
function mediaSelector(surface) {
  const [side, page] = surface.split("@");
  const own = `[data-${dataAttrNamespace}-media="${side}"]`;
  if (page === void 0) {
    return own;
  }
  if (page.startsWith("unflipped")) {
    const other = side === "dark" ? "light" : "dark";
    const flipped = [...darkPageConditions(false), ...page === "unflipped-preference" ? darkPageConditions(true) : []].map((condition) => `${condition} ${mediaDarkPageIs(other)}`);
    return `${own}:where(:not(${flipped.join(", ")}))`;
  }
  return darkPageConditions(page === "dark-page-preference").map((condition) => `:where(${condition}) ${mediaDarkPageIs(side)}`).join(", ");
}
function darkPageConditions(preference) {
  const system = `:scope:not([${THEME_MODE_ATTR}="light"], [${THEME_MODE_ATTR}="dark"])`;
  const forcedAround = `:is([${THEME_MODE_ATTR}="light"], [${THEME_MODE_ATTR}="dark"])`;
  const unforced = `${system}:not(${forcedAround} *)`;
  return preference ? [`${unforced}:where(${ROOT_SCHEME_UNNAMED} *)`, `${forcedAround} ${system}`] : [`:scope[${THEME_MODE_ATTR}="dark"]`, `${unforced}:where(${rootSchemeIs("dark")} *)`];
}
function sideOf(surface) {
  return surface.split("@")[0];
}
function componentClassSelector(component, suffix) {
  return `.${classPrefix}-${component}${suffix}`;
}
function componentSelector(component, suffix, surface) {
  const selector = componentClassSelector(component, suffix);
  return surface ? `:is(${mediaSelector(surface)}) :is(${selector})` : selector;
}
const HOVER_DISABLED_GUARD = ':where(:not(:disabled,[aria-disabled="true"]))';
function appendPseudoToSelectorList(selector, pseudo) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < selector.length; i++) {
    const char = selector[i];
    if (char === "(") {
      depth++;
    } else if (char === ")") {
      depth = Math.max(0, depth - 1);
    } else if (char === "," && depth === 0) {
      parts.push(selector.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(selector.slice(start).trim());
  const guarded = guardHoverPseudo(pseudo);
  return parts.map((part) => `${part}${guarded}`).join(", ");
}
const COARSE_POINTER_QUERY = "(pointer: coarse)";
const ACTIVE_PSEUDO = /:active(?![-\w])/g;
function pseudoRules(baseSelector, pseudo, declarations) {
  if (!new RegExp(ACTIVE_PSEUDO.source).test(pseudo)) {
    return [`  ${appendPseudoToSelectorList(baseSelector, pseudo)} {
${declarations}
  }`];
  }
  const pressed = pseudo.replace(ACTIVE_PSEUDO, PRESS_BELIEVED_SELECTOR);
  return [`  @media not all and ${COARSE_POINTER_QUERY} {
  ${appendPseudoToSelectorList(baseSelector, pseudo)} {
${declarations}
  }
  }`, `  @media ${COARSE_POINTER_QUERY} {
  ${appendPseudoToSelectorList(baseSelector, pressed)} {
${declarations}
  }
  }`];
}
function guardHoverPseudo(pseudo) {
  if (!/^:hover(?![-\w])/.test(pseudo) || pseudo.includes("[aria-disabled")) {
    return pseudo;
  }
  const pseudoElement = pseudo.indexOf("::");
  return pseudoElement === -1 ? pseudo + HOVER_DISABLED_GUARD : pseudo.slice(0, pseudoElement) + HOVER_DISABLED_GUARD + pseudo.slice(pseudoElement);
}
function toKebabCase(str) {
  return str.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}
const PADDING_PROPS = /* @__PURE__ */ new Set(["padding", "paddingBlock", "paddingInline", "paddingBlockStart", "paddingBlockEnd", "paddingInlineStart", "paddingInlineEnd"]);
const PHYSICAL_BLOCK_PADDING_PROPS = {
  paddingTop: "paddingBlockStart",
  paddingBottom: "paddingBlockEnd"
};
const CONTAINER_PADDING_PROPS = /* @__PURE__ */ new Set([...PADDING_PROPS, ...Object.keys(PHYSICAL_BLOCK_PADDING_PROPS)]);
const RADIUS_CORNER_PROPS = {
  borderTopLeftRadius: "top-left",
  borderTopRightRadius: "top-right",
  borderBottomRightRadius: "bottom-right",
  borderBottomLeftRadius: "bottom-left",
  borderStartStartRadius: "start-start",
  borderStartEndRadius: "start-end",
  borderEndStartRadius: "end-start",
  borderEndEndRadius: "end-end"
};
function radiusCorners(value) {
  let depth = 0;
  let slash = -1;
  for (let i = 0; i < value.length; i++) {
    const char = value[i];
    if (char === "(") {
      depth++;
    } else if (char === ")") {
      depth--;
    } else if (char === "/" && depth === 0) {
      if (slash !== -1) {
        return null;
      }
      slash = i;
    }
  }
  const sides = (slash === -1 ? [value] : [value.slice(0, slash), value.slice(slash + 1)]).map((side) => {
    const parts = splitTopLevelWhitespace(side.trim());
    if (parts.length < 1 || parts.length > 4) {
      return null;
    }
    const [a, b = a, c = a, d = b] = parts;
    return [a, b, c, d];
  });
  if (sides.some((side) => side == null)) {
    return null;
  }
  const [h, v] = sides;
  return h.map((x, i) => v && v[i] !== x ? `${x} ${v[i]}` : x);
}
function parsePadding(props2) {
  const result = {};
  for (const [rawProp, value] of props2) {
    const prop = PHYSICAL_BLOCK_PADDING_PROPS[rawProp] ?? rawProp;
    switch (prop) {
      case "padding": {
        const parts = splitTopLevelWhitespace(value);
        if (parts.length === 0) {
          break;
        }
        if (parts.length === 1) {
          result.blockStart = parts[0];
          result.blockEnd = parts[0];
          result.inline = parts[0];
        } else if (parts.length === 2) {
          result.blockStart = parts[0];
          result.blockEnd = parts[0];
          result.inline = parts[1];
        } else if (parts.length >= 3) {
          result.blockStart = parts[0];
          result.inline = parts[1];
          result.blockEnd = parts[2];
        }
        break;
      }
      case "paddingBlock": {
        const parts = splitTopLevelWhitespace(value);
        if (parts.length === 0) {
          break;
        }
        result.blockStart = parts[0];
        result.blockEnd = parts[1] ?? parts[0];
        break;
      }
      case "paddingInline": {
        const parts = splitTopLevelWhitespace(value);
        if (parts.length === 0) {
          break;
        }
        if (parts.length === 1) {
          result.inline = parts[0];
        } else {
          result.inlineStart = parts[0];
          result.inlineEnd = parts[1];
        }
        break;
      }
      case "paddingBlockStart":
        result.blockStart = value;
        break;
      case "paddingBlockEnd":
        result.blockEnd = value;
        break;
      case "paddingInlineStart":
        result.inlineStart = value;
        break;
      case "paddingInlineEnd":
        result.inlineEnd = value;
        break;
    }
  }
  return result;
}
function expandContainerPadding(component, parsed, resetInheritedSpecificity = false) {
  const prefix = cssVar(`${component}-padding`);
  const tokens = [];
  const effectiveInlineStart = parsed.inlineStart ?? parsed.inline;
  const effectiveInlineEnd = parsed.inlineEnd ?? parsed.inline;
  const inlineSymmetric = effectiveInlineStart != null && effectiveInlineEnd != null && effectiveInlineStart === effectiveInlineEnd;
  const allSame = inlineSymmetric && parsed.blockStart != null && parsed.blockEnd != null && effectiveInlineStart === parsed.blockStart && parsed.blockStart === parsed.blockEnd;
  if (allSame) {
    tokens.push([prefix, effectiveInlineStart ?? ""]);
  } else {
    if (parsed.inlineStart != null || parsed.inlineEnd != null) {
      if (effectiveInlineStart != null) {
        tokens.push([`${prefix}-inline-start`, effectiveInlineStart]);
      }
      if (effectiveInlineEnd != null) {
        tokens.push([`${prefix}-inline-end`, effectiveInlineEnd]);
      }
    } else if (parsed.inline != null) {
      tokens.push([`${prefix}-inline`, parsed.inline]);
    }
    if (parsed.blockStart != null) {
      tokens.push([`${prefix}-block-start`, parsed.blockStart]);
    }
    if (parsed.blockEnd != null) {
      tokens.push([`${prefix}-block-end`, parsed.blockEnd]);
    }
  }
  if (resetInheritedSpecificity) {
    const emitted = new Set(tokens.map(([name]) => name));
    const moreSpecific = emitted.has(prefix) ? [`${prefix}-inline`, `${prefix}-inline-start`, `${prefix}-inline-end`, `${prefix}-block-start`, `${prefix}-block-end`] : emitted.has(`${prefix}-inline`) ? [`${prefix}-inline-start`, `${prefix}-inline-end`] : [];
    for (const name of moreSpecific) {
      if (!emitted.has(name)) {
        tokens.push([name, "initial"]);
      }
    }
  }
  return tokens;
}
const warnToConsole = (message) => {
  console.warn(`[astryx theme] ${message}`);
};
function diagnosticSink(warnings) {
  return warnToConsole;
}
function previewValue(value) {
  const oneLine = JSON.stringify(value);
  return oneLine.length > 80 ? `${oneLine.slice(0, 77)}..."` : oneLine;
}
function reportDrop(sink, property, value, location, reason) {
  sink(`dropped "${property}" in ${location}: ${reason} (value: ${previewValue(value)})`);
}
function acceptDeclaration(property, value, location, sink) {
  const reason = checkDeclarationName(property) ?? checkDeclarationValue(value);
  if (reason === null) {
    return true;
  }
  reportDrop(sink, property, value, location, reason);
  return false;
}
function joinDeclarations(entries, location, sink, mapProp = (p) => p) {
  const lines = [];
  for (const [rawProp, rawValue] of entries) {
    if (rawValue === void 0) {
      continue;
    }
    const value = stringifyTokenValue(rawValue);
    const prop = mapProp(rawProp);
    if (acceptDeclaration(prop, value, location, sink)) {
      lines.push(`    ${prop}: ${value};`);
    }
  }
  return lines.join("\n");
}
const SCOPED_REFERENCE_SOURCES = new Map(SCOPED_REFERENCE_DEFAULTS);
const STATUS_MEASURED = /^--color-(?:info|success|warning|error|on-|background-surface|background-card)/;
function retainedAdaptationRules(theme) {
  if (!("__adaptations" in theme) && !("__adaptationRules" in theme)) {
    return [];
  }
  return resolvedAdaptationRules(theme);
}
function tokenValueIsAliasOf(value, source) {
  return analyzeDeclarationValue(stringifyTokenValue(value)).singleVarReference === source;
}
function mediaRoleRestorationValue(role, value) {
  const source = SCOPED_REFERENCE_SOURCES.get(role);
  return source !== void 0 && tokenValueIsAliasOf(value, source) ? value : "inherit";
}
function generatedAdaptationStatusRoleDefaults(rootTokens, rootLocalTokens, rules, rootAliases) {
  const aliases = rules.map(() => []);
  const rootValues = createTokenCascade(rootTokens, Object.fromEntries(rootAliases), rootLocalTokens).values;
  const states = reachableAdaptationMatchSets(rules).map((indexes) => ({
    indexes,
    values: effectiveAdaptationTokenValues(rootTokens, rootLocalTokens, rootAliases, rules, indexes, aliases)
  }));
  for (const [index, rule] of rules.entries()) {
    const authoredRule = createTokenCascade(rule.tokens, rule.localTokens).values;
    if (Object.keys(authoredRule).some((token) => STATUS_MEASURED.test(token))) {
      const ruleDerived = new Map(deriveStatusRoleTokens({
        ...rootTokens,
        ...rule.tokens
      }, {
        ...rootLocalTokens,
        ...rule.localTokens
      }));
      for (const [role, value] of ruleDerived) {
        if (authoredRule[role] === void 0 && rootValues[role] !== value) {
          aliases[index].push([role, value]);
        }
      }
    }
    const ruleRoles = new Map(aliases[index]);
    const ruleSources = {
      ...authoredRule,
      ...Object.fromEntries(ruleRoles)
    };
    for (const [role, source] of SCOPED_REFERENCE_DEFAULTS) {
      const alias = `var(${source})`;
      const rootRole = rootValues[role];
      if (ruleRoles.has(role) || authoredRule[role] !== void 0 || ruleSources[source] === void 0 && !aliases[index].some(([emitted]) => emitted === source) || rootRole !== void 0) {
        continue;
      }
      const matchingStates = states.filter(({
        indexes
      }) => indexes.includes(index));
      const isSafe = matchingStates.every(({
        values
      }) => values[role] !== void 0 || !tokenValuesWouldHaveCycleWithValue(values, role, alias));
      if (isSafe) {
        aliases[index].push([role, alias]);
        for (const {
          values
        } of matchingStates) {
          if (values[role] === void 0) {
            values[role] = alias;
          }
        }
      }
    }
  }
  return aliases;
}
function generatedMediaStatusRoleDefaults(tokens, rootTokens, rootLocalTokens, rules, rootAliases) {
  const aliases = [];
  const rootValues = createTokenCascade(rootTokens, Object.fromEntries(rootAliases), rootLocalTokens).values;
  const rootDerived = new Set(deriveStatusRoleTokens(rootTokens, rootLocalTokens).map(([role]) => role));
  const authoredMedia = createTokenCascade(tokens).values;
  const authoredRolesByRule = rules.map((rule) => new Map(authoredStatusRoleEntries(rule.tokens)));
  const states = reachableAdaptationMatchSets(rules).map((indexes) => ({
    indexes,
    values: {
      ...authoredMedia
    }
  }));
  const candidateValueFor = (role, alias, matchingRuleIndexes) => {
    const candidate = createTokenCascade({
      [role]: alias
    });
    for (const index of matchingRuleIndexes) {
      const authoredValue = authoredRolesByRule[index].get(role);
      if (authoredValue !== void 0) {
        assignTokenCascade(candidate, {
          [role]: mediaRoleRestorationValue(role, authoredValue)
        });
      }
    }
    return stringifyTokenValue(candidate.values[role]);
  };
  for (const [role, source] of SCOPED_REFERENCE_DEFAULTS) {
    const alias = `var(${source})`;
    const rootRole = rootValues[role];
    if (authoredMedia[role] !== void 0 || authoredMedia[source] === void 0 && !aliases.some(([emitted]) => emitted === source) || rootRole !== void 0 && !tokenValueIsAliasOf(rootRole, source) && !rootDerived.has(role)) {
      continue;
    }
    const candidateValues = states.map(({
      indexes,
      values
    }) => ({
      values,
      candidate: candidateValueFor(role, alias, indexes)
    }));
    const isSafe = candidateValues.every(({
      values,
      candidate
    }) => values[role] === candidate || !tokenValuesWouldHaveCycleWithValue(values, role, candidate));
    if (isSafe) {
      aliases.push([role, alias]);
      for (const {
        values,
        candidate
      } of candidateValues) {
        values[role] = candidate;
      }
    }
  }
  const mediaFills = new Set(STATUS_NAMES.filter((status) => authoredMedia[`--color-${status}`] !== void 0 && authoredMedia[`--color-on-${status}`] === void 0).map((status) => `--color-on-${status}`));
  if (mediaFills.size > 0) {
    for (const [role, value] of deriveStatusRoleTokens({
      ...rootTokens,
      ...tokens
    }, rootLocalTokens)) {
      if (mediaFills.has(role) && rootValues[role] !== value) {
        aliases.push([role, value]);
      }
    }
  }
  return aliases;
}
function tokenBlock(source, location, sink, tokenEntries = Object.entries(source.tokens)) {
  const declarations = [
    // Font sizes follow the reader's text size where the root Theme sets the
    // scales. Elsewhere each scale is 1.
    joinDeclarations(readerTextSizeEntries(tokenEntries), `${location}tokens`, sink),
    joinDeclarations(Object.entries(source.localTokens ?? {}), `${location}localTokens`, sink)
  ].filter((block) => block.length > 0).join("\n");
  const hasEntries = tokenEntries.length > 0 || Object.keys(source.localTokens ?? {}).length > 0;
  return hasEntries ? `  :scope {
${declarations}
  }` : null;
}
function componentLocation(prefix, component, key) {
  return `${prefix}components.${component}[${JSON.stringify(key)}]`;
}
const STATUS_ROLE_GENERATION_CACHE = /* @__PURE__ */ new WeakMap();
let activeStatusRoleGeneration;
function tokenSetSignature(tokens) {
  return Object.entries(tokens ?? {}).map(([name, value]) => [name, typeof value, stringifyTokenValue(value)]);
}
function statusRoleGenerationSignature(theme, rules) {
  return JSON.stringify([tokenSetSignature(theme.tokens), tokenSetSignature(theme.localTokens), rules.map((rule) => [rule.query, rule.when, tokenSetSignature(rule.tokens), tokenSetSignature(rule.localTokens), rule.components])]);
}
function createStatusRoleGenerationContext(theme) {
  const rules = resolvedAdaptationRules(theme);
  const signature = statusRoleGenerationSignature(theme, rules);
  const cached = STATUS_ROLE_GENERATION_CACHE.get(theme);
  if (cached?.signature === signature) {
    return cached.context;
  }
  const context = {
    theme,
    rules,
    rootAliases: generatedScopedStatusRoleDefaults(theme.tokens, theme.localTokens, rules)
  };
  STATUS_ROLE_GENERATION_CACHE.set(theme, {
    signature,
    context
  });
  return context;
}
function statusRoleGenerationContext(theme) {
  return activeStatusRoleGeneration?.theme === theme ? activeStatusRoleGeneration : createStatusRoleGenerationContext(theme);
}
function adaptationStatusRoleDefaults(context) {
  context.adaptationAliases ??= generatedAdaptationStatusRoleDefaults(context.theme.tokens, context.theme.localTokens, context.rules, context.rootAliases);
  return context.adaptationAliases;
}
function generateThemeRules(theme, warnings) {
  const parts = [];
  const sink = diagnosticSink();
  const val = (key) => `var(${key})`;
  const context = activeStatusRoleGeneration?.theme === theme ? activeStatusRoleGeneration : void 0;
  const rules = context?.rules ?? retainedAdaptationRules(theme);
  const rootAliases = context?.rootAliases ?? generatedScopedStatusRoleDefaults(theme.tokens, theme.localTokens, rules);
  const tokenRules = tokenBlock(theme, "", sink, [...Object.entries(theme.tokens), ...rootAliases]);
  if (tokenRules !== null) {
    parts.push(tokenRules);
  }
  if (theme.tokens["--font-family-body"]) {
    parts.push(`  :scope {
    font-family: var(--font-family-body);
  }`);
  }
  const components = withoutUnsetComponents(theme.components);
  if (components) {
    generateComponentRules(components, parts, {
      sink,
      darkPageSides: darkPageSides(resolveModes({
        ...theme.localTokens,
        ...theme.tokens
      }))
    });
  }
  generateProseRules(val, parts);
  generateColorOverrides(components || {}, parts);
  generateSizeOverrides(components || {}, parts);
  generateHeadingWeightOverrides(components || {}, parts);
  return parts;
}
const HEADING_WEIGHT_TOKEN_MAP = {
  normal: "var(--font-weight-normal)",
  medium: "var(--font-weight-medium)",
  semibold: "var(--font-weight-semibold)",
  bold: "var(--font-weight-bold)"
};
function generateHeadingWeightOverrides(components, parts, {
  surface,
  inheritedComponents,
  forceAll = false,
  authoredOnly = false
} = {}) {
  const headingRules = components.heading;
  const headingRuleMap = headingRules && typeof headingRules === "object" && !Array.isArray(headingRules) ? headingRules : void 0;
  if (!headingRuleMap && !forceAll) {
    return;
  }
  const inheritedHeadingRules = inheritedComponents?.heading;
  const inheritedHeadingRuleMap = inheritedHeadingRules && typeof inheritedHeadingRules === "object" ? inheritedHeadingRules : void 0;
  for (const [weightName, weightValue] of Object.entries(HEADING_WEIGHT_TOKEN_MAP)) {
    const styleKey = `weight:${weightName}`;
    const authoredWeight = headingRuleMap ? getAuthoredHeadingWeight(headingRuleMap, styleKey) : void 0;
    if (authoredOnly && authoredWeight === void 0) {
      continue;
    }
    const inheritedWeight = inheritedHeadingRuleMap ? getAuthoredHeadingWeight(inheritedHeadingRuleMap, styleKey) : void 0;
    const effectiveWeight = authoredWeight ?? inheritedWeight ?? weightValue;
    const suffix = parseStyleKey(styleKey);
    const selector = componentSelector("heading", suffix, surface);
    parts.push(`  ${selector} { font-weight: ${effectiveWeight}; }`);
  }
}
function getAuthoredHeadingWeight(headingRuleMap, styleKey) {
  const rule = headingRuleMap[styleKey];
  if (rule == null || typeof rule !== "object" || Array.isArray(rule)) {
    return void 0;
  }
  const fontWeight = rule.fontWeight;
  return typeof fontWeight === "string" && checkDeclarationValue(fontWeight) === null ? fontWeight : void 0;
}
function generateComponentRules(components, parts, {
  resetInheritedPaddingSpecificity = false,
  surface,
  sink = warnToConsole,
  location: locationPrefix = "",
  darkPageSides: darkPageSides2 = /* @__PURE__ */ new Set()
} = {}) {
  for (const [component, rules] of Object.entries(components)) {
    for (const [key, styles] of Object.entries(rules)) {
      const emit = (block, selector, location, wrap, withModes) => {
        const props2 = [];
        const nested = [];
        for (const [prop, value] of Object.entries(block)) {
          const isObject = value !== null && typeof value === "object";
          if (isObject && (prop.startsWith(":") || withModes && (prop === "@light" || prop === "@dark"))) {
            nested.push([prop, value]);
            continue;
          }
          const text = typeof value === "object" && value !== null ? JSON.stringify(value) : `${value}`;
          if (acceptDeclaration(toKebabCase(prop), text, location, sink)) {
            props2.push([prop, text]);
          }
        }
        const finalProps = expandComponentDeclarations(component, props2, resetInheritedPaddingSpecificity);
        if (finalProps.length > 0) {
          const declarations = joinDeclarations(finalProps, location, sink, toKebabCase);
          parts.push(wrap(`  ${selector} {
${declarations}
  }`));
        }
        for (const [pseudo, pseudoStyles] of nested) {
          const pseudoClass = pseudo.startsWith(":") && !pseudo.includes("::") && !/:(before|after|first-line|first-letter)(?![-\w])/i.test(pseudo);
          const pseudoLocation = `${location}[${JSON.stringify(pseudo)}]`;
          const accepted = [];
          if (pseudoClass) {
            for (const [prop, value] of Object.entries(pseudoStyles)) {
              if (value === void 0) {
                continue;
              }
              const text = stringifyTokenValue(value);
              if (acceptDeclaration(toKebabCase(prop), text, pseudoLocation, sink)) {
                accepted.push([prop, text]);
              }
            }
          }
          const pseudoEntries = pseudoClass ? expandComponentDeclarations(component, accepted, resetInheritedPaddingSpecificity) : Object.entries(pseudoStyles);
          if (pseudo.startsWith(":") && pseudoEntries.length > 0) {
            const declarations = joinDeclarations(pseudoEntries, pseudoLocation, sink, toKebabCase);
            for (const rule of pseudoRules(selector, pseudo, declarations)) {
              parts.push(wrap(rule));
            }
          }
        }
        if (!withModes) {
          return;
        }
        for (const name of ["dark", "light"]) {
          const modeStyles = nested.find(([key2]) => key2 === `@${name}`)?.[1];
          if (!modeStyles) {
            continue;
          }
          const modeEmit = (at, modeWrap) => emit(modeStyles, at, `${location}[${JSON.stringify(`@${name}`)}]`, modeWrap, false);
          if (surface) {
            if (sideOf(surface) === name) {
              modeEmit(selector, wrap);
            }
            continue;
          }
          const inside = (ancestor) => `:is(${selector}):where(${ancestor} *)`;
          const outsideSurfaces = `:where(:not(:scope [data-${dataAttrNamespace}-media] *))`;
          modeEmit(`${inside(`:scope[${THEME_MODE_ATTR}="${name}"]`)}${outsideSurfaces}`, wrap);
          const system = `:scope:not([${THEME_MODE_ATTR}="light"], [${THEME_MODE_ATTR}="dark"])`;
          const forcedAround = `:is([${THEME_MODE_ATTR}="light"], [${THEME_MODE_ATTR}="dark"])`;
          const preference = (rule) => wrap(`  @media (prefers-color-scheme: ${name}) {
${rule}
  }`);
          const unforcedSystem = `${inside(`${system}:not(${forcedAround} *)`)}${outsideSurfaces}`;
          modeEmit(`${unforcedSystem}:where(${rootSchemeIs(name)} *)`, wrap);
          modeEmit(`${unforcedSystem}:where(${ROOT_SCHEME_UNNAMED} *)`, preference);
          modeEmit(`${inside(`${forcedAround} ${system}`)}${outsideSurfaces}`, preference);
          const nearest = `:is(${selector}):where(${nearestSurfaceIs(name).join(", ")})`;
          const onDarkPage = (side, preference2) => darkPageConditions(preference2).flatMap((condition) => darkPageNearestIs(`${condition} ${mediaDarkPageIs(side)}`, side));
          const byPreference = (rule) => wrap(`  @media (prefers-color-scheme: dark) {
${rule}
  }`);
          const others = [...darkPageSides2].filter((side) => side !== name);
          if (others.length === 0) {
            modeEmit(nearest, wrap);
          } else {
            const plain = others.flatMap((side) => onDarkPage(side, false));
            const preferred = others.flatMap((side) => onDarkPage(side, true));
            modeEmit(`${nearest}:where(:not(${plain.join(", ")}))`, (rule) => wrap(`  @media not all and (prefers-color-scheme: dark) {
${rule}
  }`));
            modeEmit(`${nearest}:where(:not(${[...plain, ...preferred].join(", ")}))`, byPreference);
          }
          if (darkPageSides2.has(name)) {
            modeEmit(`:is(${selector}):where(${onDarkPage(name, false).join(", ")})`, wrap);
            modeEmit(`:is(${selector}):where(${onDarkPage(name, true).join(", ")})`, byPreference);
          }
        }
      };
      emit(styles, componentSelector(component, parseStyleKey(key), surface), componentLocation(locationPrefix, component, key), (rule) => rule, true);
    }
  }
}
const THEME_MODE_ATTR = "data-theme";
const NEAREST_SURFACE_DEPTH = 5;
function darkPageNearestIs(outer, side) {
  const other = side === "dark" ? "light" : "dark";
  const pair = `${mediaSelector(other)} ${mediaSelector(side)}`;
  return Array.from({
    length: Math.floor((NEAREST_SURFACE_DEPTH - 1) / 2)
  }, (_, depth) => {
    const chain = [outer, ...Array.from({
      length: depth
    }, () => pair)].join(" ");
    return `${chain} *:not(${chain} ${mediaSelector(other)} *)`;
  });
}
function nearestSurfaceIs(mode) {
  const other = mode === "dark" ? "light" : "dark";
  const chain = (length, last) => Array.from({
    length
  }, (_, i) => mediaSelector((length - 1 - i) % 2 === 0 ? last : last === mode ? other : mode)).join(" ");
  return Array.from({
    length: NEAREST_SURFACE_DEPTH - 1
  }, (_, i) => `:scope ${chain(i + 1, mode)} *:not(:scope ${chain(i + 2, other)} *)`);
}
function expandComponentDeclarations(component, props2, resetInheritedPaddingSpecificity) {
  let finalProps = props2;
  const derivedProps = [];
  let containerExpanded = false;
  const replacedProps = /* @__PURE__ */ new Set();
  const cornerProps = /* @__PURE__ */ new Map();
  const cornerVarRoots = getDerivedVars(component, "borderRadius").filter((entry) => entry.corners).flatMap((entry) => entry.vars ?? []);
  for (const [prop, value] of props2) {
    if (cornerVarRoots.length > 0) {
      if (prop === "borderRadius") {
        const corners = radiusCorners(value);
        for (const varName of cornerVarRoots) {
          for (const name of Object.values(RADIUS_CORNER_PROPS)) {
            cornerProps.delete(`${varName}-${name}`);
          }
          if (corners) {
            PHYSICAL_RADIUS_CORNERS.forEach((name, i) => {
              cornerProps.set(`${varName}-${name}`, corners[i]);
            });
            for (const name of LOGICAL_RADIUS_CORNERS) {
              cornerProps.set(`${varName}-${name}`, "initial");
            }
          }
        }
      } else if (prop in RADIUS_CORNER_PROPS) {
        for (const varName of cornerVarRoots) {
          const name = `${varName}-${RADIUS_CORNER_PROPS[prop]}`;
          cornerProps.delete(name);
          cornerProps.set(name, value);
        }
      }
    }
    const derived = getDerivedVars(component, prop);
    const paddingDerived = PADDING_PROPS.has(prop) && prop !== "padding" ? getDerivedVars(component, "padding") : [];
    for (const entry of [...derived, ...paddingDerived]) {
      if (entry.expand === "container" && PADDING_PROPS.has(prop)) {
        containerExpanded = true;
      }
      if (entry.replaces) {
        replacedProps.add(prop);
      }
      if (entry.vars) {
        for (const varName of entry.vars) {
          derivedProps.push([varName, value]);
        }
      }
    }
    if (prop in PHYSICAL_BLOCK_PADDING_PROPS && getDerivedVars(component, "padding").some((e) => e.expand === "container")) {
      containerExpanded = true;
    }
  }
  if (containerExpanded) {
    const paddingProps = props2.filter(([p]) => CONTAINER_PADDING_PROPS.has(p));
    const nonPaddingProps = props2.filter(([p]) => !CONTAINER_PADDING_PROPS.has(p));
    const parsed = parsePadding(paddingProps);
    const containerTokens = expandContainerPadding(component, parsed, resetInheritedPaddingSpecificity);
    finalProps = [...nonPaddingProps, ...containerTokens];
  }
  if (replacedProps.size > 0) {
    finalProps = finalProps.filter(([p]) => !replacedProps.has(p));
  }
  derivedProps.push(...cornerProps);
  if (derivedProps.length > 0) {
    finalProps = [...finalProps, ...derivedProps];
  }
  return finalProps;
}
function generateProseRules(val, parts) {
  parts.push(`  :where(h1, h2, h3, h4, h5, h6) {
    font-family: var(--font-family-heading);
    color: var(--color-text-primary);
  }`);
  for (let level = 1; level <= 6; level++) {
    parts.push(`  :where(h${level}) {
    font-size: ${val(`--text-heading-${level}-size`)};
    font-weight: ${val(`--text-heading-${level}-weight`)};
    line-height: ${val(`--text-heading-${level}-leading`)};
  }`);
  }
  parts.push(`  :where(p) {
    font-family: var(--font-family-body);
    font-size: ${val("--text-body-size")};
    font-weight: ${val("--text-body-weight")};
    line-height: ${val("--text-body-leading")};
    color: var(--color-text-primary);
  }`);
  parts.push(`  :where(small) {
    font-size: ${val("--text-supporting-size")};
    font-weight: ${val("--text-supporting-weight")};
    line-height: ${val("--text-supporting-leading")};
    color: var(--color-text-secondary);
  }`);
  parts.push(`  :where(code, pre) {
    font-family: var(--font-family-code);
    font-size: ${val("--text-code-size")};
    line-height: ${val("--text-code-leading")};
  }`);
  parts.push(`  :where(hr) {
    border: none;
    border-top: 1px solid var(--color-border);
  }`);
}
const LINK_HOVER_TINTED = /* @__PURE__ */ new Set(["primary", "secondary", "accent"]);
function generateColorOverrides(components, parts, surface) {
  const TEXT_COLOR_MAP = {
    primary: "var(--color-text-primary)",
    secondary: "var(--color-text-secondary)",
    disabled: "var(--color-text-disabled)",
    placeholder: "var(--color-text-secondary)",
    accent: "var(--color-text-accent)",
    // A label that follows its owner's color, such as a Link's, keeps doing
    // so when a theme styles the target's base color.
    inherit: "inherit"
  };
  const touchesText = "text" in components;
  const touchesHeading = "heading" in components;
  const touchesLink = "link" in components;
  if (touchesText || touchesHeading || touchesLink) {
    for (const [colorName, colorValue] of Object.entries(TEXT_COLOR_MAP)) {
      if (touchesText) {
        parts.push(`  ${componentSelector("text", parseStyleKey(`color:${colorName}`), surface)} { color: ${colorValue}; }`);
      }
      if (touchesHeading) {
        parts.push(`  ${componentSelector("heading", parseStyleKey(`color:${colorName}`), surface)} { color: ${colorValue}; }`);
      }
      if (touchesLink) {
        const pin = componentSelector("link", parseStyleKey(`color:${colorName}`), surface);
        parts.push(`  ${pin} { color: ${colorValue}; }`);
        if (LINK_HOVER_TINTED.has(colorName)) {
          parts.push(`  @media (hover: hover) {
    ${pin}:where(:hover)${HOVER_DISABLED_GUARD} { color: color-mix(in srgb, ${colorValue}, var(--color-tint-hover) 15%); }
  }`);
        }
      }
    }
  }
}
const TEXT_SIZE_TOKEN_MAP = {
  "4xs": "var(--font-size-4xs)",
  "3xs": "var(--font-size-3xs)",
  "2xs": "var(--font-size-2xs)",
  xsm: "var(--font-size-xs)",
  sm: "var(--font-size-sm)",
  base: "var(--font-size-base)",
  lg: "var(--font-size-lg)",
  xl: "var(--font-size-xl)",
  "2xl": "var(--font-size-2xl)",
  "3xl": "var(--font-size-3xl)",
  "4xl": "var(--font-size-4xl)"
};
function generateSizeOverrides(components, parts, surface) {
  if (!("text" in components)) {
    return;
  }
  for (const [sizeName, sizeValue] of Object.entries(TEXT_SIZE_TOKEN_MAP)) {
    const suffix = parseStyleKey(`size:${sizeName}`);
    parts.push(`  ${componentSelector("text", suffix, surface)} { font-size: ${sizeValue}; }`);
  }
}
function generateThemeRulesSplit(theme, warnings) {
  const allRules = generateThemeRules(theme);
  const prose = [];
  const component = [];
  for (const rule of allRules) {
    if (rule.trimStart().startsWith(":where(")) {
      prose.push(rule);
    } else {
      component.push(rule);
    }
  }
  return {
    component,
    prose
  };
}
function resolvedAdaptationRules(theme) {
  const normalized = theme.__adaptations === void 0 ? void 0 : normalizeThemeAdaptations(theme.name, theme.__adaptations);
  if (Array.isArray(theme.__adaptationRules)) {
    return theme.__adaptationRules;
  }
  if (normalized === void 0) {
    return [];
  }
  return resolveThemeAdaptationRules(theme.name, normalized, theme.__axes ?? {}, theme.tokens, theme.localTokens, theme.components) ?? [];
}
function generateOnMediaCSS(theme, warnings) {
  const parts = [];
  const scopeSelector = themeScopeStart(theme.name);
  const sink = diagnosticSink();
  const context = statusRoleGenerationContext(theme);
  const {
    rules,
    rootAliases
  } = context;
  const mediaStatusRoleDefaults = /* @__PURE__ */ new Map();
  const quiet = () => {
  };
  const emitSurface = (surface, out) => {
    const surfaceSink = surface.includes("@") && !surface.endsWith("@unflipped") ? quiet : sink;
    const side = sideOf(surface);
    const onMedia = side === "dark" ? theme.__onDark : theme.__onLight;
    if (!onMedia) {
      return;
    }
    const location = side === "dark" ? "onDark." : "onLight.";
    const statusRoleDefaults = generatedMediaStatusRoleDefaults(onMedia.tokens, theme.tokens, theme.localTokens, rules, rootAliases);
    mediaStatusRoleDefaults.set(side, statusRoleDefaults);
    const tokenEntries = [...Object.entries(onMedia.tokens), ...statusRoleDefaults];
    if (tokenEntries.length > 0) {
      const declarations = joinDeclarations(readerTextSizeEntries(tokenEntries), `${location}tokens`, surfaceSink);
      out.push(`  ${mediaSelector(surface)} {
${declarations}
  }`);
    }
    if (onMedia.components) {
      generateComponentRules(onMedia.components, out, {
        resetInheritedPaddingSpecificity: true,
        surface,
        sink: surfaceSink,
        location
      });
      generateColorOverrides(onMedia.components, out, surface);
      generateSizeOverrides(onMedia.components, out, surface);
      generateHeadingWeightOverrides(onMedia.components, out, {
        surface,
        inheritedComponents: theme.components
      });
    }
  };
  const flipped = darkPageSides(resolveModes({
    ...theme.localTokens,
    ...theme.tokens
  }));
  const coveredBy = (side, other) => {
    const own = side === "dark" ? theme.__onDark : theme.__onLight;
    const its = other === "dark" ? theme.__onDark : theme.__onLight;
    if (!own) {
      return true;
    }
    if (!its || own.components) {
      return false;
    }
    return Object.keys(own.tokens).every((token) => token in its.tokens);
  };
  for (const side of ["dark", "light"]) {
    const other = side === "dark" ? "light" : "dark";
    if (!flipped.has(other) || coveredBy(side, other)) {
      emitSurface(side, parts);
      continue;
    }
    const byScheme = [];
    emitSurface(`${side}@unflipped`, byScheme);
    if (byScheme.length > 0) {
      parts.push(`  @media not all and (prefers-color-scheme: dark) {
${byScheme.join("\n\n")}
  }`);
    }
    const byPreference = [];
    emitSurface(`${side}@unflipped-preference`, byPreference);
    if (byPreference.length > 0) {
      parts.push(`  @media (prefers-color-scheme: dark) {
${byPreference.join("\n\n")}
  }`);
    }
  }
  for (const side of flipped) {
    emitSurface(`${side}@dark-page`, parts);
    const byPreference = [];
    emitSurface(`${side}@dark-page-preference`, byPreference);
    if (byPreference.length > 0) {
      parts.push(`  @media (prefers-color-scheme: dark) {
${byPreference.join("\n\n")}
  }`);
    }
  }
  const adaptationMediaRoleBlocks = [];
  for (const [index, rule] of rules.entries()) {
    const authoredRoles = authoredStatusRoleEntries(rule.tokens);
    if (authoredRoles.length === 0) {
      continue;
    }
    const roleParts = [];
    for (const surface of ["dark", "light"]) {
      const onMedia = surface === "dark" ? theme.__onDark : theme.__onLight;
      if (!onMedia) {
        continue;
      }
      const generatedRoles = new Set((mediaStatusRoleDefaults.get(surface) ?? []).map(([role]) => role));
      const restorationEntries = authoredRoles.filter(([role]) => generatedRoles.has(role)).map(([role, value]) => [role, mediaRoleRestorationValue(role, value)]);
      if (restorationEntries.length === 0) {
        continue;
      }
      const declarations = joinDeclarations(restorationEntries, `adaptations[${index}].on${surface}.statusRoles.`, sink);
      roleParts.push(`  ${mediaSelector(surface)} {
${declarations}
  }`);
      if (flipped.has(surface)) {
        roleParts.push(`  ${mediaSelector(`${surface}@dark-page`)} {
${declarations}
  }`, `  @media (prefers-color-scheme: dark) {
  ${mediaSelector(`${surface}@dark-page-preference`)} {
${declarations}
  }
  }`);
      }
    }
    if (roleParts.length > 0) {
      adaptationMediaRoleBlocks.push(generateAdaptationMediaBlock(rule.query, roleParts, scopeSelector));
    }
  }
  if (parts.length === 0 && adaptationMediaRoleBlocks.length === 0) {
    return "";
  }
  const blocks = [];
  if (parts.length > 0) {
    const inner = parts.join("\n\n");
    blocks.push(`@scope (${scopeSelector}) to (${THEME_SCOPE_TO}) {
${inner}
}`);
  }
  blocks.push(...adaptationMediaRoleBlocks);
  return blocks.join("\n\n");
}
function generateAdaptationRuleRules(rule, location, sink, statusRoleDefaults, themeDarkPageSides) {
  const parts = [];
  const tokens = tokenBlock(rule, location, sink, [...Object.entries(rule.tokens), ...statusRoleDefaults]);
  if (tokens !== null) {
    parts.push(tokens);
  }
  if (rule.components) {
    generateComponentRules(rule.components, parts, {
      resetInheritedPaddingSpecificity: true,
      sink,
      location,
      darkPageSides: themeDarkPageSides
    });
    generateColorOverrides(rule.components, parts);
    generateSizeOverrides(rule.components, parts);
  }
  return parts;
}
function hasHeadingComponentRules(components) {
  const headingRules = components?.heading;
  return headingRules !== null && typeof headingRules === "object" && !Array.isArray(headingRules);
}
function generateAdaptationMediaBlock(query, parts, scopeSelector) {
  return `@media ${query} {
  @scope (${scopeSelector}) to (${THEME_SCOPE_TO}) {
${parts.map(indentRule).join("\n\n")}
  }
}`;
}
function generateAdaptationCSS(theme, warnings) {
  const sink = diagnosticSink();
  const context = statusRoleGenerationContext(theme);
  const {
    rules
  } = context;
  if (rules.length === 0) {
    return {
      prose: "",
      component: ""
    };
  }
  const scopeSelector = themeScopeStart(theme.name);
  const blocks = [];
  const adaptsHeading = rules.some((rule) => hasHeadingComponentRules(rule.components));
  const statusRoleDefaults = adaptationStatusRoleDefaults(context);
  const themeDarkPageSides = darkPageSides(resolveModes({
    ...theme.localTokens,
    ...theme.tokens
  }));
  for (const [index, rule] of rules.entries()) {
    const parts = generateAdaptationRuleRules(rule, `adaptations[${index}].`, sink, statusRoleDefaults[index], themeDarkPageSides);
    if (parts.length === 0) {
      continue;
    }
    blocks.push(generateAdaptationMediaBlock(rule.query, parts, scopeSelector));
  }
  for (const [index, rule] of rules.entries()) {
    const roleEntries = authoredStatusRoleEntries(rule.tokens);
    if (roleEntries.length === 0) {
      continue;
    }
    const roleRule = tokenBlock({
      tokens: {}
    }, `adaptations[${index}].statusRoles.`, sink, roleEntries);
    if (roleRule !== null) {
      blocks.push(generateAdaptationMediaBlock(rule.query, [roleRule], scopeSelector));
    }
  }
  if (adaptsHeading) {
    const rootWeightParts = [];
    generateHeadingWeightOverrides(theme.components ?? {}, rootWeightParts, {
      forceAll: true
    });
    blocks.push(`@scope (${scopeSelector}) to (${THEME_SCOPE_TO}) {
${rootWeightParts.join("\n\n")}
}`);
    for (const rule of rules) {
      const authoredWeightParts = [];
      generateHeadingWeightOverrides(rule.components ?? {}, authoredWeightParts, {
        authoredOnly: true
      });
      if (authoredWeightParts.length > 0) {
        blocks.push(generateAdaptationMediaBlock(rule.query, authoredWeightParts, scopeSelector));
      }
    }
  }
  return {
    prose: "",
    component: blocks.join("\n\n")
  };
}
function indentRule(rule) {
  return `  ${rule}`;
}
function generateThemeCSS(theme, warnings) {
  if (activeStatusRoleGeneration?.theme === theme) {
    return generateThemeCSSWithContext(theme);
  }
  const previous = activeStatusRoleGeneration;
  activeStatusRoleGeneration = createStatusRoleGenerationContext(theme);
  try {
    return generateThemeCSSWithContext(theme, warnings);
  } finally {
    activeStatusRoleGeneration = previous;
  }
}
function generateThemeCSSWithContext(theme, warnings) {
  const {
    component,
    prose
  } = generateThemeRulesSplit(theme);
  const scopeSelector = themeScopeStart(theme.name);
  const scopeTo = THEME_SCOPE_TO;
  let proseCss = "";
  if (prose.length > 0) {
    const proseInner = prose.join("\n\n");
    proseCss = `@scope (${scopeSelector}) to (${scopeTo}) {
${proseInner}
}`;
  }
  let componentCss = "";
  if (component.length > 0) {
    const componentInner = component.join("\n\n");
    componentCss = `@scope (${scopeSelector}) to (${scopeTo}) {
${componentInner}
}`;
  }
  const adaptationCss = generateAdaptationCSS(theme);
  if (adaptationCss.component) {
    componentCss = componentCss ? `${componentCss}

${adaptationCss.component}` : adaptationCss.component;
  }
  const onMediaCss = generateOnMediaCSS(theme);
  if (onMediaCss) {
    componentCss = componentCss ? `${componentCss}

${onMediaCss}` : onMediaCss;
  }
  return {
    prose: proseCss,
    component: componentCss
  };
}
function watchMediaQuery(view, query, listener) {
  if (typeof view?.matchMedia !== "function") {
    return () => {
    };
  }
  const list = view.matchMedia(query);
  const onChange = () => listener(list.matches);
  if (typeof list.addEventListener === "function") {
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }
  list.addListener(onChange);
  return () => list.removeListener(onChange);
}
function createSharedContext(name, version, defaultValue) {
  const byReact = realmValue(sharedKey(`context/${name}`, version), () => /* @__PURE__ */ new WeakMap(), (value) => value instanceof WeakMap);
  const existing = byReact.get(reactExports.createContext);
  if (existing != null) {
    return existing;
  }
  const SharedContext = /* @__PURE__ */ reactExports.createContext(defaultValue);
  SharedContext.displayName = name;
  byReact.set(reactExports.createContext, SharedContext);
  return SharedContext;
}
const ThemeContext = createSharedContext("ThemeContext", 1, null);
ThemeContext.displayName = "ThemeContext";
const ThemeSourceContext = createSharedContext("ThemeSourceContext", 1, null);
ThemeSourceContext.displayName = "ThemeSourceContext";
function createThemeSource(initial) {
  let current = initial;
  const listeners = /* @__PURE__ */ new Set();
  return {
    get: () => current,
    subscribe: (onChange) => {
      listeners.add(onChange);
      return () => listeners.delete(onChange);
    },
    set: (next) => {
      if (next === current) {
        return;
      }
      current = next;
      for (const onChange of listeners) {
        onChange();
      }
    }
  };
}
const ThemeModeContext = createSharedContext("ThemeModeContext", 1, null);
ThemeModeContext.displayName = "ThemeModeContext";
const SystemSchemeContext = createSharedContext("SystemSchemeContext", 1, "root");
SystemSchemeContext.displayName = "SystemSchemeContext";
function getNullThemeSnapshot() {
  return null;
}
function subscribeNoop() {
  return () => {
  };
}
const rootScheme = sharedState("theme/use-theme/root-scheme", 1, () => ({
  listeners: /* @__PURE__ */ new Set(),
  stop: null
}));
const STYLE_NODES = 'style, link[rel~="stylesheet"]';
const SCHEME_META = 'meta[name="color-scheme" i]';
function oneScheme(schemes) {
  const names = schemes.toLowerCase().split(/\s+/);
  const light = names.includes("light");
  const dark = names.includes("dark");
  if (light && dark) {
    return null;
  }
  if (light || dark) {
    return dark ? "dark" : "light";
  }
  return void 0;
}
function getRootSchemeSnapshot() {
  const declared = window.getComputedStyle(document.documentElement).colorScheme;
  if (declared == null || declared === "") {
    return null;
  }
  if (declared !== "normal") {
    return oneScheme(declared) ?? null;
  }
  for (const meta of document.querySelectorAll(SCHEME_META)) {
    const content = meta.getAttribute("content") ?? "";
    const fromMeta = oneScheme(content);
    if (fromMeta !== void 0) {
      return fromMeta;
    }
    if (/(^|\s)normal(\s|$)/i.test(content)) {
      return "light";
    }
  }
  return "light";
}
function changesRootScheme(records) {
  return records.some((record) => {
    const target = record.target;
    if (target === document.documentElement) {
      return true;
    }
    const element = target instanceof Element ? target : target.parentElement;
    if (element?.closest("style") != null) {
      return true;
    }
    if (record.type === "attributes") {
      return element?.matches("link, style, meta") === true;
    }
    const watched = `${STYLE_NODES}, ${SCHEME_META}`;
    return [...record.addedNodes, ...record.removedNodes].some((node) => node instanceof Element && (node.matches(watched) || node.querySelector(watched) != null));
  });
}
function notifyRootSchemeChange() {
  for (const listener of rootScheme.listeners) {
    listener();
  }
}
function notifyRootSchemeListeners(records) {
  if (changesRootScheme(records)) {
    notifyRootSchemeChange();
  }
}
function onStylesheetLoad(event) {
  if (event.target instanceof HTMLLinkElement) {
    notifyRootSchemeChange();
  }
}
function subscribeRootScheme(onStoreChange) {
  rootScheme.listeners.add(onStoreChange);
  if (rootScheme.listeners.size === 1 && typeof MutationObserver !== "undefined") {
    const observer2 = new MutationObserver(notifyRootSchemeListeners);
    observer2.observe(document.documentElement, {
      attributes: true
    });
    observer2.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["href", "media", "disabled", "rel", "name", "content"]
    });
    document.addEventListener("load", onStylesheetLoad, true);
    const stopPreference = watchMediaQuery(window, "(prefers-color-scheme: dark)", notifyRootSchemeChange);
    rootScheme.stop = () => {
      observer2.disconnect();
      document.removeEventListener("load", onStylesheetLoad, true);
      stopPreference();
    };
  }
  return () => {
    rootScheme.listeners.delete(onStoreChange);
    if (rootScheme.listeners.size === 0 && rootScheme.stop != null) {
      rootScheme.stop();
      rootScheme.stop = null;
    }
  };
}
function useRootScheme(watch) {
  return reactExports.useSyncExternalStore(watch ? subscribeRootScheme : subscribeNoop, watch ? getRootSchemeSnapshot : getNullThemeSnapshot, getNullThemeSnapshot);
}
function warnOnce(key, component, message, ...args) {
  {
    return;
  }
}
const REDUCED_MOTION = "data-astryx-reduced-motion";
function reducedMotionMarkProps(isMarked) {
  return isMarked ? {
    [REDUCED_MOTION]: ""
  } : {};
}
function setRootReducedMotionMark(root, isMarked) {
  {
    root.removeAttribute(REDUCED_MOTION);
  }
}
const wrapperStyles = {
  base: {
    k1xSpc: "xjp7ctv",
    kMwMTN: "x1tgivj0",
    kMv6JI: "x9ynric",
    kGuDYH: "xjm74w1",
    kLWn49: "xw6l6zx",
    $$css: true
  },
  light: {
    kQNsl9: "x19aimcq",
    $$css: true
  },
  dark: {
    kQNsl9: "xntwwlm",
    $$css: true
  },
  system: {
    kQNsl9: "x108lcm5",
    $$css: true
  }
};
const ThemeNestingContext = createSharedContext("ThemeNestingContext", 1, false);
ThemeNestingContext.displayName = "ThemeNestingContext";
const injectedThemes = /* @__PURE__ */ new Map();
const THEME_LAYER_ORDER = "@layer reset, astryx-base, astryx-theme;";
function writeThemeStyles(theme, id) {
  const {
    prose,
    component
  } = generateThemeCSS(theme);
  const styles = [];
  if (prose) {
    const proseStyle = document.createElement("style");
    proseStyle.setAttribute(dataAttr("theme-prose"), theme.name);
    proseStyle.setAttribute(dataAttr("id"), id);
    proseStyle.textContent = `${THEME_LAYER_ORDER}
@layer reset {
${prose}
}`;
    document.head.appendChild(proseStyle);
    styles.push(proseStyle);
  }
  if (component) {
    const compStyle = document.createElement("style");
    compStyle.setAttribute(dataAttr("theme"), theme.name);
    compStyle.setAttribute(dataAttr("id"), id);
    compStyle.textContent = `${THEME_LAYER_ORDER}
@layer astryx-theme {
${component}
}`;
    document.head.appendChild(compStyle);
    styles.push(compStyle);
  }
  return styles;
}
function rewriteThemeStyles(entry, theme, id) {
  for (const style of entry.styles) {
    style.remove();
  }
  entry.theme = theme;
  entry.styles = writeThemeStyles(theme, id);
}
function useThemeStyleInjection(theme) {
  const id = reactExports.useId();
  const [instance] = reactExports.useState(() => ({}));
  reactExports.useInsertionEffect(() => {
    if (theme == null || theme.__built) {
      return;
    }
    const themeKey = `astryx-theme-${theme.name}`;
    let entry = injectedThemes.get(themeKey);
    if (entry == null) {
      warnOnce(`theme-injection:${theme.name}`, "Theme", `"${theme.name}" is using runtime style injection. For better performance, build the theme:

  npx @astryxdesign/cli theme build <the file that defines it> --detail full

and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).`);
      entry = {
        users: /* @__PURE__ */ new Map(),
        owner: instance,
        formerOwner: null,
        theme,
        styles: writeThemeStyles(theme, id)
      };
      injectedThemes.set(themeKey, entry);
    }
    entry.users.set(instance, {
      theme,
      id
    });
    if (entry.formerOwner === instance) {
      entry.owner = instance;
      entry.formerOwner = null;
      if (entry.theme !== theme) {
        rewriteThemeStyles(entry, theme, id);
      }
    }
    const current = entry;
    return () => {
      current.users.delete(instance);
      if (current.users.size === 0) {
        for (const style of current.styles) {
          style.remove();
        }
        injectedThemes.delete(themeKey);
        return;
      }
      if (current.owner !== instance) {
        return;
      }
      const [nextOwner, next] = [...current.users][0];
      current.owner = nextOwner;
      current.formerOwner = instance;
      if (next.theme !== current.theme) {
        rewriteThemeStyles(current, next.theme, next.id);
      }
    };
  }, [theme, id, instance]);
}
function useRootThemeSync(isNested, mode, themeName, reducesMotion, scheme) {
  useIsomorphicLayoutEffect(() => {
    if (isNested) {
      return;
    }
    if (typeof document === "undefined") {
      return;
    }
    if (mode === "light" || mode === "dark") {
      document.documentElement.setAttribute("data-theme", mode);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeName == null) {
      document.documentElement.removeAttribute(dataAttr("theme"));
    } else {
      document.documentElement.setAttribute(dataAttr("theme"), themeName);
    }
    setRootScheme(document.documentElement, scheme);
    setRootReducedMotionMark(document.documentElement);
    {
      document.documentElement.style.removeProperty(REDUCED_MOTION_PROPERTY);
    }
    return () => {
      document.documentElement.removeAttribute("data-theme");
      document.documentElement.removeAttribute(dataAttr("theme"));
      setRootScheme(document.documentElement, null);
      setRootReducedMotionMark(document.documentElement);
      document.documentElement.style.removeProperty(REDUCED_MOTION_PROPERTY);
    };
  }, [isNested, mode, themeName, reducesMotion, scheme]);
}
function useRootTextSizeSync(isNested) {
  useIsomorphicLayoutEffect(() => {
    if (isNested || typeof document === "undefined") {
      return;
    }
    return syncReaderTextSize(document);
  }, [isNested]);
}
const MODE_NAMES = /* @__PURE__ */ new Set(["light", "dark", "system"]);
function warnNotATheme(value) {
  typeof value === "string" && MODE_NAMES.has(value) ? `To set the color mode, use mode="${value}".` : "Pass a theme from defineTheme() or a theme package.";
  warnOnce();
}
function Theme({
  theme,
  mode = "system",
  children
}) {
  const isNested = reactExports.use(ThemeNestingContext);
  const parent = reactExports.use(ThemeContext);
  const parentModeValue = reactExports.use(ThemeModeContext);
  const parentMode = parentModeValue?.mode;
  const parentForces = parentMode === "light" || parentMode === "dark";
  const aroundScheme = reactExports.use(SystemSchemeContext);
  const systemScheme = parentForces ? "preference" : aroundScheme;
  const ownTheme = isDefinedTheme(theme) ? theme : null;
  const applied = ownTheme ?? parent?.theme ?? null;
  reactExports.useEffect(() => {
    if (ownTheme == null) {
      warnNotATheme(theme);
    }
  }, [ownTheme, theme]);
  if (ownTheme != null) {
    registerTheme(ownTheme);
  }
  useThemeStyleInjection(ownTheme);
  const reducesMotion = resolveMotionKnobs(applied?.__axes?.motion).reducedMotion === "always";
  const forcesScheme = mode === "light" || mode === "dark";
  const pageScheme = useRootScheme(!isNested && !forcesScheme);
  useRootThemeSync(isNested, mode, applied?.name ?? null, reducesMotion, forcesScheme ? mode : pageScheme);
  useRootTextSizeSync(isNested);
  const colorSchemeStyle = mode === "dark" ? wrapperStyles.dark : mode === "light" ? wrapperStyles.light : parentForces ? wrapperStyles.system : null;
  const ctxValue = reactExports.useMemo(() => applied == null ? null : {
    theme: applied,
    mode
  }, [applied, mode]);
  const themeless = applied == null && (parentModeValue?.themeless ?? !isNested);
  const modeValue = reactExports.useMemo(() => ({
    mode,
    themeless
  }), [mode, themeless]);
  const [source] = reactExports.useState(() => createThemeSource(ctxValue));
  useIsomorphicLayoutEffect(() => {
    source.set(ctxValue);
  }, [source, ctxValue]);
  const wrapper = /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeNestingContext, {
    value: true,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
      ...props(wrapperStyles.base, colorSchemeStyle, reducesMotion),
      "data-astryx-theme": applied?.name,
      ...reducedMotionMarkProps(reducesMotion),
      "data-theme": mode === "system" ? void 0 : mode,
      children
    })
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SystemSchemeContext, {
    value: systemScheme,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeModeContext, {
      value: modeValue,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeContext, {
        value: ctxValue,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeSourceContext, {
          value: source,
          children: wrapper
        })
      })
    })
  });
}
Theme.displayName = "Theme";
export {
  Theme as T
};
