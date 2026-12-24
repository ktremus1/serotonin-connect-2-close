/* @ds-bundle: {"format":4,"namespace":"SerotoninCentersDesignSystem_e6be59","components":[{"name":"GradientBar","sourcePath":"components/brand/GradientBar.jsx"},{"name":"HEX_ICONS","sourcePath":"components/brand/HexIcon.jsx"},{"name":"HexIcon","sourcePath":"components/brand/HexIcon.jsx"},{"name":"HexPhoto","sourcePath":"components/brand/HexPhoto.jsx"},{"name":"PARTNER_KEYS","sourcePath":"components/brand/PartnerStrip.jsx"},{"name":"PartnerStrip","sourcePath":"components/brand/PartnerStrip.jsx"},{"name":"PatternGround","sourcePath":"components/brand/PatternGround.jsx"},{"name":"StripeLadder","sourcePath":"components/brand/StripeLadder.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Disclaimer","sourcePath":"components/core/Disclaimer.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"Rule","sourcePath":"components/core/Rule.jsx"},{"name":"ScriptAccent","sourcePath":"components/core/ScriptAccent.jsx"},{"name":"CampaignCard","sourcePath":"components/patterns/CampaignCard.jsx"},{"name":"EventBand","sourcePath":"components/patterns/EventBand.jsx"},{"name":"CENTERS","sourcePath":"components/patterns/LocationBlock.jsx"},{"name":"LocationBlock","sourcePath":"components/patterns/LocationBlock.jsx"},{"name":"PriceBand","sourcePath":"components/patterns/PriceBand.jsx"},{"name":"ServicesBar","sourcePath":"components/patterns/ServicesBar.jsx"}],"sourceHashes":{"components/brand/GradientBar.jsx":"8c4a6d47d0f4","components/brand/HexIcon.jsx":"736d589266e3","components/brand/HexPhoto.jsx":"c958388b2d7a","components/brand/PartnerStrip.jsx":"74fda958e9d3","components/brand/PatternGround.jsx":"043fc89d6505","components/brand/StripeLadder.jsx":"48d819edf716","components/core/Button.jsx":"aa12cb6ede0f","components/core/Disclaimer.jsx":"d4fb240dd279","components/core/Eyebrow.jsx":"654adb10b7bb","components/core/Logo.jsx":"481ef8e89cac","components/core/Rule.jsx":"53810f683a52","components/core/ScriptAccent.jsx":"960817cd29b4","components/patterns/CampaignCard.jsx":"d966f3faeb69","components/patterns/EventBand.jsx":"8ccf7d8b0fc3","components/patterns/LocationBlock.jsx":"7297e65a4a9d","components/patterns/PriceBand.jsx":"11d62c0357ca","components/patterns/ServicesBar.jsx":"7bf619559a18","ui_kits/email/OfferEmail.jsx":"faa62d68e4ca","ui_kits/print-collateral/CampaignCard85x55.jsx":"1a177c1c9b95","ui_kits/print-collateral/Flyer.jsx":"92db6e5e833a","ui_kits/print-collateral/GiftCard.jsx":"5d896a73482f","ui_kits/print-collateral/Signage.jsx":"0de3ce697de2","ui_kits/social/FeedTiles.jsx":"15a2d768277c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SerotoninCentersDesignSystem_e6be59 = window.SerotoninCentersDesignSystem_e6be59 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/GradientBar.jsx
try { (() => {
function GradientBar(props) {
  const style = Object.assign({
    background: props.direction === 'vertical' ? 'var(--gradient-brand-vertical)' : 'var(--gradient-brand)',
    color: 'var(--white)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: props.align || 'space-between',
    gap: '20px',
    padding: props.padding || '20px 28px',
    minHeight: props.minHeight || '64px',
    boxSizing: 'border-box',
    width: '100%'
  }, props.style);
  return React.createElement('div', {
    style: style,
    className: props.className
  }, props.children);
}
Object.assign(__ds_scope, { GradientBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/GradientBar.jsx", error: String((e && e.message) || e) }); }

// components/brand/HexIcon.jsx
try { (() => {
function assetUrl(p) {
  var b = typeof window !== 'undefined' && window.SEROTONIN_ASSET_BASE || '../../assets/';
  return b.replace(/\/?$/, '/') + p;
}
const HEX_ICONS = ['vital', 'optimize', 'skin-tightening', 'injectables', 'complete', 'immunity', 'hair-restoration', 'aesthetics', 'body-composition', 'hormones'];
const LABELS = {
  vital: 'Vital',
  optimize: 'Optimize',
  'skin-tightening': 'Skin Tightening',
  injectables: 'Injectables',
  complete: 'Complete',
  immunity: 'Immunity',
  'hair-restoration': 'Hair Restoration',
  aesthetics: 'Aesthetics',
  'body-composition': 'Body Composition',
  hormones: 'Hormones'
};
function HexIcon(props) {
  const name = props.name || 'vital';
  const size = props.size || '72px';
  const img = React.createElement('img', {
    src: assetUrl('icons/icon-' + name + '.png'),
    alt: LABELS[name] || name,
    style: {
      width: size,
      height: 'auto',
      display: 'block',
      filter: props.tone === 'reverse' ? 'brightness(0) invert(1)' : 'none'
    }
  });
  if (!props.label) return React.createElement('span', {
    className: props.className,
    style: Object.assign({
      lineHeight: 0
    }, props.style)
  }, img);
  return React.createElement('figure', {
    className: props.className,
    style: Object.assign({
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px',
      width: size
    }, props.style)
  }, img, React.createElement('figcaption', {
    style: {
      font: 'var(--type-eyebrow)',
      fontSize: 'var(--size-eyebrow-sm)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      textAlign: 'center',
      color: props.tone === 'reverse' ? 'var(--white)' : 'var(--gold-deep)'
    }
  }, LABELS[name] || name));
}
Object.assign(__ds_scope, { HEX_ICONS, HexIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/HexIcon.jsx", error: String((e && e.message) || e) }); }

// components/brand/HexPhoto.jsx
try { (() => {
function HexPhoto(props) {
  const w = props.width || '220px';
  const outline = props.outline === false ? null : props.outlineColor || 'var(--gold-primary)';
  const clip = 'var(--hex-clip)';
  const inner = React.createElement('div', {
    style: {
      position: 'absolute',
      inset: props.outline === false ? '0' : props.outlineWidth || '2px',
      clipPath: clip,
      WebkitClipPath: clip,
      overflow: 'hidden',
      background: 'var(--grey-light)'
    }
  }, props.src ? React.createElement('img', {
    src: props.src,
    alt: props.alt || '',
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: props.focus || 'center',
      display: 'block',
      filter: props.temperature === 'cool' ? 'saturate(.9)' : props.temperature === 'warm' ? 'saturate(1.05)' : 'none'
    }
  }) : React.createElement('div', {
    style: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--grey-card)',
      color: 'var(--gold-deep)',
      font: 'var(--type-eyebrow)',
      letterSpacing: 'var(--track-eyebrow)',
      textAlign: 'center',
      padding: '12px'
    }
  }, props.placeholder || '\u3010PHOTO TBD\u3011'));
  return React.createElement('div', {
    className: props.className,
    style: Object.assign({
      position: 'relative',
      width: w,
      aspectRatio: '0.866',
      flex: 'none',
      clipPath: clip,
      WebkitClipPath: clip,
      background: outline || 'transparent'
    }, props.style)
  }, inner);
}
Object.assign(__ds_scope, { HexPhoto });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/HexPhoto.jsx", error: String((e && e.message) || e) }); }

// components/brand/PartnerStrip.jsx
try { (() => {
function assetUrl(p) {
  var b = typeof window !== 'undefined' && window.SEROTONIN_ASSET_BASE || '../../assets/';
  return b.replace(/\/?$/, '/') + p;
}
const PARTNERS = {
  'botox': {
    file: 'partner-logos/botox-cosmetic.png',
    name: 'Botox\u00ae Cosmetic',
    w: '112px'
  },
  'juvederm': {
    file: 'partner-logos/juvederm.png',
    name: 'Juv\u00e9derm\u00ae',
    w: '118px'
  },
  'emsculpt-neo': {
    file: 'partner-logos/emsculpt-neo.png',
    name: 'EmSculpt NEO\u00ae',
    w: '132px'
  },
  'coolsculpting': {
    file: 'partner-logos/coolsculpting.png',
    name: 'CoolSculpting\u00ae',
    w: '128px'
  },
  'skinmedica': {
    file: 'partner-logos/skinmedica.png',
    name: 'SkinMedica\u00ae',
    w: '120px'
  },
  'lightstim': {
    file: null,
    name: 'LightStim+',
    w: '96px'
  },
  'hbot': {
    file: null,
    name: 'Hyperbaric Oxygen Therapy',
    w: '150px'
  }
};
const PARTNER_KEYS = Object.keys(PARTNERS);
function PartnerStrip(props) {
  const keys = props.partners || ['botox', 'juvederm', 'emsculpt-neo', 'coolsculpting', 'skinmedica'];
  const reverse = !!props.reverse;
  const items = keys.map(function (k) {
    const p = PARTNERS[k];
    if (!p) return null;
    if (!p.file) {
      return React.createElement('span', {
        key: k,
        style: {
          font: 'var(--type-eyebrow)',
          fontSize: 'var(--size-eyebrow-sm)',
          letterSpacing: 'var(--track-eyebrow)',
          textTransform: 'uppercase',
          color: reverse ? 'var(--white)' : 'var(--black)',
          whiteSpace: 'nowrap'
        }
      }, p.name);
    }
    return React.createElement('img', {
      key: k,
      src: assetUrl(p.file),
      alt: p.name,
      style: {
        width: p.w,
        height: 'auto',
        display: 'block',
        flex: 'none',
        filter: reverse ? 'grayscale(1) brightness(0) invert(1)' : 'grayscale(1) brightness(0)',
        opacity: reverse ? .92 : .86
      }
    });
  });
  return React.createElement('div', {
    className: props.className,
    style: Object.assign({
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: props.align || 'space-between',
      gap: props.gap || '28px',
      padding: props.padding || '16px 0',
      width: '100%',
      boxSizing: 'border-box'
    }, props.style)
  }, items);
}
Object.assign(__ds_scope, { PARTNER_KEYS, PartnerStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/PartnerStrip.jsx", error: String((e && e.message) || e) }); }

// components/brand/PatternGround.jsx
try { (() => {
function assetUrl(p) {
  var b = typeof window !== 'undefined' && window.SEROTONIN_ASSET_BASE || '../../assets/';
  return b.replace(/\/?$/, '/') + p;
}
const GROUNDS = {
  light: {
    file: 'patterns/hex-emboss-light.png',
    bg: 'var(--white)',
    size: 'cover'
  },
  lightSoft: {
    file: 'patterns/hex-emboss-light-soft.png',
    bg: 'var(--grey-light)',
    size: 'cover'
  },
  dark: {
    file: 'patterns/hex-tile-dark.png',
    bg: 'var(--black)',
    size: 'cover'
  }
};
function PatternGround(props) {
  const g = GROUNDS[props.ground || 'light'] || GROUNDS.light;
  const style = Object.assign({
    position: 'relative',
    background: g.bg,
    backgroundImage: 'url(' + assetUrl(g.file) + ')',
    backgroundSize: props.repeat ? 'auto' : g.size,
    backgroundRepeat: props.repeat ? 'repeat' : 'no-repeat',
    backgroundPosition: 'center',
    color: props.ground === 'dark' ? 'var(--text-body-on-dark)' : 'var(--text-body)',
    boxSizing: 'border-box'
  }, props.style);
  return React.createElement('div', {
    style: style,
    className: props.className
  }, props.children);
}
Object.assign(__ds_scope, { PatternGround });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/PatternGround.jsx", error: String((e && e.message) || e) }); }

// components/brand/StripeLadder.jsx
try { (() => {
function StripeLadder(props) {
  const steps = props.steps || ['var(--black)', 'var(--gold-deep)', 'var(--gold-primary)', 'var(--gold-light)'];
  const horizontal = props.orientation === 'horizontal';
  const bars = steps.map(function (c, i) {
    return React.createElement('i', {
      key: i,
      style: {
        flex: 1,
        background: c,
        display: 'block'
      }
    });
  });
  const hexOutline = props.hexMotif === false ? null : React.createElement('span', {
    style: {
      position: 'absolute',
      left: '50%',
      top: horizontal ? '50%' : '42%',
      transform: 'translate(-50%,-50%)',
      width: horizontal ? '30px' : '24px',
      height: horizontal ? '34px' : '28px',
      clipPath: 'var(--hex-clip)',
      WebkitClipPath: 'var(--hex-clip)',
      background: 'var(--gold-light-a25)'
    }
  });
  return React.createElement('div', {
    className: props.className,
    style: Object.assign({
      position: 'relative',
      display: 'flex',
      flexDirection: horizontal ? 'row' : 'column',
      width: horizontal ? '100%' : props.thickness || 'var(--ladder-width)',
      height: horizontal ? props.thickness || 'var(--ladder-width)' : '100%',
      flex: 'none'
    }, props.style)
  }, bars, hexOutline);
}
Object.assign(__ds_scope, { StripeLadder });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/StripeLadder.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const BASE = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  fontFamily: 'var(--font-offer)',
  fontWeight: 'var(--weight-bold)',
  textTransform: 'uppercase',
  letterSpacing: 'var(--track-eyebrow)',
  borderRadius: 'var(--radius-button)',
  border: 'none',
  cursor: 'pointer',
  textDecoration: 'none',
  textAlign: 'center',
  boxSizing: 'border-box',
  transition: 'background var(--dur-base) var(--ease-standard),color var(--dur-base) var(--ease-standard),border-color var(--dur-base) var(--ease-standard),opacity var(--dur-fast) var(--ease-standard)'
};
const SIZES = {
  sm: {
    minHeight: '40px',
    padding: '10px 20px',
    fontSize: '11px'
  },
  md: {
    minHeight: 'var(--tap-min)',
    padding: '14px 28px',
    fontSize: '12px'
  },
  lg: {
    minHeight: '56px',
    padding: '18px 40px',
    fontSize: '13px'
  }
};
function Button(props) {
  const variant = props.variant || 'primary';
  const size = props.size || 'md';
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  let look;
  if (variant === 'secondary') {
    look = {
      background: 'transparent',
      color: hover ? 'var(--gold-light)' : 'var(--btn-secondary-fg)',
      border: '1px solid ' + (hover ? 'var(--gold-light)' : 'var(--btn-secondary-border)')
    };
  } else if (variant === 'onLight') {
    look = {
      background: hover ? 'var(--hover-black)' : 'var(--btn-on-light-bg)',
      color: 'var(--btn-on-light-fg)'
    };
  } else if (variant === 'ghost') {
    look = {
      background: 'transparent',
      color: hover ? 'var(--gold-primary)' : 'var(--gold-deep)',
      borderBottom: '1px solid ' + (hover ? 'var(--gold-primary)' : 'var(--gold-primary-a24)'),
      padding: '6px 0',
      minHeight: 'auto'
    };
  } else {
    look = {
      background: 'var(--btn-primary-bg)',
      color: 'var(--btn-primary-fg)',
      backgroundImage: hover ? 'linear-gradient(90deg,#000 0%,#DFBA6C 100%)' : 'var(--gradient-brand)'
    };
  }
  const style = Object.assign({}, BASE, SIZES[size], look, {
    width: props.block ? '100%' : 'auto',
    opacity: props.disabled ? 'var(--disabled-opacity)' : press ? 'var(--press-opacity)' : 1,
    pointerEvents: props.disabled ? 'none' : 'auto'
  }, props.style);
  const handlers = {
    onMouseEnter: function () {
      setHover(true);
    },
    onMouseLeave: function () {
      setHover(false);
      setPress(false);
    },
    onMouseDown: function () {
      setPress(true);
    },
    onMouseUp: function () {
      setPress(false);
    }
  };
  const kids = React.createElement(React.Fragment, null, props.children, props.showArrow ? React.createElement('span', {
    style: {
      fontSize: '1.1em',
      lineHeight: 1,
      letterSpacing: 0
    }
  }, '\u203A') : null);
  if (props.href) {
    return React.createElement('a', Object.assign({
      href: props.href,
      style: style,
      className: props.className
    }, handlers), kids);
  }
  return React.createElement('button', Object.assign({
    type: props.type || 'button',
    style: style,
    onClick: props.onClick,
    disabled: props.disabled,
    className: props.className
  }, handlers), kids);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Disclaimer.jsx
try { (() => {
function Disclaimer(props) {
  const style = Object.assign({
    fontFamily: 'var(--font-body)',
    fontWeight: 'var(--weight-book)',
    fontSize: props.size || '9px',
    lineHeight: 1.4,
    color: props.tone === 'onDark' ? 'var(--white-a70)' : 'var(--gold-deep)',
    letterSpacing: '0.01em',
    maxWidth: props.maxWidth || '100%'
  }, props.style);
  return React.createElement('p', {
    style: style,
    className: props.className
  }, props.children);
}
Object.assign(__ds_scope, { Disclaimer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Disclaimer.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function Eyebrow(props) {
  const tone = props.tone || 'gold';
  const colors = {
    gold: 'var(--text-eyebrow)',
    goldLight: 'var(--gold-light)',
    onDark: 'var(--text-eyebrow-on-dark)',
    black: 'var(--black)'
  };
  const style = Object.assign({
    display: 'block',
    fontFamily: 'var(--font-offer)',
    fontWeight: 'var(--weight-bold)',
    fontSize: props.size === 'sm' ? 'var(--size-eyebrow-sm)' : 'var(--size-eyebrow)',
    letterSpacing: props.wide ? 'var(--track-eyebrow-wide)' : 'var(--track-eyebrow)',
    textTransform: 'uppercase',
    lineHeight: 1.2,
    color: colors[tone]
  }, props.style);
  return React.createElement(props.as || 'div', {
    style: style,
    className: props.className
  }, props.children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
function assetUrl(p) {
  var b = typeof window !== 'undefined' && window.SEROTONIN_ASSET_BASE || '../../assets/';
  return b.replace(/\/?$/, '/') + p;
}
const FILES = {
  vertical: {
    normal: 'logos/serotonin-vertical.png',
    reverse: 'logos/serotonin-vertical-reverse.png',
    ratio: 2559 / 1266
  },
  horizontal: {
    normal: 'logos/serotonin-horizontal.png',
    reverse: 'logos/serotonin-horizontal-reverse.png',
    ratio: 1251 / 348
  },
  horizontalWide: {
    normal: 'logos/serotonin-horizontal-wide.png',
    reverse: 'logos/serotonin-horizontal-reverse.png',
    ratio: 2559 / 739
  },
  symbol: {
    normal: 'logos/serotonin-symbol.png',
    reverse: 'logos/serotonin-symbol.png',
    ratio: 3000 / 1962
  }
};
function Logo(props) {
  const lockup = props.lockup || 'horizontal';
  const def = FILES[lockup] || FILES.horizontal;
  const src = assetUrl(props.reverse ? def.reverse : def.normal);
  const width = props.width || 'var(--logo-min-width-screen)';
  const img = React.createElement('img', {
    src: src,
    alt: 'SEROTONIN\u00ae',
    style: {
      display: 'block',
      width: width,
      height: 'auto'
    }
  });
  const wrapStyle = Object.assign({
    display: 'inline-block',
    lineHeight: 0
  }, props.style);
  if (props.plate) {
    return React.createElement('span', {
      style: Object.assign({
        display: 'inline-block',
        background: 'var(--surface-plate)',
        padding: props.platePadding || '14px 18px',
        lineHeight: 0
      }, props.style)
    }, img);
  }
  return React.createElement('span', {
    style: wrapStyle,
    className: props.className
  }, img);
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Rule.jsx
try { (() => {
function Rule(props) {
  const tone = props.tone || 'gold';
  const fills = {
    gold: 'var(--gold-primary)',
    goldDeep: 'var(--gold-deep)',
    goldLight: 'var(--gold-light)',
    grey: 'var(--grey-light)',
    gradient: 'var(--gradient-brand)'
  };
  const style = Object.assign({
    height: props.thickness || 'var(--rule-hairline)',
    width: props.width || '100%',
    background: fills[tone],
    border: 'none',
    margin: 0,
    flex: 'none'
  }, props.style);
  return React.createElement('div', {
    style: style,
    role: 'separator',
    className: props.className
  });
}
Object.assign(__ds_scope, { Rule });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Rule.jsx", error: String((e && e.message) || e) }); }

// components/core/ScriptAccent.jsx
try { (() => {
function ScriptAccent(props) {
  const tone = props.tone || 'gold';
  const colors = {
    gold: 'var(--gold-primary)',
    goldLight: 'var(--gold-light)',
    goldDeep: 'var(--gold-deep)',
    white: 'var(--white)',
    black: 'var(--black)'
  };
  const style = Object.assign({
    fontFamily: 'var(--font-script)',
    fontWeight: 400,
    fontSize: props.size || '44px',
    lineHeight: 1.1,
    color: colors[tone],
    textTransform: 'none',
    display: 'inline-block',
    letterSpacing: '0.01em'
  }, props.style);
  return React.createElement('span', {
    style: style,
    className: props.className
  }, props.children);
}
Object.assign(__ds_scope, { ScriptAccent });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ScriptAccent.jsx", error: String((e && e.message) || e) }); }

// components/patterns/CampaignCard.jsx
try { (() => {
function CampaignCard(props) {
  const style = Object.assign({
    background: props.ground === 'warm' ? 'var(--surface-page-warm)' : 'var(--surface-page)',
    padding: props.padding || 'var(--gutter-card)',
    display: 'flex',
    flexDirection: 'column',
    gap: props.gap || '16px',
    boxSizing: 'border-box'
  }, props.style);
  const head = React.createElement('div', null, props.eyebrow ? React.createElement('div', {
    style: {
      font: 'var(--type-eyebrow)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-eyebrow)'
    }
  }, props.eyebrow) : null, props.headline ? React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      color: 'var(--gold-deep)',
      fontSize: props.headlineSize || '30px',
      lineHeight: 'var(--leading-display)',
      marginTop: '8px'
    }
  }, props.headline) : null);
  return React.createElement('div', {
    style: style,
    className: props.className
  }, head, props.children);
}
Object.assign(__ds_scope, { CampaignCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/CampaignCard.jsx", error: String((e && e.message) || e) }); }

// components/patterns/EventBand.jsx
try { (() => {
function EventBand(props) {
  const style = Object.assign({
    background: 'var(--band-bg)',
    padding: props.padding || '26px 28px 22px',
    boxSizing: 'border-box',
    width: '100%'
  }, props.style);
  const h = React.createElement('h2', {
    style: {
      margin: 0,
      color: 'var(--band-headline)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      textTransform: props.sentenceCase ? 'none' : 'uppercase',
      letterSpacing: props.sentenceCase ? '0.01em' : 'var(--track-headline-caps-tight)',
      fontSize: props.headlineSize || '34px',
      lineHeight: 'var(--leading-display)'
    }
  }, props.headline);
  const k = props.kicker ? React.createElement('div', {
    style: {
      color: 'var(--band-kicker)',
      fontFamily: 'var(--font-offer)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'var(--size-eyebrow-sm)',
      letterSpacing: 'var(--track-eyebrow-wide)',
      textTransform: 'uppercase',
      marginTop: '10px'
    }
  }, props.kicker) : null;
  const r = props.rule === false ? null : React.createElement('div', {
    style: {
      height: '1px',
      background: 'var(--band-rule)',
      marginTop: '14px',
      width: props.ruleWidth || '100%'
    }
  });
  return React.createElement('div', {
    style: style,
    className: props.className
  }, h, k, r, props.children);
}
Object.assign(__ds_scope, { EventBand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/EventBand.jsx", error: String((e && e.message) || e) }); }

// components/patterns/LocationBlock.jsx
try { (() => {
const CENTERS = [{
  market: 'Del Mar, CA',
  address: '2670 Via De La Valle, Suite A210, Del Mar, CA 92014',
  phone: '(858) 330-5211',
  instagram: '@serotonincentersdelmar',
  slug: 'del-mar'
}, {
  market: 'Lake Nona, FL',
  address: '6424 Alexandra Louise Dr, Suite 100, Orlando, FL 32827',
  phone: '(407) 426-4602',
  instagram: '@serotoninlakenonafl',
  slug: 'lake-nona'
}, {
  market: 'Fort Worth, TX',
  address: '4621 St Amand Cir, Suite 105, Fort Worth, TX 76126',
  phone: '(817) 813-9393',
  instagram: '@serotoninfortworthtx',
  slug: 'fort-worth'
}, {
  market: 'Joplin, MO',
  address: '1804 S. Rangeline Rd, Suites A & B, Joplin, MO 64804',
  phone: '(417) 807-3500',
  instagram: '@serotonin_joplinmo',
  slug: 'joplin'
}, {
  market: 'Mansfield, TX',
  address: '971 Matlock Rd, Ste 101, Mansfield, TX 76063',
  phone: '(817) 409-7989',
  instagram: '@serotonin_mansfieldtx',
  slug: 'mansfield'
}, {
  market: 'Stamford, CT',
  address: '1121 High Ridge Center, Unit 6, Stamford, CT 06905',
  phone: '(475) 335-1444',
  instagram: '@serotonin_stamford',
  slug: 'stamford'
}, {
  market: 'Charleston, SC',
  address: '1145 Savannah Hwy, Suite 220, Charleston, SC 29407',
  phone: '(843) 430-6060',
  instagram: '@serotonin_charlestonsc',
  slug: 'charleston'
}, {
  market: 'Naperville, IL',
  address: '460 S Rte 59, Suite 100, Naperville, IL 60540',
  phone: '(630) 528-1285',
  instagram: '@serotonin_naperville',
  slug: 'naperville'
}, {
  market: 'Springfield, MO',
  address: '1344 E Battlefield Rd, Springfield, MO 65804',
  phone: '(417) 221-6111',
  instagram: '@serotonin_springfieldmo',
  slug: 'springfield'
}, {
  market: 'Dr. Phillips, FL',
  address: '11012 Daryl Carter Pkwy, Suite 110, Orlando, FL 32836',
  phone: '(407) 502-0522',
  instagram: '@serotonin_drphillipsfl',
  slug: 'dr-phillips'
}, {
  market: 'Green Hills, TN',
  address: '3900 Hillsboro Pike, Suite 20, Nashville, TN 37215',
  phone: '(615) 712-8462',
  instagram: '@serotonin_greenhillstn',
  slug: 'green-hills'
}, {
  market: 'Winter Park, FL',
  address: '1090 N Orlando Ave, Suite 102, Winter Park, FL 32789',
  phone: '(321) 966-1117',
  instagram: '@serotoninwinterparkfl',
  slug: 'winter-park'
}, {
  market: 'Colts Neck, NJ',
  address: '178 County Rd 537, Colts Neck, NJ 07722',
  phone: '(732) 431-8000',
  instagram: '@serotonin_coltsnecknj',
  slug: 'colts-neck'
}, {
  market: 'Windermere, FL',
  address: '7790 Winter Garden Vineland Rd, Suite 100, Windermere, FL 34786',
  phone: '(407) 340-0101',
  instagram: '@serotonin_windermere',
  slug: 'windermere'
}, {
  market: 'Paramus, NJ',
  address: '231 Rte 4, Paramus, NJ 07652',
  phone: '(201) 298-8861',
  instagram: '@serotoninparamusnj',
  slug: 'paramus'
}];
function LocationBlock(props) {
  const center = props.center || (props.market ? CENTERS.filter(function (c) {
    return c.market === props.market || c.slug === props.market;
  })[0] : CENTERS[0]);
  const dark = props.tone === 'onDark';
  const label = function (t, k) {
    return React.createElement('div', {
      key: k,
      style: {
        fontFamily: 'var(--font-offer)',
        fontWeight: 'var(--weight-bold)',
        fontSize: 'var(--size-eyebrow-sm)',
        letterSpacing: 'var(--track-eyebrow-wide)',
        textTransform: 'uppercase',
        color: dark ? 'var(--gold-light)' : 'var(--gold-deep)'
      }
    }, t);
  };
  const line = function (t, k) {
    return React.createElement('div', {
      key: k,
      style: {
        fontFamily: 'var(--font-body)',
        fontWeight: 'var(--weight-book)',
        fontSize: props.size || 'var(--size-body-sm)',
        lineHeight: 1.45,
        color: dark ? 'var(--white)' : 'var(--black)'
      }
    }, t);
  };
  const kids = [label('Serotonin Centers', 'n'), label(center.market, 'm')];
  if (props.compact !== true) {
    kids.push(line(center.address, 'a'));
    kids.push(line(center.phone, 'p'));
    if (props.showInstagram !== false) kids.push(line(center.instagram, 'i'));
    if (props.showBooking) kids.push(line('serotonincenters.com/' + center.slug, 'b'));
  } else {
    kids.push(line(center.phone, 'p'));
  }
  return React.createElement('address', {
    className: props.className,
    style: Object.assign({
      fontStyle: 'normal',
      display: 'flex',
      flexDirection: 'column',
      gap: '3px'
    }, props.style)
  }, kids);
}
Object.assign(__ds_scope, { CENTERS, LocationBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/LocationBlock.jsx", error: String((e && e.message) || e) }); }

// components/patterns/PriceBand.jsx
try { (() => {
function PriceBand(props) {
  const style = Object.assign({
    background: 'var(--price-band-bg)',
    color: 'var(--white)',
    padding: props.padding || '18px 24px',
    display: 'flex',
    alignItems: 'baseline',
    gap: '16px',
    flexWrap: 'wrap',
    boxSizing: 'border-box',
    width: '100%'
  }, props.style);
  const was = props.was ? React.createElement('s', {
    style: {
      color: 'var(--price-band-strike)',
      fontSize: props.wasSize || '18px',
      fontWeight: 'var(--weight-book)'
    }
  }, props.was) : null;
  const now = React.createElement('b', {
    style: {
      color: 'var(--price-band-price)',
      fontFamily: 'var(--font-offer)',
      fontWeight: 'var(--weight-bold)',
      fontSize: props.priceSize || 'var(--size-price-sm)',
      lineHeight: 1
    }
  }, props.price);
  const terms = props.terms ? React.createElement('span', {
    style: {
      fontFamily: 'var(--font-offer)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'var(--size-caption)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--white)'
    }
  }, props.terms) : null;
  return React.createElement('div', {
    style: style,
    className: props.className
  }, was, now, terms, props.children);
}
Object.assign(__ds_scope, { PriceBand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/PriceBand.jsx", error: String((e && e.message) || e) }); }

// components/patterns/ServicesBar.jsx
try { (() => {
function ServicesBar(props) {
  const items = props.services || [];
  const sep = React.createElement('span', {
    style: {
      color: 'var(--gold-primary)',
      padding: '0 10px'
    }
  }, '|');
  const kids = [];
  items.forEach(function (s, i) {
    if (i) kids.push(React.createElement('span', {
      key: 's' + i,
      style: {
        color: 'var(--gold-primary)',
        opacity: .9
      }
    }, '\u00b7'));
    kids.push(React.createElement('span', {
      key: 'i' + i
    }, s));
  });
  const style = Object.assign({
    background: props.tone === 'light' ? 'var(--grey-light)' : 'var(--black)',
    color: props.tone === 'light' ? 'var(--black)' : 'var(--white)',
    fontFamily: 'var(--font-offer)',
    fontWeight: 'var(--weight-bold)',
    fontSize: 'var(--size-eyebrow-sm)',
    letterSpacing: 'var(--track-eyebrow-wide)',
    textTransform: 'uppercase',
    padding: props.padding || '11px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
    justifyContent: props.align || 'space-between',
    boxSizing: 'border-box',
    width: '100%'
  }, props.style);
  const left = React.createElement('span', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      flexWrap: 'wrap'
    }
  }, kids);
  const right = props.trailing ? React.createElement('span', {
    style: {
      color: 'var(--gold-light)'
    }
  }, props.trailing) : null;
  return React.createElement('div', {
    style: style,
    className: props.className
  }, left, right);
}
Object.assign(__ds_scope, { ServicesBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/ServicesBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/email/OfferEmail.jsx
try { (() => {
const NS = window.SerotoninCentersDesignSystem_e6be59;
function OfferEmail(props) {
  const {
    Logo,
    Eyebrow,
    Rule,
    Button,
    Disclaimer,
    ServicesBar,
    PriceBand,
    HexIcon,
    PartnerStrip,
    LocationBlock
  } = NS;
  const dark = props.mode === 'dark';
  const imagesOff = props.imagesOff;
  const canvas = dark ? '#111111' : 'var(--grey-light)';
  const body = dark ? '#1C1C1C' : 'var(--white)';
  const ink = dark ? 'var(--white)' : 'var(--black)';
  const Img = ({
    src,
    alt,
    style
  }) => imagesOff ? /*#__PURE__*/React.createElement("div", {
    style: Object.assign({
      background: dark ? '#262626' : 'var(--grey-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: 'var(--type-eyebrow)',
      fontSize: '9px',
      letterSpacing: 'var(--track-eyebrow)',
      color: 'var(--gold-deep)',
      textAlign: 'center',
      padding: '10px'
    }, style)
  }, alt) : /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: Object.assign({
      display: 'block',
      width: '100%',
      objectFit: 'cover'
    }, style)
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: canvas,
      padding: '28px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '600px',
      margin: '0 auto',
      background: body,
      fontFamily: 'var(--font-email)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--white)',
      padding: '22px 0',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "horizontal",
    width: "220px"
  })), /*#__PURE__*/React.createElement(ServicesBar, {
    services: ['Aesthetics', 'Hormone Therapy', 'Medical Weight Loss', 'Recovery/Immunity'],
    padding: "10px 16px"
  }), /*#__PURE__*/React.createElement(Img, {
    src: "../../assets/photos/woman-hat-goldenhour-landscape.png",
    alt: "\u3010HERO \u2014 woman, 40s, golden hour\u3011",
    style: {
      height: '300px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 40px 26px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: dark ? 'goldLight' : 'gold'
  }, "SeroVitals 360"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '12px 0 0',
      fontWeight: 300,
      fontSize: '30px',
      lineHeight: 1.15,
      color: dark ? 'var(--gold-light)' : 'var(--gold-deep)'
    }
  }, "Feel like yourself again."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      margin: '18px 0'
    }
  }, /*#__PURE__*/React.createElement(Rule, {
    width: "72px"
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: '16px',
      lineHeight: 1.6,
      color: ink
    }
  }, "Your hormones, your weight, your skin \u2014 assessed together, then treated together. One panel, one provider, one plan.")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 40px 26px'
    }
  }, /*#__PURE__*/React.createElement(PriceBand, {
    was: "$395",
    price: "$195",
    terms: "through 10/31 \xB7 new clients",
    priceSize: "56px"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 40px 30px',
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, ['hormones', 'body-composition', 'optimize', 'vital'].map(n => /*#__PURE__*/React.createElement(HexIcon, {
    key: n,
    name: n,
    size: "56px",
    label: true,
    tone: dark ? 'reverse' : 'gold'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 40px 32px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    block: true,
    size: "lg",
    showArrow: true
  }, "Book your free consultation")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--black)',
      padding: '26px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '20px'
    }
  }, /*#__PURE__*/React.createElement(LocationBlock, {
    market: "Naperville, IL",
    tone: "onDark",
    showBooking: true,
    size: "13px"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--white)',
      padding: '8px 10px',
      lineHeight: 0
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "symbol",
    width: "40px"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '20px',
      borderTop: '1px solid rgba(255,255,255,.16)',
      paddingTop: '16px'
    }
  }, /*#__PURE__*/React.createElement(PartnerStrip, {
    partners: ['botox', 'juvederm', 'emsculpt-neo', 'coolsculpting'],
    reverse: true,
    padding: "0",
    gap: "18px"
  })), /*#__PURE__*/React.createElement(Disclaimer, {
    tone: "onDark",
    style: {
      marginTop: '14px'
    }
  }, "Screening is not a diagnosis. Individual results vary. Offer valid for new clients through 10/31 at the Naperville, IL center. Botox\xAE Cosmetic, Juv\xE9derm\xAE, EmSculpt NEO\xAE and CoolSculpting\xAE are registered trademarks of their respective owners. You are receiving this because you booked or enquired at a Serotonin Centers location. \u3010Unsubscribe\u3011 \xB7 \u3010View in browser\u3011"))));
}
Object.assign(window, {
  OfferEmail
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/email/OfferEmail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/print-collateral/CampaignCard85x55.jsx
try { (() => {
const NS = window.SerotoninCentersDesignSystem_e6be59;
function CardFront() {
  const {
    Logo,
    Eyebrow,
    ScriptAccent,
    Rule,
    ServicesBar,
    CampaignCard,
    StripeLadder
  } = NS;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '816px',
      height: '528px',
      background: 'var(--white)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/woman-skin-closeup-neutral-portrait.png",
    alt: "",
    style: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      width: '46%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: '62%',
      background: 'var(--white)',
      padding: '54px 42px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "horizontal",
    width: "230px"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '34px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "SeroVitals 360")), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '12px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '44px',
      lineHeight: 'var(--leading-display)',
      color: 'var(--gold-deep)'
    }
  }, "Feel like yourself", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement(ScriptAccent, {
    size: "62px"
  }, "again")), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '22px 0'
    }
  }, /*#__PURE__*/React.createElement(Rule, {
    width: "88px"
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      maxWidth: '330px'
    }
  }, "Your hormones, your weight, your skin \u2014 assessed together, then treated together. One plan, one team, one place."), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(ServicesBar, {
    services: ['Hormones', 'Injectables', 'Body Comp'],
    trailing: "$195",
    padding: "11px 14px"
  })), /*#__PURE__*/React.createElement(StripeLadder, {
    style: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0
    }
  }));
}
function CardBack() {
  const {
    Logo,
    Eyebrow,
    Button,
    Disclaimer,
    PriceBand,
    PatternGround,
    LocationBlock,
    PartnerStrip
  } = NS;
  return /*#__PURE__*/React.createElement(PatternGround, {
    ground: "lightSoft",
    style: {
      width: '816px',
      height: '528px',
      padding: '42px 46px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Limited-time offer"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '10px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '34px',
      lineHeight: 'var(--leading-head)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--track-headline-caps-tight)'
    }
  }, "Start your", /*#__PURE__*/React.createElement("br", null), "SeroVitals 360")), /*#__PURE__*/React.createElement(Logo, {
    lockup: "horizontal",
    plate: true,
    width: "180px"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '26px'
    }
  }, /*#__PURE__*/React.createElement(PriceBand, {
    was: "$395",
    price: "$195",
    terms: "through 10/31 \xB7 new clients"
  })), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: '22px 0 0',
      padding: 0,
      listStyle: 'none',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '9px 26px',
      font: 'var(--type-body)',
      fontSize: '14px'
    }
  }, ['Full hormone and metabolic panel', 'Body composition scan', 'Provider consultation and plan', 'Dedicated health coach'].map(t => /*#__PURE__*/React.createElement("li", {
    key: t,
    style: {
      display: 'flex',
      gap: '9px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gold-primary)',
      fontWeight: 700
    }
  }, "\u2713"), /*#__PURE__*/React.createElement("span", null, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: '22px'
    }
  }, /*#__PURE__*/React.createElement(LocationBlock, {
    market: "Colts Neck, NJ",
    showBooking: true,
    size: "12px"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: '14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '78px',
      height: '78px',
      background: 'var(--white)',
      border: '1px solid var(--grey-light)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: 'var(--type-eyebrow)',
      fontSize: '8px',
      color: 'var(--gold-deep)',
      textAlign: 'center'
    }
  }, "\u3010QR", /*#__PURE__*/React.createElement("br", null), "TBD\u3011"), /*#__PURE__*/React.createElement(Button, {
    showArrow: true
  }, "Book your visit"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '16px'
    }
  }, /*#__PURE__*/React.createElement(PartnerStrip, {
    partners: ['botox', 'juvederm', 'emsculpt-neo'],
    padding: "0"
  })), /*#__PURE__*/React.createElement(Disclaimer, {
    style: {
      marginTop: '8px'
    }
  }, "Screening is not a diagnosis. Individual results vary. \u3010Address panel + USPS indicia TBD \u2014 see DESIGN.md \xA76 Direct mail\u3011"));
}
Object.assign(window, {
  CardFront,
  CardBack
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/print-collateral/CampaignCard85x55.jsx", error: String((e && e.message) || e) }); }

// ui_kits/print-collateral/Flyer.jsx
try { (() => {
const NS = window.SerotoninCentersDesignSystem_e6be59;
function Flyer() {
  const {
    Logo,
    Eyebrow,
    Rule,
    Button,
    Disclaimer,
    ServicesBar,
    GradientBar,
    PatternGround,
    HexPhoto,
    HexIcon,
    PartnerStrip,
    LocationBlock
  } = NS;
  return /*#__PURE__*/React.createElement(PatternGround, {
    ground: "light",
    style: {
      width: '816px',
      height: '1056px',
      display: 'flex',
      flexDirection: 'column',
      padding: '38px 54px 30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "vertical",
    width: "168px"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '22px'
    }
  }, /*#__PURE__*/React.createElement(ServicesBar, {
    services: ['Aesthetics', 'Hormone Therapy', 'Medical Weight Loss', 'Recovery/Immunity']
  })), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '26px 0 0',
      textAlign: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '42px',
      lineHeight: 'var(--leading-display)',
      letterSpacing: 'var(--track-headline-caps-tight)',
      textTransform: 'uppercase',
      color: 'var(--gold-deep)'
    }
  }, "All your favorite beauty", /*#__PURE__*/React.createElement("br", null), "& wellness services", /*#__PURE__*/React.createElement("br", null), "in one place."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      margin: '18px 0 20px'
    }
  }, /*#__PURE__*/React.createElement(Rule, {
    width: "120px"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '14px',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(HexPhoto, {
    src: "../../assets/photos/woman-hat-goldenhour-landscape.png",
    width: "182px",
    temperature: "warm",
    focus: "50% 28%"
  }), /*#__PURE__*/React.createElement(HexPhoto, {
    src: "../../assets/photos/hex-iv-therapy.png",
    width: "182px"
  }), /*#__PURE__*/React.createElement(HexPhoto, {
    src: "../../assets/photos/man-studio-neutral-portrait.png",
    width: "182px",
    focus: "50% 22%"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      margin: '24px 4px 0'
    }
  }, ['hormones', 'body-composition', 'injectables', 'immunity', 'skin-tightening'].map(n => /*#__PURE__*/React.createElement(HexIcon, {
    key: n,
    name: n,
    size: "50px"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: '16px'
    }
  }), /*#__PURE__*/React.createElement(GradientBar, {
    minHeight: "84px",
    padding: "16px 26px"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "onDark",
    wide: true,
    size: "sm"
  }, "Book your free consultation"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-offer)',
      fontWeight: 'var(--weight-bold)',
      fontSize: '30px',
      lineHeight: 1,
      marginTop: '7px'
    }
  }, "GET $50 OFF ANY 1 SERVICE")), /*#__PURE__*/React.createElement(Button, {
    variant: "onLight",
    showArrow: true
  }, "Book now")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginTop: '16px',
      gap: '20px'
    }
  }, /*#__PURE__*/React.createElement(LocationBlock, {
    market: "Windermere, FL",
    showBooking: true,
    size: "12px"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '66px',
      height: '66px',
      background: 'var(--white)',
      border: '1px solid var(--grey-light)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: 'var(--type-eyebrow)',
      fontSize: '8px',
      letterSpacing: 'var(--track-eyebrow)',
      color: 'var(--gold-deep)',
      textAlign: 'center',
      flex: 'none'
    }
  }, "\u3010QR", /*#__PURE__*/React.createElement("br", null), "TBD\u3011")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '12px',
      borderTop: '1px solid var(--grey-light)',
      paddingTop: '10px'
    }
  }, /*#__PURE__*/React.createElement(PartnerStrip, {
    partners: ['botox', 'juvederm', 'emsculpt-neo', 'coolsculpting', 'skinmedica'],
    padding: "0"
  })), /*#__PURE__*/React.createElement(Disclaimer, {
    style: {
      marginTop: '8px'
    }
  }, "Screening is not a diagnosis. Individual results vary. Offer valid on one service at participating centers. Botox\xAE Cosmetic, Juv\xE9derm\xAE, EmSculpt NEO\xAE, CoolSculpting\xAE and SkinMedica\xAE are registered trademarks of their respective owners."));
}
Object.assign(window, {
  Flyer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/print-collateral/Flyer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/print-collateral/GiftCard.jsx
try { (() => {
const NS = window.SerotoninCentersDesignSystem_e6be59;
function GiftCard() {
  const {
    Logo,
    Eyebrow,
    ScriptAccent,
    Rule,
    PatternGround,
    Disclaimer
  } = NS;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '22px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(PatternGround, {
    ground: "dark",
    style: {
      width: '528px',
      height: '324px',
      padding: '34px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "horizontal",
    reverse: true,
    width: "180px"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "goldLight",
    wide: true,
    size: "sm"
  }, "A gift for you"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '12px',
      marginTop: '10px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-offer)',
      fontWeight: 'var(--weight-bold)',
      fontSize: '62px',
      lineHeight: 1,
      color: 'var(--gold-light)'
    }
  }, "$45"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '22px',
      letterSpacing: 'var(--track-headline-caps-tight)',
      textTransform: 'uppercase',
      color: 'var(--white)'
    }
  }, "off")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '8px',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '20px',
      letterSpacing: 'var(--track-headline-caps-tight)',
      textTransform: 'uppercase',
      color: 'var(--white)'
    }
  }, "Any service of ", /*#__PURE__*/React.createElement(ScriptAccent, {
    tone: "goldLight",
    size: "40px"
  }, "your choice")))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '528px',
      height: '324px',
      background: 'var(--grey-light)',
      padding: '34px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Redeem in center"), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '14px 0'
    }
  }, /*#__PURE__*/React.createElement(Rule, {
    width: "72px"
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      fontSize: '14px',
      maxWidth: '380px'
    }
  }, "Present this card at the front desk. Call to schedule today \u2014 we will match the service to what your panel says you actually need.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: '18px'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "vertical",
    width: "112px"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '86px',
      height: '86px',
      background: 'var(--white)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: 'var(--type-eyebrow)',
      fontSize: '8px',
      color: 'var(--gold-deep)',
      textAlign: 'center'
    }
  }, "\u3010QR", /*#__PURE__*/React.createElement("br", null), "TBD\u3011")), /*#__PURE__*/React.createElement(Disclaimer, null, "One per client. Not redeemable for cash. Cannot be combined with other offers. Expires 12 months from issue.")));
}
Object.assign(window, {
  GiftCard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/print-collateral/GiftCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/print-collateral/Signage.jsx
try { (() => {
const NS = window.SerotoninCentersDesignSystem_e6be59;
function Signage() {
  const {
    Logo,
    Eyebrow,
    Rule,
    ScriptAccent,
    PatternGround,
    HexPhoto,
    StripeLadder,
    LocationBlock,
    GradientBar,
    Button
  } = NS;
  return /*#__PURE__*/React.createElement(PatternGround, {
    ground: "dark",
    style: {
      position: 'relative',
      width: '480px',
      height: '1056px',
      padding: '44px 42px 30px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "vertical",
    reverse: true,
    width: "150px"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '34px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "goldLight",
    wide: true,
    size: "sm"
  }, "The first of its kind"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '16px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '52px',
      lineHeight: 'var(--leading-display)',
      letterSpacing: 'var(--track-headline-caps)',
      textTransform: 'uppercase',
      color: 'var(--gold-light)'
    }
  }, "Upstage", /*#__PURE__*/React.createElement("br", null), "your age")), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '22px 0'
    }
  }, /*#__PURE__*/React.createElement(Rule, {
    tone: "goldLight",
    width: "96px"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(HexPhoto, {
    src: "../../assets/photos/hex-redlight-suite.png",
    width: "164px",
    temperature: "warm"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '14px'
    }
  }, /*#__PURE__*/React.createElement(HexPhoto, {
    src: "../../assets/photos/hex-hyperbaric-chamber.png",
    width: "120px"
  }), /*#__PURE__*/React.createElement(HexPhoto, {
    src: "../../assets/photos/hex-hydrafacial.png",
    width: "120px"
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '24px 0 0',
      textAlign: 'center',
      font: 'var(--type-body)',
      color: 'var(--white)',
      maxWidth: '320px'
    }
  }, "Aesthetics, hormone therapy, medical weight loss and recovery \u2014 under one roof, with one team reading all of it together."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '16px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(ScriptAccent, {
    tone: "goldLight",
    size: "46px"
  }, "feel good again")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: '14px'
    }
  }), /*#__PURE__*/React.createElement(GradientBar, {
    minHeight: "80px",
    padding: "14px 22px",
    style: {
      marginBottom: '16px'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "onDark",
    wide: true,
    size: "sm"
  }, "Ask the front desk"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-offer)',
      fontWeight: 'var(--weight-bold)',
      fontSize: '24px',
      lineHeight: 1.1,
      marginTop: '6px'
    }
  }, "RECEIVE $50 OFF", /*#__PURE__*/React.createElement("br", null), "YOUR FIRST TREATMENT")), /*#__PURE__*/React.createElement(Button, {
    variant: "onLight",
    size: "sm"
  }, "Details")), /*#__PURE__*/React.createElement(LocationBlock, {
    market: "Green Hills, TN",
    tone: "onDark",
    size: "12px"
  }), /*#__PURE__*/React.createElement(StripeLadder, {
    thickness: "26px",
    style: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0
    }
  }));
}
Object.assign(window, {
  Signage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/print-collateral/Signage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/FeedTiles.jsx
try { (() => {
const NS = window.SerotoninCentersDesignSystem_e6be59;
const S = 1080;
function OfferTile() {
  const {
    Logo,
    Eyebrow,
    ScriptAccent,
    Rule,
    PatternGround,
    StripeLadder,
    LocationBlock
  } = NS;
  return /*#__PURE__*/React.createElement(PatternGround, {
    ground: "light",
    style: {
      position: 'relative',
      width: S + 'px',
      height: S + 'px',
      padding: '96px 88px 118px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "horizontal",
    width: "340px"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '62px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    wide: true
  }, "Medical weight loss programs")), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '22px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '92px',
      lineHeight: 'var(--leading-display)',
      letterSpacing: 'var(--track-headline-caps-tight)',
      textTransform: 'uppercase',
      color: 'var(--gold-deep)'
    }
  }, "Lose up to", /*#__PURE__*/React.createElement("br", null), "15% of your", /*#__PURE__*/React.createElement("br", null), "body weight"), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '34px 0'
    }
  }, /*#__PURE__*/React.createElement(Rule, {
    width: "160px",
    thickness: "2px"
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      fontSize: '28px',
      lineHeight: 1.45,
      maxWidth: '620px'
    }
  }, "Personalized programs, GLP-1 and nutritional guidance, and a dedicated health coach the whole way."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '30px'
    }
  }, /*#__PURE__*/React.createElement(ScriptAccent, {
    size: "84px"
  }, "start today")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(LocationBlock, {
    market: "Charleston, SC",
    size: "22px"
  }), /*#__PURE__*/React.createElement(StripeLadder, {
    orientation: "horizontal",
    thickness: "46px",
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0
    }
  }));
}
function BenefitsTile() {
  const {
    Logo,
    Eyebrow,
    ScriptAccent,
    PatternGround,
    HexIcon
  } = NS;
  const items = ['Deep cleansing and exfoliation', 'Hydration', 'Improved skin tone and texture', 'Immediate and long-lasting results'];
  return /*#__PURE__*/React.createElement(PatternGround, {
    ground: "light",
    style: {
      width: S + 'px',
      height: S + 'px',
      padding: '92px 96px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(ScriptAccent, {
    tone: "goldDeep",
    size: "70px"
  }, "benefits of"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '4px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '96px',
      lineHeight: 1,
      letterSpacing: 'var(--track-headline-caps)',
      textTransform: 'uppercase',
      color: 'var(--gold-deep)'
    }
  }, "Hydrafacial")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '70px',
      display: 'flex',
      flexDirection: 'column',
      gap: '26px'
    }
  }, items.map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '26px',
      border: '2px solid var(--gold-primary)',
      padding: '24px 30px',
      background: 'rgba(255,255,255,.72)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gold-primary)',
      fontSize: '40px',
      fontWeight: 700,
      lineHeight: 1
    }
  }, "\u2713"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body)',
      fontSize: '30px'
    }
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    wide: true
  }, "Book at your nearest center"), /*#__PURE__*/React.createElement(Logo, {
    lockup: "horizontal",
    width: "300px"
  })));
}
function TestimonialTile() {
  const {
    Logo,
    Eyebrow,
    PatternGround,
    Rule
  } = NS;
  return /*#__PURE__*/React.createElement(PatternGround, {
    ground: "dark",
    style: {
      width: S + 'px',
      height: S + 'px',
      padding: '100px 96px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "symbol",
    width: "130px"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '40px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "goldLight",
    wide: true
  }, "#TestimonialTuesday")), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '46px 0'
    }
  }, /*#__PURE__*/React.createElement(Rule, {
    tone: "goldLight",
    width: "120px"
  })), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '46px',
      lineHeight: 1.35,
      color: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gold-light)'
    }
  }, "\u201C"), "The staff is kind and knowledgeable, and it is such a calm, relaxing environment. My provider was a dream \u2014 gentle and so educational. Run, don\u2019t walk.", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gold-light)'
    }
  }, "\u201D")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '48px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "goldLight",
    size: "sm",
    wide: true
  }, "\u2014 Jade T. \xB7 Winter Park, FL")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Logo, {
    lockup: "horizontal",
    reverse: true,
    width: "300px"
  }));
}
function StoryTile() {
  const {
    Logo,
    Eyebrow,
    Button,
    ScriptAccent,
    StripeLadder,
    PriceBand
  } = NS;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '1080px',
      height: '1920px',
      background: 'var(--black)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(StripeLadder, {
    orientation: "horizontal",
    thickness: "54px",
    style: {
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '70px 88px 0',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    lockup: "vertical",
    reverse: true,
    width: "300px"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      marginTop: '56px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/couple-outdoor-warm-landscape.png",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--scrim-bottom)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      padding: '0 88px 70px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "onDark",
    wide: true
  }, "SeroVitals 360"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '22px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-light)',
      fontSize: '104px',
      lineHeight: 'var(--leading-display)',
      letterSpacing: 'var(--track-headline-caps-tight)',
      textTransform: 'uppercase',
      color: 'var(--gold-light)'
    }
  }, "Get your", /*#__PURE__*/React.createElement("br", null), "summer", /*#__PURE__*/React.createElement("br", null), "body now"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '26px'
    }
  }, /*#__PURE__*/React.createElement(ScriptAccent, {
    tone: "goldLight",
    size: "96px"
  }, "and keep it")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '54px 88px 96px',
      display: 'flex',
      flexDirection: 'column',
      gap: '40px'
    }
  }, /*#__PURE__*/React.createElement(PriceBand, {
    was: "$395",
    price: "$195",
    terms: "through 10/31",
    priceSize: "96px",
    padding: "30px 40px"
  }), /*#__PURE__*/React.createElement(Button, {
    block: true,
    size: "lg",
    showArrow: true,
    style: {
      minHeight: '112px',
      fontSize: '28px'
    }
  }, "Swipe up to book")));
}
Object.assign(window, {
  OfferTile,
  BenefitsTile,
  TestimonialTile,
  StoryTile
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/FeedTiles.jsx", error: String((e && e.message) || e) }); }

__ds_ns.GradientBar = __ds_scope.GradientBar;

__ds_ns.HEX_ICONS = __ds_scope.HEX_ICONS;

__ds_ns.HexIcon = __ds_scope.HexIcon;

__ds_ns.HexPhoto = __ds_scope.HexPhoto;

__ds_ns.PARTNER_KEYS = __ds_scope.PARTNER_KEYS;

__ds_ns.PartnerStrip = __ds_scope.PartnerStrip;

__ds_ns.PatternGround = __ds_scope.PatternGround;

__ds_ns.StripeLadder = __ds_scope.StripeLadder;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Disclaimer = __ds_scope.Disclaimer;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Rule = __ds_scope.Rule;

__ds_ns.ScriptAccent = __ds_scope.ScriptAccent;

__ds_ns.CampaignCard = __ds_scope.CampaignCard;

__ds_ns.EventBand = __ds_scope.EventBand;

__ds_ns.CENTERS = __ds_scope.CENTERS;

__ds_ns.LocationBlock = __ds_scope.LocationBlock;

__ds_ns.PriceBand = __ds_scope.PriceBand;

__ds_ns.ServicesBar = __ds_scope.ServicesBar;

})();
