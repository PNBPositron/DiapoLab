import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { u as useEditor, a9 as embedProvider, U as UI_STYLE_THEMES, K as KEYFRAME_EASINGS, V as DEFAULT_FILTERS, T as TABLE_STYLE_RECIPES, k as isSafeBrowserUrl } from "./router-Bt8mFCgD.mjs";
import { Q as QRCodeSVG } from "../_libs/qrcode.react.mjs";
import { s as supabase } from "./client-D5gVHxz6.mjs";
import { V as Volume2, cv as ChartColumnBig, cw as ChartNoAxesCombined, as as ChartPie, aq as ChartLine, cx as ZoomOut, cp as ZoomIn, bY as Zap, ao as X, cy as Wrench, b3 as Workflow, cz as Wind, cA as Wifi, cB as Waypoints, cc as Waves, cC as Watch, cD as Wand, cE as WalletCards, cF as Volleyball, bb as Video, aU as Users, cG as UserPlus, cH as UserCheck, g as User, U as Upload, cI as Umbrella, cJ as Twitter, cm as Tv, cK as Truck, cL as Trees, a6 as Trash2, cM as TrainFront, cN as ToolCase, cO as ToggleLeft, be as Timer, cP as Ticket, cQ as ThumbsUp, cR as Terminal, cS as Tent, cT as Telescope, cU as Tag, cV as Tablet, cW as Table2, cX as SunMoon, p as Sun, cY as Store, a$ as Star, cZ as Stamp, c_ as SquareStack, c$ as SquareDashedKanban, aV as Sparkles, d0 as Snowflake, y as SlidersHorizontal, d1 as Sigma, d2 as ShoppingCart, d3 as Shirt, S as ShieldCheck, d4 as Shield, h as Share2, i as Settings, d5 as Server, d6 as SendHorizontal, d7 as Send, d as Search, d8 as ScanSearch, cn as ScanLine, aQ as Scale, f as Save, d9 as Sailboat, da as Route, cd as Rocket, b5 as RefreshCw, db as Recycle, dc as Receipt, dd as Radar, aZ as Quote, b9 as QrCode, aK as Puzzle, de as Printer, df as Popcorn, cq as Pointer, dg as Podcast, r as Plus, P as Play, dh as Sprout, di as Plane, dj as Pin, dk as PiggyBank, dl as Phone, cr as PenTool, dm as Pen, dn as PawPrint, cs as Pause, dp as Paperclip, dq as PanelsTopLeft, dr as PanelLeftOpen, by as PanelLeft, n as Palette, ds as Paintbrush, dt as PackageCheck, du as Package, cf as Orbit, dv as Navigation, bc as Music, dw as Mouse, M as Moon, aD as MonitorPlay, a4 as Monitor, q as Minus, b4 as Milestone, dx as Microscope, dy as Mic, dz as MessagesSquare, bs as MessageSquare, dA as MessageCircleMore, dB as MessageCircle, dC as Menu, dD as Megaphone, dE as Medal, b8 as MapPin, dF as Map$1, dG as Mail, s as Magnet, aO as LogOut, bv as LogIn, a2 as LockOpen, a3 as Lock, dH as Locate, dI as ListTree, bj as ListChecks, av as List, aw as Link2, dJ as Link, dK as Lightbulb, dL as Leaf, c4 as LayoutDashboard, dM as LayoutPanelLeft, m as Layers, dN as Laptop, dO as Keyboard, dP as Key, dQ as Kanban, dR as Info, dS as Infinity, dT as Inbox, I as Image, dU as Hourglass, H as House, v as History, dV as Highlighter, bZ as Heart, dW as Headphones, aY as Hash, dX as Hand, dY as Hammer, dZ as Guitar, d_ as Grid2x2, aR as Earth, bI as Globe, d$ as Gift, e0 as Ghost, bi as Gauge, bL as FolderOpen, bW as FolderGit2, o as Folder, e1 as Flower2, e2 as Flame, e3 as Flag, e4 as Fish, b2 as Funnel, aa as FileText, F as FilePlus, e5 as FileCheck, e6 as FileChartColumn, e7 as File, e8 as Feather, ab as EyeOff, ae as Eye, aL as ExternalLink, e9 as Ellipsis, bE as Pencil, ea as Dumbbell, D as Download, eb as DollarSign, ec as Disc3, ed as Diamond, ee as Database, ef as Crown, eg as Croissant, bk as CreditCard, eh as Cpu, E as Copy, ei as Cookie, ej as Contact, ek as Compass, bl as Command, el as Combine, c1 as Columns3, em as Cog, en as Coffee, c3 as CodeXml, eo as Code, ep as CloudDownload, eq as CloudSun, er as CloudCog, es as Cloud, bM as Clock3, bd as Clock, et as Clipboard, c0 as Clapperboard, eu as CircleX, b as CircleCheck, aC as TriangleAlert, ev as CircleAlert, ew as CircleUserRound, ex as CircleQuestionMark, ey as CircleDashed, at as Circle, _ as ChevronUp, ad as ChevronRight, ac as ChevronLeft, C as ChevronDown, ez as Cherry, eA as CheckCheck, aE as Check, eB as Car, ba as Camera, eC as CalendarCheck, eD as Calendar, eE as Cake, eF as Bus, eG as Building2, bX as Bug, eH as Briefcase, eI as Brain, bN as Box, B as BookOpen, eJ as BookMarked, bD as Bookmark, eK as Bluetooth, bm as Blocks, eL as Bird, eM as Bike, bw as Bell, eN as Battery, c5 as Ban, eO as BadgeCheck, eP as BadgeAlert, eQ as Award, eR as AtSign, eS as Atom, eT as Asterisk, al as ArrowUp, aH as ArrowRight, A as ArrowLeft, am as ArrowDown, eU as Archive, eV as Apple, eW as Anchor, Y as AlignEndHorizontal, Q as AlignStartHorizontal, X as AlignCenterHorizontal, eX as Airplay, eY as Activity, aB as Accessibility, a5 as MonitorOff, x as VolumeX } from "../_libs/lucide-react.mjs";
const EVENODD_SHAPES = [
  "frame_cut",
  "ring",
  "hex_ring",
  "angular_frame",
  "tag_badge"
];
const STROKE_ONLY_SHAPES = [
  "circuit",
  "cyber_frame",
  "scanner",
  "corner_bracket"
];
function dotGridPath(cols = 6, rows = 5, r = 3.2) {
  const parts = [];
  const stepX = 100 / (cols + 1);
  const stepY = 100 / (rows + 1);
  for (let i = 1; i <= cols; i++) {
    for (let j = 1; j <= rows; j++) {
      const cx = i * stepX;
      const cy = j * stepY;
      parts.push(`M${cx - r} ${cy} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0`);
    }
  }
  return parts.join(" ");
}
function dottedTrianglePath(perSide = 7, r = 3) {
  const pts = [
    [50, 6],
    [95, 92],
    [5, 92]
  ];
  const parts = [];
  for (let s = 0; s < 3; s++) {
    const [x1, y1] = pts[s];
    const [x2, y2] = pts[(s + 1) % 3];
    for (let i = 0; i < perSide; i++) {
      const t = i / perSide;
      const cx = x1 + (x2 - x1) * t;
      const cy = y1 + (y2 - y1) * t;
      parts.push(`M${cx - r} ${cy} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0`);
    }
  }
  return parts.join(" ");
}
function radialStarPath(points, rOuter = 47, rInner = 29, rounded = false) {
  const step = Math.PI / points;
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = i * step - Math.PI / 2;
    pts.push([+(50 + Math.cos(a) * r).toFixed(2), +(50 + Math.sin(a) * r).toFixed(2)]);
  }
  if (!rounded) {
    return `M${pts.map((p) => `${p[0]} ${p[1]}`).join(" L")} Z`;
  }
  const mid = (a, b) => [
    +((a[0] + b[0]) / 2).toFixed(2),
    +((a[1] + b[1]) / 2).toFixed(2)
  ];
  const start = mid(pts[pts.length - 1], pts[0]);
  const segs = [`M${start[0]} ${start[1]}`];
  for (let i = 0; i < pts.length; i++) {
    const next = pts[(i + 1) % pts.length];
    const m = mid(pts[i], next);
    segs.push(`Q${pts[i][0]} ${pts[i][1]} ${m[0]} ${m[1]}`);
  }
  segs.push("Z");
  return segs.join(" ");
}
function flowerPath(petals = 6, rOuter = 46, rInner = 20) {
  const parts = [];
  const step = Math.PI * 2 / petals;
  for (let i = 0; i < petals; i++) {
    const a0 = i * step - Math.PI / 2 - step * 0.42;
    const aMid = i * step - Math.PI / 2;
    const a1 = i * step - Math.PI / 2 + step * 0.42;
    const sx = +(50 + Math.cos(a0) * rInner).toFixed(2);
    const sy = +(50 + Math.sin(a0) * rInner).toFixed(2);
    const ex = +(50 + Math.cos(a1) * rInner).toFixed(2);
    const ey = +(50 + Math.sin(a1) * rInner).toFixed(2);
    const cx1 = +(50 + Math.cos(aMid - step * 0.28) * (rOuter * 1.12)).toFixed(2);
    const cy1 = +(50 + Math.sin(aMid - step * 0.28) * (rOuter * 1.12)).toFixed(2);
    const cx2 = +(50 + Math.cos(aMid + step * 0.28) * (rOuter * 1.12)).toFixed(2);
    const cy2 = +(50 + Math.sin(aMid + step * 0.28) * (rOuter * 1.12)).toFixed(2);
    if (i === 0) parts.push(`M${sx} ${sy}`);
    else parts.push(`L${sx} ${sy}`);
    parts.push(`C${cx1} ${cy1}, ${cx2} ${cy2}, ${ex} ${ey}`);
  }
  parts.push("Z");
  return parts.join(" ");
}
const SEAL_PATH = radialStarPath(12, 47, 36, true);
const SUNBURST_PATH = radialStarPath(12, 47, 25, false);
const FLOWER_PATH = flowerPath(6, 46, 18);
function pathFor(kind) {
  switch (kind) {
    case "rounded_rect":
      return "M18 8 H82 A14 14 0 0 1 96 22 V78 A14 14 0 0 1 82 92 H18 A14 14 0 0 1 4 78 V22 A14 14 0 0 1 18 8 Z";
    case "squircle":
      return "M50 4 C82 4 96 18 96 50 C96 82 82 96 50 96 C18 96 4 82 4 50 C4 18 18 4 50 4 Z";
    case "right_triangle":
      return "M6 6 L94 94 H6 Z";
    case "arch":
      return "M12 94 V46 A38 38 0 0 1 88 46 V94 Z";
    case "burst4":
      return "M50 4 L63 37 L96 50 L63 63 L50 96 L37 63 L4 50 L37 37 Z";
    case "arrow_left":
      return "M94 34 H44 V10 L6 50 L44 90 V66 H94 Z";
    case "arrow_up":
      return "M50 6 L90 44 H66 V94 H34 V44 H10 Z";
    case "arrow_down":
      return "M34 6 H66 V56 H90 L50 94 L10 56 H34 Z";
    case "double_arrow":
      return "M6 50 L32 20 V37 H68 V20 L94 50 L68 80 V63 H32 V80 Z";
    case "process_step":
      return "M6 16 H74 L94 50 L74 84 H6 L26 50 Z";
    case "curved_arrow":
      return "M14 82 C14 40 40 26 68 26 V10 L94 34 L68 58 V42 C48 42 32 50 32 82 Z";
    case "thought_bubble":
      return "M24 66 C10 66 6 54 14 44 C8 32 18 18 34 20 C40 8 62 8 68 20 C84 18 94 32 86 44 C94 56 84 66 70 66 Z M27 72 A6 6 0 1 0 27 84 A6 6 0 1 0 27 72 Z M14 86 A4 4 0 1 0 14 94 A4 4 0 1 0 14 86 Z";
    case "tag_badge":
      return "M8 22 H64 L94 50 L64 78 H8 Z M23 44 A6 6 0 1 1 23 56 A6 6 0 1 1 23 44 Z";
    case "curly_brace":
      return "M64 6 C47 6 40 15 40 30 V39 C40 45 34 49 24 50 C34 51 40 55 40 61 V70 C40 85 47 94 64 94 H72 V84 H64 C55 84 52 79 52 69 V58 C52 53 48 51 43 50 C48 49 52 47 52 42 V31 C52 21 55 16 64 16 H72 V6 Z";
    case "seal":
      return SEAL_PATH;
    case "sunburst":
      return SUNBURST_PATH;
    case "clover":
      return "M50 50 C30 34 30 8 50 8 C70 8 70 34 50 50 C66 30 92 30 92 50 C92 70 66 70 50 50 C70 66 70 92 50 92 C30 92 30 66 50 50 C34 70 8 70 8 50 C8 30 34 30 50 50 Z";
    case "banner_fold":
      return "M8 22 H92 L79 50 L92 78 H8 L21 50 Z";
    case "frame_cut":
      return "M3 3 H70 L97 30 V97 H30 L3 70 Z M12 12 L12 66 L34 88 L88 88 L88 34 L66 12 Z";
    case "diagonal_stripes":
      return "M0 32 L32 0 H54 L0 54 Z M0 74 L74 0 H94 L0 94 Z M26 100 L100 26 V46 L46 100 Z M70 100 L100 70 V88 L88 100 Z";
    case "dot_grid":
      return dotGridPath();
    case "dotted_triangle":
      return dottedTrianglePath();
    case "accent_slash":
      return "M56 3 H80 L32 97 H8 Z M88 3 H99 L74 52 H63 Z";
    case "heart":
      return "M50 88 C 18 66, 6 44, 18 26 C 28 12, 44 14, 50 28 C 56 14, 72 12, 82 26 C 94 44, 82 66, 50 88 Z";
    case "diamond":
      return "M50 4 L 96 50 L 50 96 L 4 50 Z";
    case "hexagon":
      return "M25 6 L 75 6 L 96 50 L 75 94 L 25 94 L 4 50 Z";
    case "holographic_grid":
      return "M4 4 H96 V96 H4 Z M4 28 H96 M4 52 H96 M4 76 H96 M28 4 V96 M52 4 V96 M76 4 V96";
    case "glitch":
      return "M6 12 H72 L60 30 H94 L78 52 H44 L58 68 H8 L22 44 H6 Z";
    case "honeycomb":
      return "M25 5 H75 L97 50 L75 95 H25 L3 50 Z M25 5 V95 M75 5 V95 M3 50 H97";
    case "circuit":
      return "M6 20 H30 L40 30 H62 L72 20 H94 M6 50 H26 L36 40 H64 L74 50 H94 M6 80 H30 L40 70 H62 L72 80 H94 M20 6 V20 M80 6 V20 M20 80 V94 M80 80 V94 M50 30 V70";
    case "cyber_frame":
      return "M6 30 V6 H34 M66 6 H94 V30 M94 70 V94 H66 M34 94 H6 V70 M18 18 H38 L44 12 H82 V38 M82 62 V82 H62 L56 88 H18 V62";
    case "data_shard":
      return "M48 3 L90 26 L72 48 L94 70 L54 97 L8 72 L28 51 L12 28 Z M48 3 L54 97 M12 28 L90 26 M28 51 L72 48";
    case "tech_chevron":
      return "M6 18 L36 50 L6 82 L26 82 L56 50 L26 18 Z M44 18 L74 50 L44 82 L64 82 L94 50 L64 18 Z";
    case "scanner":
      return "M10 28 V10 H32 M68 10 H90 V28 M90 72 V90 H68 M32 90 H10 V72 M18 50 H82 M26 40 H74 M34 60 H66";
    case "ring":
      return "M50 5 A45 45 0 1 1 50 95 A45 45 0 1 1 50 5 M50 22 A28 28 0 1 0 50 78 A28 28 0 1 0 50 22";
    case "hex_ring":
      return "M25 7 H75 L97 50 L75 93 H25 L3 50 Z M32 25 H68 L81 50 L68 75 H32 L19 50 Z";
    case "angular_frame":
      return "M4 28 L28 4 H72 L96 28 V72 L72 96 H28 L4 72 Z M16 34 L34 16 H66 L84 34 V66 L66 84 H34 L16 66 Z";
    case "corner_bracket":
      return "M8 36 V8 H36 M64 8 H92 V36 M92 64 V92 H64 M36 92 H8 V64 M18 42 V18 H42 M58 18 H82 V42 M82 58 V82 H58 M42 82 H18 V58";
    case "pentagon":
      return "M50 4 L 96 38 L 78 94 L 22 94 L 4 38 Z";
    case "parallelogram":
      return "M22 8 L 96 8 L 78 92 L 4 92 Z";
    case "trapezoid":
      return "M22 8 L 78 8 L 96 92 L 4 92 Z";
    case "cross":
      return "M38 4 L62 4 L62 38 L96 38 L96 62 L62 62 L62 96 L38 96 L38 62 L4 62 L4 38 L38 38 Z";
    case "lightning":
      return "M58 4 L 18 56 L 44 56 L 36 96 L 82 40 L 54 40 L 64 4 Z";
    case "cloud":
      return "M22 72 C 4 72, 4 46, 22 46 C 22 28, 48 22, 54 38 C 64 26, 84 32, 84 50 C 96 50, 96 72, 84 72 Z";
    case "speech":
      return "M14 12 H86 A10 10 0 0 1 96 22 V60 A10 10 0 0 1 86 70 H46 L24 90 L28 70 H14 A10 10 0 0 1 4 60 V22 A10 10 0 0 1 14 12 Z";
    case "octagon":
      return "M33 3 H67 L97 33 V67 L67 97 H33 L3 67 V33 Z";
    case "capsule":
      return "M25 3 H75 A47 47 0 0 1 75 97 H25 A47 47 0 0 1 25 3 Z";
    case "semicircle":
      return "M5 92 A45 45 0 0 1 95 92 Z";
    case "quarter_circle":
      return "M5 95 H95 A90 90 0 0 0 5 5 Z";
    case "chevron":
      return "M6 8 L50 50 L6 92 L26 92 L70 50 L26 8 Z";
    case "starburst":
      return "M50 3 L62.2 20.4 L83.2 16.8 L79.6 37.8 L97 50 L79.6 62.2 L83.2 83.2 L62.2 79.6 L50 97 L37.8 79.6 L16.8 83.2 L20.4 62.2 L3 50 L20.4 37.8 L16.8 16.8 L37.8 20.4 Z";
    case "flower":
      return FLOWER_PATH;
    case "gear":
      return "M86 50 L84.4 60.6 L94.3 68.4 L87 80.6 L75.5 75.5 L66.8 81.8 L68.4 94.3 L54.5 97.8 L50 86 L39.4 84.4 L31.6 94.3 L19.4 87 L24.5 75.5 L18.2 66.8 L5.7 68.4 L2.2 54.5 L14 50 L15.6 39.4 L5.7 31.6 L13 19.4 L24.5 24.5 L33.2 18.2 L31.6 5.7 L45.5 2.2 L50 14 L60.6 15.6 L68.4 5.7 L80.6 13 L75.5 24.5 L81.8 33.2 L94.3 31.6 L97.8 45.5 Z";
    case "shield":
      return "M50 4 L92 18 V52 C92 76 72 90 50 96 C28 90 8 76 8 52 V18 Z";
    case "drop":
      return "M50 4 C50 4 88 46 88 66 A38 38 0 0 1 12 66 C12 46 50 4 50 4 Z";
    case "pin":
      return "M50 4 C28 4 12 20 12 42 C12 66 50 96 50 96 C50 96 88 66 88 42 C88 20 72 4 50 4 Z";
    case "flag":
      return "M18 4 H82 L68 26 L82 48 H18 Z";
    case "ticket":
      return "M8 25 H92 V42 A8 8 0 0 0 92 58 V75 H8 V58 A8 8 0 0 0 8 42 Z";
    case "bookmark":
      return "M25 4 H75 V96 L50 74 L25 96 Z";
    case "blob":
      return "M37 6 C62 -2 92 16 94 42 C96 66 78 92 52 95 C26 98 6 80 5 54 C4 30 14 12 37 6 Z";
    case "moon":
      return "M62 6 A44 44 0 1 0 62 94 A36 36 0 1 1 62 6 Z";
    case "wave":
      return "M4 62 C22 38 40 38 50 50 C60 62 78 62 96 38 V96 H4 Z";
    case "leaf":
      return "M8 92 C8 40 40 8 92 8 C92 60 60 92 8 92 Z";
    case "ribbon":
      return "M8 14 H92 L76 50 L92 86 H8 L24 50 Z";
    case "sparkle4":
      return "M50 2 C55 30 70 45 98 50 C70 55 55 70 50 98 C45 70 30 55 2 50 C30 45 45 30 50 2 Z";
    case "confetti":
      return "M18 10 H32 V18 H18 Z M58 4 A7 7 0 1 0 58.1 4 Z M76 38 H90 V46 H76 Z M28 58 A6 6 0 1 0 28.1 58 Z M60 76 H74 V84 H60 Z M10 84 H24 V92 H10 Z";
    case "crown":
      return "M8 80 V32 L30 52 L50 18 L70 52 L92 32 V80 Z";
    case "gem":
      return "M30 10 H70 L94 40 L50 94 L6 40 Z";
    case "rocket":
      return "M50 2 C66 18 72 44 66 66 L80 86 L60 78 L54 94 H46 L40 78 L20 86 L34 66 C28 44 34 18 50 2 Z";
    case "balloon":
      return "M50 2 C70 2 84 18 84 38 C84 58 66 70 55 73 L59 98 H41 L45 73 C34 70 16 58 16 38 C16 18 30 2 50 2 Z";
    case "rainbow":
      return "M50 16 A46 46 0 0 1 96 62 H78 A28 28 0 0 0 22 62 H4 A46 46 0 0 1 50 16 Z";
    default:
      return null;
  }
}
function ShapeRender({
  element,
  fillOverride
}) {
  const { shape, fill, stroke, strokeWidth, width, height, gradient, cornerRadius, imageOverlay } = element;
  const gradId = `g-${element.id}`;
  const imageId = `image-${element.id}`;
  const fillRef = fillOverride ?? (imageOverlay ? `url(#${imageId})` : gradient ? `url(#${gradId})` : fill);
  const defs = fillOverride ? null : gradient || imageOverlay ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("defs", { children: [
    imageOverlay && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("pattern", { id: imageId, patternUnits: "objectBoundingBox", width: "1", height: "1", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "image",
      {
        href: imageOverlay,
        x: "0",
        y: "0",
        width: "100%",
        height: "100%",
        preserveAspectRatio: "xMidYMid slice"
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
        lineNumber: 280,
        columnNumber: 11
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
      lineNumber: 279,
      columnNumber: 9
    }, this),
    gradient && ((gradient.type ?? "linear") === "radial" ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("radialGradient", { id: gradId, gradientUnits: "objectBoundingBox", cx: "0.5", cy: "0.5", r: "0.75", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("stop", { offset: "0%", stopColor: gradient.from }, void 0, false, {
        fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
        lineNumber: 293,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("stop", { offset: "100%", stopColor: gradient.to }, void 0, false, {
        fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
        lineNumber: 294,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
      lineNumber: 292,
      columnNumber: 11
    }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "linearGradient",
      {
        id: gradId,
        gradientUnits: "objectBoundingBox",
        x1: "0",
        y1: "0",
        x2: Math.cos(gradient.angle * Math.PI / 180),
        y2: Math.sin(gradient.angle * Math.PI / 180),
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("stop", { offset: "0%", stopColor: gradient.from }, void 0, false, {
            fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
            lineNumber: 305,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("stop", { offset: "100%", stopColor: gradient.to }, void 0, false, {
            fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
            lineNumber: 306,
            columnNumber: 13
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
        lineNumber: 297,
        columnNumber: 11
      },
      this
    ))
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
    lineNumber: 277,
    columnNumber: 5
  }, this) : null;
  const dash = element.strokeStyle === "dashed" ? `${Math.max(6, strokeWidth * 3)} ${Math.max(4, strokeWidth * 2)}` : element.strokeStyle === "dotted" ? `0.1 ${Math.max(4, strokeWidth * 2.2)}` : void 0;
  const common = {
    width: "100%",
    height: "100%",
    viewBox: `0 0 ${width} ${height}`,
    preserveAspectRatio: "none",
    strokeDasharray: dash,
    strokeLinecap: element.strokeStyle === "dotted" ? "round" : void 0,
    style: { opacity: element.opacity ?? 1 }
  };
  if (shape === "rect") {
    const r = Math.max(0, cornerRadius ?? 0);
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { ...common, children: [
      defs,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "rect",
        {
          x: strokeWidth / 2,
          y: strokeWidth / 2,
          width: width - strokeWidth,
          height: height - strokeWidth,
          rx: r,
          ry: r,
          fill: fillRef,
          stroke,
          strokeWidth
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
          lineNumber: 331,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
      lineNumber: 329,
      columnNumber: 7
    }, this);
  }
  if (shape === "circle") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { ...common, children: [
      defs,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "ellipse",
        {
          cx: width / 2,
          cy: height / 2,
          rx: width / 2 - strokeWidth / 2,
          ry: height / 2 - strokeWidth / 2,
          fill: fillRef,
          stroke,
          strokeWidth
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
          lineNumber: 349,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
      lineNumber: 347,
      columnNumber: 7
    }, this);
  }
  if (shape === "triangle") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { ...common, children: [
      defs,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "polygon",
        {
          points: `${width / 2},${strokeWidth} ${width - strokeWidth},${height - strokeWidth} ${strokeWidth},${height - strokeWidth}`,
          fill: fillRef,
          stroke,
          strokeWidth,
          strokeLinejoin: "miter"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
          lineNumber: 365,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
      lineNumber: 363,
      columnNumber: 7
    }, this);
  }
  if (shape === "star") {
    const cx = width / 2, cy = height / 2;
    const rO = Math.min(width, height) / 2 - strokeWidth;
    const rI = rO * 0.45;
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? rO : rI;
      const a = Math.PI / 5 * i - Math.PI / 2;
      pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
    }
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { ...common, children: [
      defs,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "polygon",
        {
          points: pts.join(" "),
          fill: fillRef,
          stroke,
          strokeWidth,
          strokeLinejoin: "miter"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
          lineNumber: 389,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
      lineNumber: 387,
      columnNumber: 7
    }, this);
  }
  if (shape === "arrow") {
    const h = height;
    const w = width;
    const tail = h * 0.3;
    const headW = w * 0.35;
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { ...common, children: [
      defs,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "polygon",
        {
          points: `${strokeWidth},${h / 2 - tail / 2} ${w - headW},${h / 2 - tail / 2} ${w - headW},${strokeWidth} ${w - strokeWidth},${h / 2} ${w - headW},${h - strokeWidth} ${w - headW},${h / 2 + tail / 2} ${strokeWidth},${h / 2 + tail / 2}`,
          fill: fillRef,
          stroke,
          strokeWidth,
          strokeLinejoin: "miter"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
          lineNumber: 407,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
      lineNumber: 405,
      columnNumber: 7
    }, this);
  }
  const d = pathFor(shape);
  if (d) {
    const strokeOnly = STROKE_ONLY_SHAPES.includes(shape);
    const isRounded = strokeOnly || shape === "rounded_rect" || shape === "squircle" || shape === "speech" || shape === "thought_bubble" || shape === "cloud" || shape === "flower" || shape === "clover" || shape === "seal" || shape === "blob" || shape === "drop" || shape === "heart" || shape === "wave";
    const resolvedStroke = strokeOnly && (stroke === "transparent" || strokeWidth <= 0) ? fillRef === "transparent" ? "#2563eb" : fillRef : stroke;
    const resolvedStrokeWidth = strokeOnly && (stroke === "transparent" || strokeWidth <= 0) ? 4 : strokeWidth / 2;
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        strokeDasharray: dash,
        style: { opacity: element.opacity ?? 1 },
        children: [
          defs,
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "path",
            {
              d,
              fillRule: !strokeOnly && EVENODD_SHAPES.includes(shape) ? "evenodd" : void 0,
              fill: strokeOnly ? "none" : fillRef,
              stroke: resolvedStroke,
              strokeWidth: resolvedStrokeWidth,
              strokeLinecap: isRounded ? "round" : void 0,
              strokeLinejoin: isRounded ? "round" : "miter"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
              lineNumber: 452,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/ShapeRender.tsx",
        lineNumber: 443,
        columnNumber: 7
      },
      this
    );
  }
  return null;
}
function stopEv(e) {
  e.stopPropagation();
}
function interactiveHandlers(interactive, onActivate) {
  if (!interactive) return {};
  return {
    onMouseDown: stopEv,
    onPointerDown: stopEv,
    onClick: (e) => {
      e.stopPropagation();
      onActivate?.();
    }
  };
}
function WidgetControl({
  interactive,
  style,
  onActivate,
  onMouseEnter,
  onMouseLeave,
  children
}) {
  if (!interactive) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style, children }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 64,
      columnNumber: 12
    }, this);
  }
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "button",
    {
      type: "button",
      style,
      onMouseEnter,
      onMouseLeave,
      ...interactiveHandlers(true, onActivate),
      children
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 67,
      columnNumber: 5
    },
    this
  );
}
function getTimeParts(now, tz) {
  if (!now) {
    return { hours24: 9, minutes: 41, seconds: 0, dateLabel: "Wed, Nov 25" };
  }
  const timeZone = tz !== "Local" ? tz : void 0;
  try {
    const timeFmt = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    const parts = timeFmt.formatToParts(now);
    const num = (type, fallback) => {
      const v = Number(parts.find((p) => p.type === type)?.value);
      return Number.isFinite(v) ? v : fallback;
    };
    const dateLabel = new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      month: "short",
      day: "numeric"
    }).format(now);
    return {
      hours24: num("hour", 9) % 24,
      minutes: num("minute", 41) % 60,
      seconds: num("second", 0) % 60,
      dateLabel
    };
  } catch {
    return {
      hours24: now.getHours(),
      minutes: now.getMinutes(),
      seconds: now.getSeconds(),
      dateLabel: now.toDateString().slice(0, 10)
    };
  }
}
function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}
function ClockWidget({ ctx }) {
  const {
    element,
    preview,
    interactive,
    t,
    accent,
    onAccent,
    s,
    sharp,
    softFill,
    line,
    shell,
    titleStyle,
    bodyStyle,
    xpTitleBar
  } = ctx;
  const baseMode = element.files?.[0] === "analog" ? "analog" : "digital";
  const base12h = element.files?.[1] === "12h";
  const showSeconds = element.files?.[2] !== "off";
  const tz = element.files?.[3] || "Local";
  const [modeOverride, setModeOverride] = reactExports.useState(null);
  const [use12hOverride, setUse12hOverride] = reactExports.useState(null);
  const [now, setNow] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!interactive) {
      setModeOverride(null);
      setUse12hOverride(null);
    }
  }, [interactive, baseMode, base12h]);
  reactExports.useEffect(() => {
    if (preview) return;
    setNow(/* @__PURE__ */ new Date());
    const id = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
    return () => window.clearInterval(id);
  }, [preview]);
  const mode = modeOverride ?? baseMode;
  const use12h = use12hOverride ?? base12h;
  const { hours24, minutes, seconds, dateLabel } = getTimeParts(preview ? null : now, tz);
  const period = hours24 >= 12 ? "PM" : "AM";
  const displayHour = use12h ? hours24 % 12 || 12 : hours24;
  const hourStr = use12h ? String(displayHour) : pad2(displayHour);
  const minStr = pad2(minutes);
  const secStr = pad2(seconds);
  const hourDeg = (hours24 % 12 + minutes / 60) * 30;
  const minDeg = (minutes + seconds / 60) * 6;
  const secDeg = seconds * 6;
  const pillBtn = (active) => ({
    padding: `${3 * s}px ${8 * s}px`,
    fontSize: 11 * s,
    fontWeight: 700,
    borderRadius: sharp ? 0 : Math.min(8, t.radius || 6),
    border: `1px solid ${active ? accent : line}`,
    background: active ? accent : softFill,
    color: active ? onAccent : t.muted,
    cursor: interactive ? "pointer" : "default",
    pointerEvents: interactive ? "auto" : "none",
    lineHeight: 1.2
  });
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      style: {
        ...shell,
        padding: (preview ? 18 : 24) * s * (element.padScale ?? 1),
        gap: 8 * s,
        justifyContent: "space-between"
      },
      children: [
        xpTitleBar,
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8 * s
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", alignItems: "center", gap: 8 * s, minWidth: 0 }, children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    style: {
                      width: 8 * s,
                      height: 8 * s,
                      borderRadius: sharp ? 0 : "50%",
                      background: accent,
                      flexShrink: 0
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 217,
                    columnNumber: 11
                  },
                  this
                ),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    style: {
                      ...bodyStyle,
                      fontSize: 16 * s,
                      fontWeight: 700,
                      color: t.fg,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    },
                    children: element.title || "Local Time"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 226,
                    columnNumber: 11
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 216,
                columnNumber: 9
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", alignItems: "center", gap: 5 * s, flexShrink: 0 }, children: [
                interactive && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      type: "button",
                      style: pillBtn(mode === "analog"),
                      ...interactiveHandlers(
                        interactive,
                        () => setModeOverride(
                          (prev) => (prev ?? baseMode) === "analog" ? "digital" : "analog"
                        )
                      ),
                      children: mode === "analog" ? "Digital" : "Analog"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/UiRender.tsx",
                      lineNumber: 243,
                      columnNumber: 15
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      type: "button",
                      style: pillBtn(use12h),
                      ...interactiveHandlers(
                        interactive,
                        () => setUse12hOverride((prev) => !(prev ?? base12h))
                      ),
                      children: use12h ? "12h" : "24h"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/UiRender.tsx",
                      lineNumber: 254,
                      columnNumber: 15
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 242,
                  columnNumber: 13
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    style: {
                      padding: `${3 * s}px ${8 * s}px`,
                      fontSize: 11 * s,
                      fontWeight: 600,
                      borderRadius: sharp ? 0 : 999,
                      background: softFill,
                      border: `1px solid ${line}`,
                      color: t.muted
                    },
                    children: tz.includes("/") ? tz.split("/").pop()?.replace(/_/g, " ") : tz
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 265,
                    columnNumber: 11
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 240,
                columnNumber: 9
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 208,
            columnNumber: 7
          },
          this
        ),
        mode === "analog" ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16 * s,
              flex: 1,
              minHeight: 0
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "svg",
                {
                  viewBox: "0 0 120 120",
                  style: {
                    height: "100%",
                    maxHeight: 112 * s,
                    width: "auto",
                    aspectRatio: "1 / 1",
                    flexShrink: 0
                  },
                  children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("circle", { cx: "60", cy: "60", r: "55", fill: softFill, stroke: line, strokeWidth: "2.5" }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/UiRender.tsx",
                      lineNumber: 302,
                      columnNumber: 13
                    }, this),
                    Array.from({ length: 12 }, (_, i) => {
                      const angle = i * 30 * Math.PI / 180;
                      const inner = i % 3 === 0 ? 43 : 47;
                      const outer = 51;
                      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "line",
                        {
                          x1: 60 + inner * Math.sin(angle),
                          y1: 60 - inner * Math.cos(angle),
                          x2: 60 + outer * Math.sin(angle),
                          y2: 60 - outer * Math.cos(angle),
                          stroke: i % 3 === 0 ? accent : t.muted,
                          strokeWidth: i % 3 === 0 ? "2.4" : "1.4",
                          strokeLinecap: "round"
                        },
                        i,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/UiRender.tsx",
                          lineNumber: 308,
                          columnNumber: 17
                        },
                        this
                      );
                    }),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "line",
                      {
                        x1: "60",
                        y1: "60",
                        x2: "60",
                        y2: "30",
                        stroke: t.fg,
                        strokeWidth: "4.2",
                        strokeLinecap: "round",
                        transform: `rotate(${hourDeg} 60 60)`
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/UiRender.tsx",
                        lineNumber: 320,
                        columnNumber: 13
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "line",
                      {
                        x1: "60",
                        y1: "60",
                        x2: "60",
                        y2: "18",
                        stroke: t.fg,
                        strokeWidth: "2.8",
                        strokeLinecap: "round",
                        transform: `rotate(${minDeg} 60 60)`
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/UiRender.tsx",
                        lineNumber: 330,
                        columnNumber: 13
                      },
                      this
                    ),
                    showSeconds && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "line",
                      {
                        x1: "60",
                        y1: "68",
                        x2: "60",
                        y2: "15",
                        stroke: accent,
                        strokeWidth: "1.8",
                        strokeLinecap: "round",
                        transform: `rotate(${secDeg} 60 60)`
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/UiRender.tsx",
                        lineNumber: 341,
                        columnNumber: 15
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("circle", { cx: "60", cy: "60", r: "4", fill: accent }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/UiRender.tsx",
                      lineNumber: 352,
                      columnNumber: 13
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 292,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: 4 * s,
                    minWidth: 0
                  },
                  children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        style: {
                          ...titleStyle,
                          fontSize: 34 * s,
                          fontVariantNumeric: "tabular-nums",
                          lineHeight: 1
                        },
                        children: [
                          hourStr,
                          ":",
                          minStr,
                          use12h && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { fontSize: 14 * s, marginLeft: 5 * s, color: accent }, children: period }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/UiRender.tsx",
                            lineNumber: 373,
                            columnNumber: 17
                          }, this)
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/editor/UiRender.tsx",
                        lineNumber: 363,
                        columnNumber: 13
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...bodyStyle, fontSize: 14 * s }, children: dateLabel }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/UiRender.tsx",
                      lineNumber: 376,
                      columnNumber: 13
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 354,
                  columnNumber: 11
                },
                this
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 282,
            columnNumber: 9
          },
          this
        ) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "baseline",
              gap: 6 * s,
              fontVariantNumeric: "tabular-nums"
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "span",
                {
                  style: {
                    ...titleStyle,
                    fontSize: 56 * s,
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                    color: t.fg
                  },
                  children: [
                    hourStr,
                    ":",
                    minStr
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 388,
                  columnNumber: 11
                },
                this
              ),
              showSeconds && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "span",
                {
                  style: {
                    ...titleStyle,
                    fontSize: 28 * s,
                    lineHeight: 1,
                    color: accent,
                    fontWeight: 700
                  },
                  children: [
                    ":",
                    secStr
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 400,
                  columnNumber: 13
                },
                this
              ),
              use12h && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "span",
                {
                  style: {
                    marginLeft: 6 * s,
                    padding: `${3 * s}px ${8 * s}px`,
                    borderRadius: sharp ? 0 : 6 * s,
                    background: accent,
                    color: onAccent,
                    fontSize: 13 * s,
                    fontWeight: 800
                  },
                  children: period
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 413,
                  columnNumber: 13
                },
                this
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 380,
            columnNumber: 9
          },
          this
        ),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8 * s
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, fontSize: 14 * s }, children: dateLabel }, void 0, false, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 438,
                columnNumber: 9
              }, this),
              element.body && element.body !== "Live clock" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, fontSize: 13 * s, opacity: 0.85 }, children: element.body }, void 0, false, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 440,
                columnNumber: 11
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 430,
            columnNumber: 7
          },
          this
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 199,
      columnNumber: 5
    },
    this
  );
}
function TimerWidget({ ctx }) {
  const {
    element,
    preview,
    interactive,
    t,
    accent,
    onAccent,
    s,
    sharp,
    softFill,
    line,
    shell,
    titleStyle,
    bodyStyle,
    xpTitleBar
  } = ctx;
  const initialSec = Math.max(10, Math.round(element.value || 300));
  const [remaining, setRemaining] = reactExports.useState(initialSec);
  const [running, setRunning] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!interactive && !running) {
      setRemaining(initialSec);
    }
  }, [initialSec, interactive, running]);
  reactExports.useEffect(() => {
    if (!running || preview) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1e3);
    return () => window.clearInterval(id);
  }, [running, preview]);
  const hrs = Math.floor(remaining / 3600);
  const mins = Math.floor(remaining % 3600 / 60);
  const secs = remaining % 60;
  const formatted = hrs > 0 ? `${hrs}:${pad2(mins)}:${pad2(secs)}` : `${pad2(mins)}:${pad2(secs)}`;
  const pct = Math.max(0, Math.min(100, remaining / Math.max(1, initialSec) * 100));
  const ctrlBtn = (primary = false) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: `${6 * s}px ${12 * s}px`,
    fontSize: 13 * s,
    fontWeight: 700,
    borderRadius: sharp ? 0 : Math.min(10, (t.radius || 8) / 1.4),
    border: `1px solid ${primary ? accent : line}`,
    background: primary ? accent : softFill,
    color: primary ? onAccent : t.fg,
    cursor: interactive ? "pointer" : "default",
    pointerEvents: interactive ? "auto" : "none"
  });
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, justifyContent: "space-between" }, children: [
    xpTitleBar,
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, fontSize: 17 * s, fontWeight: 700, color: t.fg }, children: element.title || "Break Timer" }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 521,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              style: {
                padding: `${3 * s}px ${9 * s}px`,
                borderRadius: sharp ? 0 : 999,
                fontSize: 11 * s,
                fontWeight: 700,
                background: remaining === 0 ? accent : softFill,
                color: remaining === 0 ? onAccent : running ? accent : t.muted,
                border: `1px solid ${remaining === 0 || running ? accent : line}`
              },
              children: remaining === 0 ? "Time up" : running ? "Running" : element.files?.[0] || "Ready"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 524,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 513,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 10 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              style: {
                ...titleStyle,
                fontSize: 54 * s,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
                color: remaining === 0 ? accent : t.fg
              },
              children: formatted
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 547,
              columnNumber: 9
            },
            this
          ),
          element.body && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, fontSize: 14 * s, textAlign: "right" }, children: element.body }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 559,
            columnNumber: 11
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 539,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          height: 10 * s,
          background: softFill,
          border: `1px solid ${line}`,
          borderRadius: sharp ? 0 : 999,
          overflow: "hidden"
        },
        children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              width: `${pct}%`,
              height: "100%",
              background: accent,
              transition: "width 250ms linear"
            }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 572,
            columnNumber: 9
          },
          this
        )
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 563,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", alignItems: "center", gap: 8 * s }, children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive,
          style: ctrlBtn(true),
          onActivate: () => {
            if (remaining === 0) setRemaining(initialSec);
            setRunning((r) => !r);
          },
          children: running ? "Pause" : remaining === 0 ? "Restart" : "Start"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 583,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive,
          style: ctrlBtn(false),
          onActivate: () => {
            setRunning(false);
            setRemaining(initialSec);
          },
          children: "Reset"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 593,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive,
          style: { ...ctrlBtn(false), marginLeft: "auto" },
          onActivate: () => setRemaining((r) => Math.max(0, r - 60)),
          children: "−1m"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 603,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive,
          style: ctrlBtn(false),
          onActivate: () => setRemaining((r) => r + 60),
          children: "+1m"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 610,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 582,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 511,
    columnNumber: 5
  }, this);
}
function StopwatchWidget({ ctx }) {
  const {
    element,
    preview,
    interactive,
    t,
    accent,
    onAccent,
    s,
    sharp,
    softFill,
    line,
    shell,
    titleStyle,
    bodyStyle,
    xpTitleBar
  } = ctx;
  const [elapsedMs, setElapsedMs] = reactExports.useState(0);
  const [running, setRunning] = reactExports.useState(false);
  const [laps, setLaps] = reactExports.useState([]);
  reactExports.useEffect(() => {
    if (!running || preview) return;
    const base = Date.now() - elapsedMs;
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - base);
    }, 50);
    return () => window.clearInterval(id);
  }, [running, preview]);
  const fmtMs = (ms) => {
    const m = Math.floor(ms / 6e4);
    const sec = Math.floor(ms % 6e4 / 1e3);
    const tenth = Math.floor(ms % 1e3 / 100);
    return `${pad2(m)}:${pad2(sec)}.${tenth}`;
  };
  const ctrlBtn = (primary = false) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: `${6 * s}px ${12 * s}px`,
    fontSize: 13 * s,
    fontWeight: 700,
    borderRadius: sharp ? 0 : Math.min(10, (t.radius || 8) / 1.4),
    border: `1px solid ${primary ? accent : line}`,
    background: primary ? accent : softFill,
    color: primary ? onAccent : t.fg,
    cursor: interactive ? "pointer" : "default",
    pointerEvents: interactive ? "auto" : "none"
  });
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, justifyContent: "space-between" }, children: [
    xpTitleBar,
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, fontSize: 17 * s, fontWeight: 700, color: t.fg }, children: element.title || "Stopwatch" }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 687,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, fontSize: 13 * s }, children: element.body || "Elapsed" }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 690,
            columnNumber: 9
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 679,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 10 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              style: {
                ...titleStyle,
                fontSize: 52 * s,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
                color: running ? accent : t.fg
              },
              children: fmtMs(elapsedMs)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 701,
              columnNumber: 9
            },
            this
          ),
          laps.length > 0 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: { display: "flex", gap: 6 * s, flexWrap: "wrap", justifyContent: "flex-end" },
              children: laps.slice(0, 2).map((lap, idx) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "span",
                {
                  style: {
                    padding: `${2 * s}px ${7 * s}px`,
                    fontSize: 11 * s,
                    fontVariantNumeric: "tabular-nums",
                    borderRadius: sharp ? 0 : 6 * s,
                    background: softFill,
                    border: `1px solid ${line}`,
                    color: t.muted
                  },
                  children: [
                    "#",
                    laps.length - idx,
                    " ",
                    fmtMs(lap)
                  ]
                },
                idx,
                true,
                {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 717,
                  columnNumber: 15
                },
                this
              ))
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 713,
              columnNumber: 11
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 693,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", alignItems: "center", gap: 8 * s }, children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive,
          style: ctrlBtn(true),
          onActivate: () => setRunning((r) => !r),
          children: running ? "Pause" : "Start"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 737,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive,
          style: ctrlBtn(false),
          onActivate: () => {
            if (elapsedMs > 0) setLaps((prev) => [elapsedMs, ...prev].slice(0, 5));
          },
          children: "Lap"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 744,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive,
          style: { ...ctrlBtn(false), marginLeft: "auto" },
          onActivate: () => {
            setRunning(false);
            setElapsedMs(0);
            setLaps([]);
          },
          children: "Reset"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 753,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 736,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 677,
    columnNumber: 5
  }, this);
}
function CounterWidget({ ctx }) {
  const {
    element,
    interactive,
    t,
    accent,
    onAccent,
    s,
    sharp,
    softFill,
    line,
    shell,
    titleStyle,
    bodyStyle,
    xpTitleBar
  } = ctx;
  const initial = Number.isFinite(element.value) ? element.value : 0;
  const step = Math.max(1, Number(element.files?.[0]) || 1);
  const [count, setCount] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!interactive) setCount(initial);
  }, [initial, interactive]);
  const btnStyle = (primary = false) => ({
    width: 44 * s,
    height: 40 * s,
    display: "grid",
    placeItems: "center",
    fontSize: 22 * s,
    fontWeight: 800,
    borderRadius: sharp ? 0 : Math.min(12, (t.radius || 8) / 1.2),
    border: `1px solid ${primary ? accent : line}`,
    background: primary ? accent : softFill,
    color: primary ? onAccent : t.fg,
    cursor: interactive ? "pointer" : "default",
    pointerEvents: interactive ? "auto" : "none"
  });
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, justifyContent: "space-between" }, children: [
    xpTitleBar,
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, fontSize: 17 * s, fontWeight: 700, color: t.fg }, children: element.title || "Counter" }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 819,
            columnNumber: 9
          }, this),
          count !== initial && interactive && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              style: {
                padding: `${2 * s}px ${8 * s}px`,
                fontSize: 11 * s,
                fontWeight: 700,
                borderRadius: sharp ? 0 : 6 * s,
                background: softFill,
                border: `1px solid ${line}`,
                color: t.muted,
                cursor: "pointer"
              },
              ...interactiveHandlers(interactive, () => setCount(initial)),
              children: "Reset"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 823,
              columnNumber: 11
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 811,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            WidgetControl,
            {
              interactive,
              style: btnStyle(false),
              onActivate: () => setCount((c) => c - step),
              children: "−"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 850,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              style: {
                ...titleStyle,
                fontSize: 60 * s,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
                color: accent
              },
              children: count.toLocaleString("en-US")
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 857,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            WidgetControl,
            {
              interactive,
              style: btnStyle(true),
              onActivate: () => setCount((c) => c + step),
              children: "+"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 868,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 842,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...bodyStyle, fontSize: 14 * s, textAlign: "center" }, children: element.body }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 877,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 809,
    columnNumber: 5
  }, this);
}
function RatingWidget({ ctx }) {
  const {
    element,
    interactive,
    t,
    accent,
    s,
    softFill,
    line,
    shell,
    titleStyle,
    bodyStyle,
    xpTitleBar
  } = ctx;
  const initial = Math.max(1, Math.min(5, Math.round(element.value || 4)));
  const [score, setScore] = reactExports.useState(initial);
  const [hovered, setHovered] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!interactive) setScore(initial);
  }, [initial, interactive]);
  const active = hovered ?? score;
  const labels = element.items.length > 0 ? element.items : ["Poor", "Fair", "Good", "Great", "Loved it"];
  const feedback = labels[Math.min(labels.length - 1, Math.max(0, active - 1))] ?? `${active} / 5`;
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, justifyContent: "space-between" }, children: [
    xpTitleBar,
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...titleStyle, fontSize: 22 * s }, children: element.title || "Rate this session" }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 920,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              style: {
                padding: `${3 * s}px ${9 * s}px`,
                borderRadius: 6 * s,
                background: softFill,
                border: `1px solid ${line}`,
                fontSize: 13 * s,
                fontWeight: 700,
                color: accent,
                fontVariantNumeric: "tabular-nums"
              },
              children: [
                active,
                ".0 / 5"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 923,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 912,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", alignItems: "center", gap: 10 * s }, children: [
      [1, 2, 3, 4, 5].map((n) => {
        const filled = n <= active;
        return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          WidgetControl,
          {
            interactive,
            onMouseEnter: () => setHovered(n),
            onMouseLeave: () => setHovered(null),
            style: {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "transparent",
              border: "none",
              padding: 2 * s,
              cursor: interactive ? "pointer" : "default",
              pointerEvents: interactive ? "auto" : "none",
              transform: interactive && hovered === n ? "scale(1.12)" : "scale(1)",
              transition: "transform 120ms ease"
            },
            onActivate: () => setScore(n),
            children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "svg",
              {
                width: 34 * s,
                height: 34 * s,
                viewBox: "0 0 24 24",
                fill: filled ? accent : "none",
                stroke: filled ? accent : t.muted,
                strokeWidth: "2",
                strokeLinejoin: "round",
                children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 971,
                  columnNumber: 17
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 962,
                columnNumber: 15
              },
              this
            )
          },
          n,
          false,
          {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 943,
            columnNumber: 13
          },
          this
        );
      }),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "span",
        {
          style: {
            ...bodyStyle,
            fontSize: 16 * s,
            fontWeight: 700,
            color: t.fg,
            marginLeft: 4 * s
          },
          children: feedback
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 976,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 939,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...bodyStyle, fontSize: 14 * s }, children: element.body }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 989,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 910,
    columnNumber: 5
  }, this);
}
function InteractiveTabsWidget({ ctx }) {
  const { element, interactive, t, accent, s, softFill, line, chromeShell, titleStyle, bodyStyle } = ctx;
  const [activeTab, setActiveTab] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!interactive) setActiveTab(0);
  }, [interactive]);
  const idx = Math.min(Math.max(0, activeTab), Math.max(0, element.items.length - 1));
  const activeLabel = element.items[idx] || element.title;
  const panelBody = element.files?.[idx] || element.body;
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: chromeShell, children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", flexShrink: 0 }, children: element.items.map((it, i) => {
      const isAct = i === idx;
      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive,
          style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: `${12 * s}px ${18 * s}px`,
            fontSize: 16 * s,
            fontWeight: 700,
            border: "none",
            borderBottom: `${3 * s}px solid ${isAct ? accent : "transparent"}`,
            color: isAct ? accent : t.muted,
            background: isAct ? softFill : "transparent",
            cursor: interactive ? "pointer" : "default",
            pointerEvents: interactive ? "auto" : "none"
          },
          onActivate: () => setActiveTab(i),
          children: it
        },
        i,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1013,
          columnNumber: 13
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1009,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          padding: 20 * s,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 10 * s,
          borderTop: `1px solid ${line}`
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...titleStyle, fontSize: 26 * s }, children: interactive ? activeLabel : element.title }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 1047,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: bodyStyle, children: panelBody }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 1050,
            columnNumber: 9
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1037,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1008,
    columnNumber: 5
  }, this);
}
function InteractiveToggleWidget({ ctx }) {
  const { element, interactive, t, accent, s, sharp, line, shell, titleStyle, bodyStyle } = ctx;
  const [states, setStates] = reactExports.useState(() => element.items.map((_, i) => i % 2 === 0));
  reactExports.useEffect(() => {
    if (!interactive) {
      setStates(element.items.map((_, i) => i % 2 === 0));
    }
  }, [interactive, element.items]);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: shell, children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: titleStyle, children: element.title }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1068,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", flexDirection: "column", gap: 14 * s }, children: element.items.map((it, i) => {
      const on = states[i] ?? i % 2 === 0;
      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive,
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "transparent",
            border: "none",
            padding: 0,
            width: "100%",
            textAlign: "left",
            ...bodyStyle,
            color: t.fg,
            cursor: interactive ? "pointer" : "default",
            pointerEvents: interactive ? "auto" : "none"
          },
          onActivate: () => setStates(
            (prev) => element.items.map((_, j) => j === i ? !on : prev[j] ?? j % 2 === 0)
          ),
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: it }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1096,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "span",
              {
                style: {
                  width: 56 * s,
                  height: 30 * s,
                  borderRadius: sharp ? 0 : 999,
                  background: on ? accent : "rgba(128,128,128,0.4)",
                  border: `${Math.max(1, t.borderWidth)}px solid ${line}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: on ? "flex-end" : "flex-start",
                  padding: 3 * s,
                  boxSizing: "border-box",
                  transition: "background 150ms ease"
                },
                children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    style: {
                      width: 22 * s,
                      height: 22 * s,
                      borderRadius: sharp ? 0 : "50%",
                      background: "#fff"
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 1112,
                    columnNumber: 17
                  },
                  this
                )
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1097,
                columnNumber: 15
              },
              this
            )
          ]
        },
        i,
        true,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1073,
          columnNumber: 13
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1069,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1067,
    columnNumber: 5
  }, this);
}
function InteractiveListWidget({ ctx }) {
  const { element, interactive, t, accent, s, shell, titleStyle, bodyStyle, xpTitleBar } = ctx;
  const [checked, setChecked] = reactExports.useState(() => element.items.map(() => false));
  reactExports.useEffect(() => {
    if (!interactive) setChecked(element.items.map(() => false));
  }, [interactive, element.items]);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: shell, children: [
    xpTitleBar,
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: titleStyle, children: element.title }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1140,
      columnNumber: 7
    }, this),
    element.kind === "pricing" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...titleStyle, fontSize: 44 * s, color: accent }, children: element.body }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1142,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", flexDirection: "column", gap: 10 * s }, children: element.items.map((it, i) => {
      const isChecked = element.kind === "list" && interactive ? !!checked[i] : false;
      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        WidgetControl,
        {
          interactive: interactive && element.kind === "list",
          style: {
            ...bodyStyle,
            display: "flex",
            gap: 10 * s,
            alignItems: "center",
            color: isChecked ? t.muted : t.fg,
            textDecoration: isChecked ? "line-through" : "none",
            background: "transparent",
            border: "none",
            padding: 0,
            textAlign: "left",
            cursor: interactive && element.kind === "list" ? "pointer" : "default",
            pointerEvents: interactive && element.kind === "list" ? "auto" : "none"
          },
          onActivate: () => setChecked((prev) => element.items.map((_, j) => j === i ? !prev[j] : !!prev[j])),
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { color: accent, fontWeight: 800 }, children: isChecked ? "☑" : element.uiStyle === "cyber" ? "▸" : "✓" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1169,
              columnNumber: 15
            }, this),
            it
          ]
        },
        i,
        true,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1148,
          columnNumber: 13
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1144,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1138,
    columnNumber: 5
  }, this);
}
function UiRender({
  element,
  preview = false,
  interactive = false
}) {
  const base = UI_STYLE_THEMES[element.uiStyle] ?? UI_STYLE_THEMES.cyber;
  const t = {
    ...base,
    bg: element.bgColor || base.bg,
    fg: element.fgColor || base.fg,
    muted: element.fgColor ? element.fgColor : base.muted,
    border: element.borderColorOverride || base.border,
    borderWidth: element.borderWidth ?? base.borderWidth,
    radius: element.cornerRadius ?? base.radius,
    shadow: element.shadowOff ? "none" : base.shadow,
    font: element.fontFamily ? `'${element.fontFamily}', ${base.font}` : base.font,
    uppercase: element.uppercase ?? base.uppercase
  };
  const accent = element.accentColor || t.accent;
  const s = (preview ? 0.34 : 1) * (element.textScale ?? 1);
  const onAccent = t.onAccent ?? "#ffffff";
  const sharp = t.radius === 0;
  const softFill = t.dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)";
  const shape = element.cornerShape ?? "default";
  const cut = 18 * (preview ? 0.34 : 1);
  const frameRadius = shape === "pill" ? 999 : shape === "squircle" ? "28%" : shape === "leaf" ? `${Math.max(24, t.radius * 3)}px 0 ${Math.max(24, t.radius * 3)}px 0` : t.radius;
  const frameClip = shape === "cut" ? `polygon(${cut}px 0, 100% 0, 100% calc(100% - ${cut}px), calc(100% - ${cut}px) 100%, 0 100%, 0 ${cut}px)` : void 0;
  const frameBorderStyle = element.borderStyle ?? "solid";
  const shell = {
    width: "100%",
    height: "100%",
    background: t.bg,
    color: t.fg,
    border: frameBorderStyle === "none" ? "none" : `${t.borderWidth}px ${frameBorderStyle} ${t.border}`,
    borderRadius: frameRadius,
    clipPath: frameClip,
    boxShadow: t.shadow,
    backdropFilter: t.backdrop,
    fontFamily: t.font,
    letterSpacing: t.letterSpacing,
    padding: 28 * s * (element.padScale ?? 1),
    display: "flex",
    flexDirection: "column",
    gap: 12 * s,
    overflow: "hidden",
    boxSizing: "border-box"
  };
  const titleStyle = {
    fontSize: 34 * s,
    fontWeight: 800,
    lineHeight: 1.15,
    textTransform: t.uppercase ? "uppercase" : "none"
  };
  const bodyStyle = { fontSize: 20 * s, lineHeight: 1.4, color: t.muted };
  const xpTitleBar = element.uiStyle === "xp" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      style: {
        margin: -28 * s,
        marginBottom: 4 * s,
        padding: `${8 * s}px ${12 * s}px`,
        background: "linear-gradient(180deg,#3b7dea 0%,#245edb 50%,#1941a5 100%)",
        color: "#fff",
        fontSize: 18 * s,
        fontWeight: 700,
        display: "flex",
        justifyContent: "space-between"
      },
      children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: element.title || "Window" }, void 0, false, {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1269,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { letterSpacing: "0.2em" }, children: "_ □ ✕" }, void 0, false, {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1270,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1256,
      columnNumber: 5
    },
    this
  );
  const isXP = element.uiStyle === "xp";
  const barBg = isXP ? "linear-gradient(180deg,#3b7dea 0%,#245edb 50%,#1941a5 100%)" : element.uiStyle === "neobrutalist" ? accent : element.uiStyle === "glass" ? "rgba(255,255,255,0.22)" : element.uiStyle === "sketch" ? "rgba(27,27,27,0.06)" : element.uiStyle === "cyber" ? "rgba(125,249,255,0.10)" : t.dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.045)";
  const barFg = isXP ? "#fff" : element.uiStyle === "neobrutalist" ? onAccent : t.fg;
  const line = t.border;
  const chromeShell = { ...shell, padding: 0, gap: 0 };
  const ctx = {
    element,
    preview,
    interactive,
    t,
    accent,
    onAccent,
    s,
    sharp,
    softFill,
    line,
    shell,
    chromeShell,
    titleStyle,
    bodyStyle,
    xpTitleBar
  };
  const K = element.kind;
  if (K === "clock") return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ClockWidget, { ctx }, void 0, false, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1313,
    columnNumber: 29
  }, this);
  if (K === "timer") return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TimerWidget, { ctx }, void 0, false, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1314,
    columnNumber: 29
  }, this);
  if (K === "stopwatch") return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(StopwatchWidget, { ctx }, void 0, false, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1315,
    columnNumber: 33
  }, this);
  if (K === "counter") return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CounterWidget, { ctx }, void 0, false, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1316,
    columnNumber: 31
  }, this);
  if (K === "rating") return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(RatingWidget, { ctx }, void 0, false, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1317,
    columnNumber: 30
  }, this);
  if (K === "tabs") return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(InteractiveTabsWidget, { ctx }, void 0, false, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1318,
    columnNumber: 28
  }, this);
  if (K === "toggle") return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(InteractiveToggleWidget, { ctx }, void 0, false, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1319,
    columnNumber: 30
  }, this);
  if (K === "list" || K === "pricing") return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(InteractiveListWidget, { ctx }, void 0, false, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1320,
    columnNumber: 47
  }, this);
  if (K === "badge") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          ...shell,
          alignItems: "center",
          justifyContent: "center",
          background: accent,
          color: onAccent,
          padding: 0
        },
        children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...titleStyle, fontSize: 30 * s, letterSpacing: t.letterSpacing }, children: element.title }, void 0, false, {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1334,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1324,
        columnNumber: 7
      },
      this
    );
  }
  if (K === "progress") {
    const pct = Math.max(0, Math.min(100, element.value));
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, justifyContent: "center" }, children: [
      xpTitleBar,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: { display: "flex", justifyContent: "space-between", ...bodyStyle, color: t.fg },
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: element.body || element.title }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1349,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { fontVariantNumeric: "tabular-nums" }, children: [
              pct,
              "%"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1350,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1346,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            height: 26 * s,
            background: "rgba(0,0,0,0.25)",
            border: `${Math.max(1, t.borderWidth - 1)}px solid ${t.border}`,
            borderRadius: t.radius ? t.radius / 2 : 0,
            overflow: "hidden"
          },
          children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                width: `${pct}%`,
                height: "100%",
                background: element.uiStyle === "xp" ? "repeating-linear-gradient(90deg,#3ec53e 0 12px, #ece9d8 12px 16px)" : accent
              }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1361,
              columnNumber: 11
            },
            this
          )
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1352,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1344,
      columnNumber: 7
    }, this);
  }
  if (K === "stat") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, justifyContent: "center" }, children: [
      xpTitleBar,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...bodyStyle, textTransform: t.uppercase ? "uppercase" : "none" }, children: element.title }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1380,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            ...titleStyle,
            fontSize: 72 * s,
            color: accent,
            fontVariantNumeric: "tabular-nums"
          },
          children: element.value.toLocaleString("en-US")
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1383,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: bodyStyle, children: element.body }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1393,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1378,
      columnNumber: 7
    }, this);
  }
  if (K === "quote") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, justifyContent: "center" }, children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { fontSize: 64 * s, lineHeight: 0.6, color: accent }, children: "“" }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1401,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...titleStyle, fontSize: 28 * s, fontWeight: 600, textTransform: "none" }, children: element.title }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1402,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...bodyStyle, fontSize: 18 * s }, children: [
        "— ",
        element.body
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1405,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1400,
      columnNumber: 7
    }, this);
  }
  if (K === "profile") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, flexDirection: "row", alignItems: "center", gap: 20 * s }, children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            width: 88 * s,
            height: 88 * s,
            borderRadius: sharp ? 0 : "50%",
            background: accent,
            border: `${t.borderWidth}px solid ${t.border}`,
            display: "grid",
            placeItems: "center",
            fontSize: 34 * s,
            fontWeight: 800,
            color: onAccent,
            flexShrink: 0
          },
          children: (element.title || "?").slice(0, 1)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1413,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: titleStyle, children: element.title }, void 0, false, {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1431,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: bodyStyle, children: element.body }, void 0, false, {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1432,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1430,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1412,
      columnNumber: 7
    }, this);
  }
  if (K === "alert") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, borderLeft: `${8 * s}px solid ${accent}` }, children: [
      xpTitleBar,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...titleStyle, fontSize: 26 * s, color: accent }, children: [
        "! ",
        element.title
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1442,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: bodyStyle, children: element.body }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1443,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1440,
      columnNumber: 7
    }, this);
  }
  if (K === "kbd") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, alignItems: "center", justifyContent: "center", gap: 8 * s }, children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "span",
        {
          style: {
            ...titleStyle,
            fontSize: 30 * s,
            padding: `${8 * s}px ${18 * s}px`,
            border: `${Math.max(2, t.borderWidth)}px solid ${t.border}`,
            borderBottomWidth: Math.max(4, t.borderWidth * 2),
            borderRadius: t.radius || 6,
            background: softFill
          },
          children: element.title
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1451,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, fontSize: 16 * s }, children: element.body }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1464,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1450,
      columnNumber: 7
    }, this);
  }
  const dots = /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", gap: 6 * s }, children: ["#ff5f57", "#febc2e", "#28c840"].map((c) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "span",
    {
      style: {
        width: 12 * s,
        height: 12 * s,
        borderRadius: sharp ? 0 : "50%",
        background: c,
        border: t.borderWidth >= 3 ? `${2 * s}px solid ${line}` : "none",
        display: "inline-block"
      }
    },
    c,
    false,
    {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1472,
      columnNumber: 9
    },
    this
  )) }, void 0, false, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 1470,
    columnNumber: 5
  }, this);
  const bar = (label, right) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10 * s,
        padding: `${10 * s}px ${14 * s}px`,
        background: barBg,
        color: barFg,
        borderBottom: `${t.borderWidth}px solid ${line}`,
        fontSize: 16 * s,
        fontWeight: 700,
        flexShrink: 0
      },
      children: [
        isXP ? null : dots,
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "span",
          {
            style: {
              flex: 1,
              textAlign: isXP ? "left" : "center",
              overflow: "hidden",
              whiteSpace: "nowrap"
            },
            children: label
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 1502,
            columnNumber: 7
          },
          this
        ),
        isXP ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { letterSpacing: "0.2em" }, children: "_ □ ✕" }, void 0, false, {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1514,
          columnNumber: 11
        }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { width: 46 * s } }, void 0, false, {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1516,
          columnNumber: 11
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1487,
      columnNumber: 5
    },
    this
  );
  const field = (text, extra = {}) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      style: {
        flex: 1,
        padding: `${8 * s}px ${12 * s}px`,
        border: `${Math.max(1, t.borderWidth)}px solid ${line}`,
        borderRadius: sharp ? 0 : (t.radius || 8) / 1.5 + 6 * s,
        background: isXP ? "#fff" : softFill,
        color: t.muted,
        fontSize: 16 * s,
        overflow: "hidden",
        whiteSpace: "nowrap",
        ...extra
      },
      children: text
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1521,
      columnNumber: 5
    },
    this
  );
  if (K === "window") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: chromeShell, children: [
      bar(element.title || "Window"),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            display: "flex",
            gap: 16 * s,
            padding: `${8 * s}px ${14 * s}px`,
            borderBottom: `1px solid ${line}`,
            fontSize: 14 * s,
            color: t.muted
          },
          children: element.items.map((it, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: it }, i, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 1554,
            columnNumber: 13
          }, this))
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1543,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { padding: 18 * s, ...bodyStyle, color: t.fg, flex: 1 }, children: element.body }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1557,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1541,
      columnNumber: 7
    }, this);
  }
  if (K === "browser") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: chromeShell, children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10 * s,
            padding: `${10 * s}px ${14 * s}px`,
            background: barBg,
            borderBottom: `${t.borderWidth}px solid ${line}`
          },
          children: [
            dots,
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { color: barFg, fontSize: 15 * s, opacity: 0.8 }, children: "◀ ▶ ⟳" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1576,
              columnNumber: 11
            }, this),
            field(element.body || "https://example.com", { borderRadius: 999 })
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1565,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            display: "flex",
            gap: 18 * s,
            padding: `${10 * s}px ${16 * s}px`,
            borderBottom: `1px solid ${line}`,
            fontSize: 15 * s,
            color: t.muted
          },
          children: element.items.map((it, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: i === 0 ? { color: accent, fontWeight: 700 } : void 0, children: it }, i, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 1590,
            columnNumber: 13
          }, this))
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1579,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            padding: 20 * s,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 10 * s
          },
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...titleStyle, fontSize: 28 * s }, children: element.title }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1604,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { height: 10 * s, width: "80%", background: t.muted, opacity: 0.35 } }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1605,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { height: 10 * s, width: "65%", background: t.muted, opacity: 0.35 } }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1606,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { marginTop: "auto", height: 8 * s, width: "35%", background: accent } }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1607,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1595,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1564,
      columnNumber: 7
    }, this);
  }
  if (K === "timeline") {
    const timelineItems = element.items.length ? element.items : ["Research", "Build", "Ship"];
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, justifyContent: "center", gap: 10 * s, padding: 16 * s }, children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...titleStyle, fontSize: 11 * s }, children: element.title }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1617,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", alignItems: "center", width: "100%", gap: 0 }, children: timelineItems.map((item, index) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: { display: "flex", alignItems: "center", flex: 1 },
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 5 * s,
                  minWidth: 0
                },
                children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "div",
                    {
                      style: {
                        width: 12 * s,
                        height: 12 * s,
                        borderRadius: "50%",
                        background: index / Math.max(1, timelineItems.length - 1) <= element.value / 100 ? element.accentColor : `${element.fgColor ?? "#fff"}55`,
                        border: `2px solid ${element.accentColor}`
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/UiRender.tsx",
                      lineNumber: 1633,
                      columnNumber: 17
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "span",
                    {
                      style: {
                        ...bodyStyle,
                        fontSize: 8 * s,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        maxWidth: 72 * s
                      },
                      children: item
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/UiRender.tsx",
                      lineNumber: 1645,
                      columnNumber: 17
                    },
                    this
                  )
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1624,
                columnNumber: 15
              },
              this
            ),
            index < timelineItems.length - 1 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                style: {
                  height: 2 * s,
                  flex: 1,
                  background: index / Math.max(1, timelineItems.length - 1) < element.value / 100 ? element.accentColor : `${element.fgColor ?? "#fff"}35`
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1659,
                columnNumber: 17
              },
              this
            )
          ]
        },
        `${item}-${index}`,
        true,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1620,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1618,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...bodyStyle, fontSize: 9 * s }, children: element.body }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1673,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1616,
      columnNumber: 7
    }, this);
  }
  if (K === "taskbar") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          ...shell,
          flexDirection: "row",
          alignItems: "center",
          gap: 8 * s,
          padding: `${6 * s}px ${12 * s}px`,
          background: barBg,
          color: barFg
        },
        children: [
          isXP && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                padding: `${8 * s}px ${18 * s}px`,
                background: "linear-gradient(180deg,#5eac56 0%,#3f8f37 55%,#2f7a2a 100%)",
                color: "#fff",
                borderRadius: 0,
                fontWeight: 800,
                fontStyle: "italic",
                fontSize: 18 * s,
                whiteSpace: "nowrap"
              },
              children: element.title || "start"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1692,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 6 * s,
                flex: 1,
                justifyContent: isXP ? "flex-start" : "center",
                overflow: "hidden"
              },
              children: [
                !isXP && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "div",
                  {
                    style: {
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 2.5 * s,
                      padding: `${10 * s}px`,
                      borderRadius: sharp ? 0 : 6 * s,
                      background: softFill
                    },
                    title: element.title,
                    children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "span",
                      {
                        style: {
                          width: 7 * s,
                          height: 7 * s,
                          background: accent,
                          display: "block",
                          borderRadius: sharp ? 0 : 1.5 * s
                        }
                      },
                      i,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/UiRender.tsx",
                        lineNumber: 1730,
                        columnNumber: 17
                      },
                      this
                    ))
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 1718,
                    columnNumber: 13
                  },
                  this
                ),
                !isXP && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 7 * s,
                      padding: `${7 * s}px ${14 * s}px`,
                      borderRadius: sharp ? 0 : 999,
                      background: softFill,
                      border: `1px solid ${line}`,
                      fontSize: 14 * s,
                      color: barFg,
                      opacity: 0.85,
                      whiteSpace: "nowrap"
                    },
                    children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "⌕" }, void 0, false, {
                        fileName: "/app/applet/src/components/editor/UiRender.tsx",
                        lineNumber: 1759,
                        columnNumber: 15
                      }, this),
                      " ",
                      element.files?.[0] || "Search"
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 1744,
                    columnNumber: 13
                  },
                  this
                ),
                element.items.map((it, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "div",
                  {
                    style: {
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      gap: 8 * s,
                      padding: isXP ? `${7 * s}px ${12 * s}px` : `${9 * s}px ${11 * s}px`,
                      background: i === 0 ? softFill : "transparent",
                      border: isXP ? `1px solid ${i === 0 ? line : "transparent"}` : "none",
                      borderRadius: sharp ? 0 : 6 * s,
                      fontSize: 15 * s,
                      color: barFg,
                      whiteSpace: "nowrap"
                    },
                    children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "span",
                        {
                          style: {
                            width: 16 * s,
                            height: 16 * s,
                            background: i % 2 === 0 ? accent : t.muted,
                            borderRadius: sharp ? 0 : 3 * s,
                            display: "inline-block"
                          }
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/UiRender.tsx",
                          lineNumber: 1779,
                          columnNumber: 15
                        },
                        this
                      ),
                      isXP ? it : null,
                      !isXP && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "span",
                        {
                          style: {
                            position: "absolute",
                            bottom: 2 * s,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: (i === 0 ? 14 : 6) * s,
                            height: 3 * s,
                            borderRadius: 999,
                            background: accent,
                            opacity: i < 2 ? 1 : 0
                          }
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/UiRender.tsx",
                          lineNumber: 1790,
                          columnNumber: 17
                        },
                        this
                      )
                    ]
                  },
                  i,
                  true,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 1763,
                    columnNumber: 13
                  },
                  this
                ))
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1707,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10 * s,
                fontSize: 14 * s,
                color: barFg,
                opacity: 0.92,
                whiteSpace: "nowrap"
              },
              children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { letterSpacing: "0.12em" }, children: "∧ ᯤ 🔊 ▮" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 1818,
                  columnNumber: 11
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      lineHeight: 1.1
                    },
                    children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { fontWeight: 700 }, children: element.body }, void 0, false, {
                        fileName: "/app/applet/src/components/editor/UiRender.tsx",
                        lineNumber: 1827,
                        columnNumber: 13
                      }, this),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { fontSize: 11 * s, opacity: 0.75 }, children: element.title || "Windows" }, void 0, false, {
                        fileName: "/app/applet/src/components/editor/UiRender.tsx",
                        lineNumber: 1828,
                        columnNumber: 13
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 1819,
                    columnNumber: 11
                  },
                  this
                )
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1807,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1680,
        columnNumber: 7
      },
      this
    );
  }
  if (K === "vtabs") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...chromeShell, flexDirection: "row" }, children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            width: 190 * s,
            flexShrink: 0,
            background: barBg,
            color: barFg,
            borderRight: `${t.borderWidth}px solid ${line}`,
            padding: `${12 * s}px ${10 * s}px`,
            display: "flex",
            flexDirection: "column",
            gap: 8 * s
          },
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", alignItems: "center", gap: 8 * s, paddingBottom: 6 * s }, children: dots }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1851,
              columnNumber: 11
            }, this),
            element.items.map((it, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 8 * s,
                  padding: `${8 * s}px ${10 * s}px`,
                  fontSize: 15 * s,
                  background: i === 0 ? softFill : "transparent",
                  border: `1px solid ${i === 0 ? line : "transparent"}`,
                  borderLeft: i === 0 ? `${3 * s}px solid ${accent}` : "1px solid transparent",
                  borderRadius: sharp ? 0 : (t.radius || 8) / 2,
                  color: i === 0 ? t.fg : t.muted,
                  fontWeight: i === 0 ? 700 : 400,
                  whiteSpace: "nowrap",
                  overflow: "hidden"
                },
                children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "span",
                    {
                      style: {
                        width: 10 * s,
                        height: 10 * s,
                        background: accent,
                        borderRadius: "50%",
                        flexShrink: 0
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/UiRender.tsx",
                      lineNumber: 1873,
                      columnNumber: 15
                    },
                    this
                  ),
                  it
                ]
              },
              i,
              true,
              {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1855,
                columnNumber: 13
              },
              this
            )),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { marginTop: "auto", fontSize: 14 * s, color: t.muted }, children: element.files?.[0] || "+ New tab" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1885,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1838,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }, children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10 * s,
              padding: `${10 * s}px ${14 * s}px`,
              borderBottom: `1px solid ${line}`
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { color: t.muted, fontSize: 15 * s }, children: "◀ ▶ ⟳" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1899,
                columnNumber: 13
              }, this),
              field(element.body || "https://example.com", { borderRadius: 999 })
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 1890,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              padding: 20 * s,
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 10 * s
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...titleStyle, fontSize: 26 * s }, children: element.title }, void 0, false, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1911,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { height: 10 * s, width: "80%", background: t.muted, opacity: 0.35 } }, void 0, false, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1912,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { height: 10 * s, width: "62%", background: t.muted, opacity: 0.35 } }, void 0, false, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1913,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { marginTop: "auto", height: 8 * s, width: "35%", background: accent } }, void 0, false, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1914,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 1902,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1889,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1837,
      columnNumber: 7
    }, this);
  }
  if (K === "search") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          ...shell,
          flexDirection: "row",
          alignItems: "center",
          gap: 12 * s,
          padding: 16 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { fontSize: 24 * s, color: accent }, children: "⌕" }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 1932,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, flex: 1, fontSize: 22 * s }, children: element.title }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 1933,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              style: {
                fontSize: 15 * s,
                padding: `${6 * s}px ${12 * s}px`,
                border: `${Math.max(1, t.borderWidth)}px solid ${line}`,
                borderRadius: t.radius ? t.radius / 2 : 0,
                color: t.muted
              },
              children: element.body
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1934,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1923,
        columnNumber: 7
      },
      this
    );
  }
  if (K === "terminal") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...chromeShell, background: element.uiStyle === "cyber" ? "#05080f" : t.bg }, children: [
      bar(element.title || "terminal"),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            padding: 16 * s,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 16 * s,
            lineHeight: 1.6,
            color: accent,
            flex: 1,
            overflow: "hidden"
          },
          children: [
            element.items.map((it, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { color: it.startsWith("$") ? accent : t.muted }, children: it }, i, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1965,
              columnNumber: 13
            }, this)),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { color: accent }, children: "$ " }, void 0, false, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 1970,
                columnNumber: 13
              }, this),
              element.body,
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "span",
                {
                  style: {
                    background: accent,
                    marginLeft: 2 * s,
                    display: "inline-block",
                    width: 9 * s,
                    height: 16 * s,
                    verticalAlign: "middle"
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 1972,
                  columnNumber: 13
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1969,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 1953,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 1951,
      columnNumber: 7
    }, this);
  }
  if (K === "phone") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          ...chromeShell,
          borderRadius: sharp ? 0 : 36 * s,
          borderWidth: Math.max(4, t.borderWidth * 2)
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                display: "flex",
                justifyContent: "space-between",
                padding: `${10 * s}px ${18 * s}px`,
                fontSize: 13 * s,
                color: t.muted,
                flexShrink: 0
              },
              children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "9:41" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 2007,
                  columnNumber: 11
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "▮▮▮ ▮" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 2008,
                  columnNumber: 11
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 1997,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { padding: `${6 * s}px ${18 * s}px`, ...titleStyle, fontSize: 26 * s }, children: element.title }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 2010,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { padding: `0 ${18 * s}px`, ...bodyStyle, fontSize: 16 * s }, children: element.body }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 2013,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: 10 * s,
                padding: 18 * s,
                flex: 1
              },
              children: [
                element.items.map((it, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "div",
                  {
                    style: {
                      padding: `${12 * s}px ${14 * s}px`,
                      border: `${Math.max(1, t.borderWidth)}px solid ${line}`,
                      borderRadius: sharp ? 0 : 14 * s,
                      fontSize: 16 * s,
                      color: t.fg
                    },
                    children: it
                  },
                  i,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 2026,
                    columnNumber: 13
                  },
                  this
                )),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "div",
                  {
                    style: {
                      marginTop: "auto",
                      height: 6 * s,
                      width: "40%",
                      alignSelf: "center",
                      background: t.muted,
                      borderRadius: 999
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 2039,
                    columnNumber: 11
                  },
                  this
                )
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 2016,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 1990,
        columnNumber: 7
      },
      this
    );
  }
  if (K === "modal") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...chromeShell }, children: [
      bar(element.title || "Confirm"),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { padding: 22 * s, ...bodyStyle, color: t.fg, flex: 1 }, children: element.body }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 2058,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "flex-end",
            gap: 10 * s,
            padding: 16 * s,
            borderTop: `1px solid ${line}`
          },
          children: element.items.map((it, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              style: {
                padding: `${10 * s}px ${20 * s}px`,
                fontSize: 16 * s,
                fontWeight: 700,
                border: `${Math.max(1, t.borderWidth)}px solid ${line}`,
                borderRadius: t.radius ? t.radius / 2 : 0,
                background: i === element.items.length - 1 ? accent : "transparent",
                color: i === element.items.length - 1 ? onAccent : t.fg
              },
              children: it
            },
            i,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 2069,
              columnNumber: 13
            },
            this
          ))
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 2059,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 2056,
      columnNumber: 7
    }, this);
  }
  if (K === "login") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...shell, justifyContent: "center", gap: 14 * s }, children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...titleStyle, fontSize: 32 * s }, children: element.title }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 2092,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: bodyStyle, children: element.body }, void 0, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 2093,
        columnNumber: 9
      }, this),
      element.items.map((it, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex" }, children: field(it) }, i, false, {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 2095,
        columnNumber: 11
      }, this)),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          style: {
            marginTop: 6 * s,
            textAlign: "center",
            padding: `${12 * s}px 0`,
            background: accent,
            color: onAccent,
            fontWeight: 800,
            fontSize: 18 * s,
            border: `${t.borderWidth}px solid ${line}`,
            borderRadius: t.radius ? t.radius / 2 : 0
          },
          children: element.files?.[0] || "Continue"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/UiRender.tsx",
          lineNumber: 2099,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 2091,
      columnNumber: 7
    }, this);
  }
  if (K === "notification") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          ...shell,
          flexDirection: "row",
          alignItems: "center",
          gap: 14 * s,
          padding: 18 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              style: {
                width: 44 * s,
                height: 44 * s,
                flexShrink: 0,
                borderRadius: sharp ? 0 : "50%",
                background: accent,
                display: "grid",
                placeItems: "center",
                color: onAccent,
                fontSize: 22 * s,
                fontWeight: 800
              },
              children: "✓"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 2129,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { flex: 1 }, children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...titleStyle, fontSize: 22 * s }, children: element.title }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 2146,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { ...bodyStyle, fontSize: 16 * s }, children: element.body }, void 0, false, {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 2147,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 2145,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { ...bodyStyle, fontSize: 18 * s }, children: "✕" }, void 0, false, {
            fileName: "/app/applet/src/components/editor/UiRender.tsx",
            lineNumber: 2149,
            columnNumber: 9
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 2120,
        columnNumber: 7
      },
      this
    );
  }
  if (K === "code") {
    const lines = (element.body || "").split("\n");
    const dark = !!t.dark;
    const C = {
      comment: dark ? "rgba(255,255,255,0.45)" : "#94a3b8",
      string: dark ? "#a3e635" : "#a35b00",
      number: dark ? "#fbbf24" : "#b45309",
      keyword: dark ? accent : "#2563eb"
    };
    const RX = /(\/\/[^\n]*|#[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(const|let|var|function|return|if|else|for|while|class|new|import|export|from|default|async|await|try|catch|throw|type|interface|def|fn|struct|enum|pub|mut)\b|\b(\d+(?:\.\d+)?)\b/g;
    const tokenize = (codeLine) => {
      const out = [];
      let last = 0;
      let m;
      RX.lastIndex = 0;
      while (m = RX.exec(codeLine)) {
        if (m.index > last) out.push({ text: codeLine.slice(last, m.index), kind: "" });
        const kind = m[1] ? "comment" : m[2] ? "string" : m[3] ? "keyword" : "number";
        out.push({ text: m[0], kind });
        last = m.index + m[0].length;
      }
      if (last < codeLine.length) out.push({ text: codeLine.slice(last), kind: "" });
      return out;
    };
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        style: {
          ...shell,
          padding: 0,
          gap: 0,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontSize: 16 * s
        },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10 * s,
                padding: `${10 * s}px ${14 * s}px`,
                borderBottom: `${Math.max(1, t.borderWidth - 1)}px solid ${line}`,
                background: softFill
              },
              children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { display: "flex", gap: 6 * s }, children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    style: {
                      width: 10 * s,
                      height: 10 * s,
                      borderRadius: "50%",
                      background: i === 0 ? "#ff5f57" : i === 1 ? "#febc2e" : "#28c840"
                    }
                  },
                  i,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 2201,
                    columnNumber: 15
                  },
                  this
                )) }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 2199,
                  columnNumber: 11
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    style: {
                      flex: 1,
                      textAlign: "center",
                      color: t.muted,
                      fontSize: 13 * s,
                      whiteSpace: "nowrap",
                      overflow: "hidden"
                    },
                    children: element.title
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 2212,
                    columnNumber: 11
                  },
                  this
                ),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { width: 10 * s } }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 2224,
                  columnNumber: 11
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 2189,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                flex: 1,
                minHeight: 0,
                overflow: "hidden",
                padding: `${12 * s}px 0`,
                display: "flex",
                flexDirection: "column",
                gap: 3 * s
              },
              children: lines.map((ln, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", alignItems: "baseline", gap: 12 * s }, children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    style: {
                      width: 40 * s,
                      flexShrink: 0,
                      textAlign: "right",
                      paddingRight: 14 * s,
                      color: t.muted,
                      opacity: 0.55,
                      fontSize: 12 * s,
                      userSelect: "none"
                    },
                    children: i + 1
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 2239,
                    columnNumber: 15
                  },
                  this
                ),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { whiteSpace: "pre", flex: 1, overflow: "hidden", color: t.fg }, children: tokenize(ln).map((tok, j) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    style: {
                      color: tok.kind === "comment" ? C.comment : tok.kind === "string" ? C.string : tok.kind === "keyword" ? C.keyword : tok.kind === "number" ? C.number : t.fg,
                      fontStyle: tok.kind === "comment" ? "italic" : void 0
                    },
                    children: tok.text
                  },
                  j,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/UiRender.tsx",
                    lineNumber: 2255,
                    columnNumber: 19
                  },
                  this
                )) }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/UiRender.tsx",
                  lineNumber: 2253,
                  columnNumber: 15
                }, this)
              ] }, i, true, {
                fileName: "/app/applet/src/components/editor/UiRender.tsx",
                lineNumber: 2238,
                columnNumber: 13
              }, this))
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/UiRender.tsx",
              lineNumber: 2226,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/UiRender.tsx",
        lineNumber: 2180,
        columnNumber: 7
      },
      this
    );
  }
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: shell, children: [
    xpTitleBar,
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: titleStyle, children: element.title }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 2286,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: bodyStyle, children: element.body }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 2287,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { marginTop: "auto", height: 6 * s, width: "40%", background: accent } }, void 0, false, {
      fileName: "/app/applet/src/components/editor/UiRender.tsx",
      lineNumber: 2288,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/UiRender.tsx",
    lineNumber: 2284,
    columnNumber: 5
  }, this);
}
const LUCIDE_ICONS = {
  Accessibility,
  Activity,
  Airplay,
  AlignCenterHorizontal,
  AlignStartHorizontal,
  AlignEndHorizontal,
  Anchor,
  Apple,
  Archive,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Asterisk,
  Atom,
  AtSign,
  Award,
  BadgeAlert,
  BadgeCheck,
  Ban,
  Battery,
  Bell,
  Bike,
  Bird,
  Blocks,
  Bluetooth,
  Bookmark,
  BookMarked,
  BookOpen,
  Box,
  Brain,
  Briefcase,
  Bug,
  Building2,
  Bus,
  Cake,
  Calendar,
  CalendarCheck,
  Camera,
  Car,
  Check,
  CheckCheck,
  Cherry,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  CircleDashed,
  CircleQuestionMark,
  CircleUserRound,
  CircleAlert,
  TriangleAlert,
  CircleCheck,
  CircleX,
  Clapperboard,
  Clipboard,
  Clock,
  Clock3,
  Cloud,
  CloudCog,
  CloudSun,
  CloudDownload,
  Code,
  CodeXml,
  Coffee,
  Cog,
  Columns3,
  Combine,
  Command,
  Compass,
  Contact,
  Cookie,
  Copy,
  Cpu,
  CreditCard,
  Croissant,
  Crown,
  Database,
  Diamond,
  Disc3,
  DollarSign,
  Download,
  Dumbbell,
  Pencil,
  Ellipsis,
  ExternalLink,
  Eye,
  EyeOff,
  Feather,
  File,
  FileChartColumn,
  FileCheck,
  FilePlus,
  FileText,
  Funnel,
  Fish,
  Flag,
  Flame,
  Flower2,
  Folder,
  FolderGit2,
  FolderOpen,
  Gauge,
  Ghost,
  Gift,
  Globe,
  Earth,
  Grid2x2,
  Guitar,
  Hammer,
  Hand,
  Hash,
  Headphones,
  Heart,
  Highlighter,
  History,
  House,
  Hourglass,
  Image,
  Inbox,
  Infinity,
  Info,
  Kanban,
  Key,
  Keyboard,
  Laptop,
  Layers,
  LayoutPanelLeft,
  LayoutDashboard,
  Leaf,
  Lightbulb,
  Link,
  Link2,
  List,
  ListChecks,
  ListTree,
  Locate,
  Lock,
  LockOpen,
  LogIn,
  LogOut,
  Magnet,
  Mail,
  Map: Map$1,
  MapPin,
  Medal,
  Megaphone,
  Menu,
  MessageCircle,
  MessageCircleMore,
  MessageSquare,
  MessagesSquare,
  Mic,
  Microscope,
  Milestone,
  Minus,
  Monitor,
  MonitorPlay,
  Moon,
  Mouse,
  Music,
  Navigation,
  Orbit,
  Package,
  PackageCheck,
  Paintbrush,
  Palette,
  PanelLeft,
  PanelLeftOpen,
  PanelsTopLeft,
  Paperclip,
  Pause,
  PawPrint,
  Pen,
  PenTool,
  Phone,
  PiggyBank,
  Pin,
  Plane,
  Sprout,
  Play,
  Plus,
  Podcast,
  Pointer,
  Popcorn,
  Printer,
  Puzzle,
  QrCode,
  Quote,
  Radar,
  Receipt,
  Recycle,
  RefreshCw,
  Rocket,
  Route,
  Sailboat,
  Save,
  Scale,
  ScanLine,
  ScanSearch,
  Search,
  Send,
  SendHorizontal,
  Server,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  Shirt,
  ShoppingCart,
  Sigma,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  SquareDashedKanban,
  SquareStack,
  Stamp,
  Star,
  Store,
  Sun,
  SunMoon,
  Table2,
  Tablet,
  Tag,
  Telescope,
  Tent,
  Terminal,
  ThumbsUp,
  Ticket,
  Timer,
  ToggleLeft,
  ToolCase,
  TrainFront,
  Trash2,
  Trees,
  Truck,
  Tv,
  Twitter,
  Umbrella,
  Upload,
  User,
  UserCheck,
  UserPlus,
  Users,
  Video,
  Volleyball,
  WalletCards,
  Wand,
  Watch,
  Waves,
  Waypoints,
  Wifi,
  Wind,
  Workflow,
  Wrench,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
  ChartLine,
  ChartPie,
  ChartNoAxesCombined,
  ChartColumnBig
};
const LEGACY_ICON_ALIASES = {
  AlertCircle: CircleAlert,
  AlertTriangle: TriangleAlert,
  AlignCenter: AlignCenterHorizontal,
  AlignLeft: AlignStartHorizontal,
  AlignRight: AlignEndHorizontal,
  BarChart3: ChartColumnBig,
  Boat: Sailboat,
  CheckCircle: CircleCheck,
  Code2: CodeXml,
  DownloadCloud: CloudDownload,
  Edit: Pencil,
  FilePlus2: FilePlus,
  Filter: Funnel,
  Globe2: Earth,
  Grid2X2: Grid2x2,
  HelpCircle: CircleQuestionMark,
  Home: House,
  Layout: LayoutPanelLeft,
  MoreHorizontal: Ellipsis,
  Plant: Sprout,
  Sidebar: PanelLeftOpen,
  Unlock: LockOpen,
  XCircle: CircleX
};
for (const [alias, icon] of Object.entries(LEGACY_ICON_ALIASES)) {
  if (!LUCIDE_ICONS[alias]) LUCIDE_ICONS[alias] = icon;
}
const loadedLinks = /* @__PURE__ */ new Set();
const loadedFonts = /* @__PURE__ */ new Set();
const customFontUrls = /* @__PURE__ */ new Map();
const customFontNames = /* @__PURE__ */ new Map();
const customFontFaces = /* @__PURE__ */ new Map();
function registerCustomFont(name, dataUrl) {
  const key = name.toLowerCase();
  if (customFontUrls.has(key)) return Promise.resolve();
  customFontUrls.set(key, dataUrl);
  customFontNames.set(key, name);
  try {
    const face = new FontFace(name, `url(${dataUrl})`);
    return face.load().then((loaded) => {
      customFontFaces.set(key, loaded);
      document.fonts.add(loaded);
    }).catch(() => {
    });
  } catch {
    return Promise.resolve();
  }
}
function getCustomFontCss() {
  const rules = [];
  for (const [key, url] of customFontUrls.entries()) {
    const family = customFontNames.get(key) ?? key;
    const safeFamily = family.replace(/["\\]/g, "\\$&");
    const safeUrl = url.replace(/"/g, "%22");
    rules.push(`@font-face{font-family:"${safeFamily}";src:url("${safeUrl}");font-display:swap;}`);
  }
  return rules.join("\n");
}
function unregisterCustomFont(name) {
  const key = name.toLowerCase();
  customFontUrls.delete(key);
  customFontNames.delete(key);
  const face = customFontFaces.get(key);
  if (face) {
    try {
      document.fonts.delete(face);
    } catch {
    }
    customFontFaces.delete(key);
  }
}
function parseFirstFamily(raw) {
  const first = raw.split(",")[0] ?? "";
  const clean = first.replace(/["']/g, "").replace(/!important/gi, "").trim();
  if (!clean) return null;
  const generics = [
    "serif",
    "sans-serif",
    "monospace",
    "cursive",
    "fantasy",
    "system-ui",
    "ui-serif",
    "ui-monospace",
    "arial",
    "helvetica",
    "times",
    "georgia",
    "courier",
    "verdana",
    "tahoma",
    "impact",
    "comic sans ms"
  ];
  if (generics.includes(clean.toLowerCase())) return null;
  return clean;
}
function injectStylesheet(family) {
  const key = family.toLowerCase();
  if (loadedLinks.has(key)) return Promise.resolve();
  loadedLinks.add(key);
  return new Promise((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.onload = () => resolve();
    link.onerror = () => resolve();
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, "+")}&display=swap`;
    document.head.appendChild(link);
  });
}
async function ensureFontFamily(family) {
  if (!family) return;
  const clean = family.trim();
  if (!clean) return;
  const name = parseFirstFamily(clean);
  if (!name) return;
  if (customFontUrls.has(name.toLowerCase())) return;
  await injectStylesheet(name);
  const key = name.toLowerCase();
  if (loadedFonts.has(key)) return;
  try {
    await Promise.allSettled([
      document.fonts.load(`400 16px "${name}"`),
      document.fonts.load(`700 16px "${name}"`),
      document.fonts.load(`900 16px "${name}"`)
    ]);
    loadedFonts.add(key);
  } catch {
  }
}
async function ensureFontsForPages(pages) {
  if (!Array.isArray(pages)) return;
  const families = /* @__PURE__ */ new Set();
  for (const page of pages) {
    for (const el of page?.elements ?? []) {
      if (el?.fontFamily) {
        const name = parseFirstFamily(el.fontFamily);
        if (name) families.add(name);
      }
    }
  }
  await Promise.allSettled([...families].map((f) => ensureFontFamily(f)));
}
const svgFilterUrl = (inner) => `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg"><filter id="f" x="0" y="0" width="100%" height="100%">${inner}</filter></svg>`
)}")`;
const advancedEffects = (f) => {
  const v = { ...DEFAULT_FILTERS, ...f ?? {} };
  const list = [];
  if ((v.posterize ?? 0) >= 2) {
    const n = Math.min(16, Math.round(v.posterize));
    const steps = Array.from({ length: n }, (_, i) => (i / (n - 1)).toFixed(3)).join(" ");
    list.push({
      key: "posterize",
      inner: `<feComponentTransfer><feFuncR type="discrete" tableValues="${steps}"/><feFuncG type="discrete" tableValues="${steps}"/><feFuncB type="discrete" tableValues="${steps}"/></feComponentTransfer>`
    });
  }
  if ((v.glitch ?? 0) > 0) {
    const g = Math.min(100, Math.max(1, v.glitch));
    const tear = (g * 0.4).toFixed(1);
    const split = (g * 0.12).toFixed(1);
    const chan = (matrix, dx, res) => `<feOffset in="d" dx="${dx}" result="${res}x"/><feColorMatrix in="${res}x" type="matrix" values="${matrix}" result="${res}"/>`;
    list.push({
      key: "glitch",
      inner: `<feTurbulence type="turbulence" baseFrequency="0 0.05" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${tear}" xChannelSelector="R" yChannelSelector="G" result="d"/>` + chan("1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", `-${split}`, "r") + `<feColorMatrix in="d" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/>` + chan("0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0", split, "b") + `<feBlend in="g" in2="r" mode="screen" result="gr"/><feBlend in="gr" in2="b" mode="screen"/>`
    });
  }
  if ((v.pixelate ?? 0) >= 2) {
    const p = Math.min(40, Math.round(v.pixelate));
    list.push({
      key: "pixelate",
      inner: `<feFlood x="${p / 2}" y="${p / 2}" height="${p}" width="${p}"/><feComposite width="${p * 2}" height="${p * 2}"/><feTile result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/><feMorphology operator="dilate" radius="${p / 2}"/>`
    });
  }
  if ((v.noise ?? 0) > 0) {
    const n = Math.min(100, Math.max(1, v.noise));
    const a = (n / 100 * 0.4).toFixed(3);
    list.push({
      key: "noise",
      inner: `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 ${a} 0" result="grain"/><feComposite in="grain" in2="SourceGraphic" operator="in" result="cg"/><feBlend in="SourceGraphic" in2="cg" mode="overlay"/>`
    });
  }
  return list;
};
const filterCss = (f, advancedUrl) => {
  const v = { ...DEFAULT_FILTERS, ...f ?? {} };
  const temp = v.temperature ?? 0;
  const parts = [
    `brightness(${v.brightness}%) contrast(${v.contrast}%) saturate(${v.saturate}%) blur(${v.blur}px) grayscale(${v.grayscale}%) sepia(${v.sepia}%) hue-rotate(${v.hueRotate}deg) invert(${v.invert}%)`,
    // color grading: warm (+) / cool (−) temperature shift
    temp > 0 ? `sepia(${(temp * 0.35).toFixed(1)}%) saturate(106%)` : "",
    temp < 0 ? `hue-rotate(${(temp * 0.15).toFixed(1)}deg) saturate(110%)` : ""
  ];
  for (const e of advancedEffects(v)) {
    parts.push(advancedUrl ? advancedUrl(e.key, e.inner) : svgFilterUrl(e.inner));
  }
  return parts.filter(Boolean).join(" ");
};
const shadowFilter = (s) => s ? `drop-shadow(${s.x}px ${s.y}px ${s.blur}px ${s.color})` : "";
const KF_EASE_FN = {
  linear: (t) => t,
  ease: (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  "ease-in": (t) => t * t,
  "ease-out": (t) => 1 - (1 - t) * (1 - t),
  "ease-in-out": (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  "cubic-in": (t) => t * t * t,
  "cubic-out": (t) => 1 - Math.pow(1 - t, 3),
  "cubic-in-out": (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  "expo-out": (t) => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t),
  "back-out": (t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
};
const kfLerp = (a, b, p) => a + (b - a) * p;
const parseCssColor = (c) => {
  const s = c.trim();
  if (s.startsWith("#")) {
    const h = s.slice(1);
    if (h.length === 3)
      return [parseInt(h[0] + h[0], 16), parseInt(h[1] + h[1], 16), parseInt(h[2] + h[2], 16), 1];
    if (h.length === 6 || h.length === 8)
      return [
        parseInt(h.slice(0, 2), 16),
        parseInt(h.slice(2, 4), 16),
        parseInt(h.slice(4, 6), 16),
        h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1
      ];
    return null;
  }
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const parts = m[1].split(",").map((v) => parseFloat(v));
    if (parts.length >= 3) return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
  }
  return null;
};
const mixColor = (c1, c2, p) => {
  const a = parseCssColor(c1);
  const b = parseCssColor(c2);
  if (!a || !b) return p < 1 ? c1 : c2;
  const r = Math.round(kfLerp(a[0], b[0], p));
  const g = Math.round(kfLerp(a[1], b[1], p));
  const bl = Math.round(kfLerp(a[2], b[2], p));
  const al = kfLerp(a[3], b[3], p);
  return al >= 1 ? `rgb(${r}, ${g}, ${bl})` : `rgba(${r}, ${g}, ${bl}, ${Number(al.toFixed(3))})`;
};
const interpShadow = (a, b, p) => {
  if (!a && !b) return void 0;
  const s1 = a ?? b;
  const s2 = b ?? a;
  return {
    x: kfLerp(s1.x, s2.x, p),
    y: kfLerp(s1.y, s2.y, p),
    blur: kfLerp(s1.blur, s2.blur, p),
    color: mixColor(s1.color, s2.color, p)
  };
};
const interpFilters = (a, b, p) => {
  const f1 = { ...DEFAULT_FILTERS, ...a ?? {} };
  const f2 = { ...DEFAULT_FILTERS, ...b ?? {} };
  const out = { ...f1 };
  for (const key of Object.keys(f1)) {
    const v1 = f1[key];
    const v2 = f2[key];
    if (typeof v1 === "number" && typeof v2 === "number") {
      out[key] = kfLerp(v1, v2, p);
    } else if (v2 !== void 0) {
      out[key] = p >= 0.5 ? v2 : v1;
    }
  }
  return out;
};
const maskClipPath = (kind) => {
  const clips = {
    circle: "circle(50% at 50% 50%)",
    triangle: "polygon(50% 0%, 100% 100%, 0% 100%)",
    diamond: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    hexagon: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
    pentagon: "polygon(50% 0%, 100% 35%, 80% 100%, 20% 100%, 0% 35%)",
    octagon: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
    star: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 100%, 50% 73%, 21% 100%, 32% 57%, 2% 35%, 39% 35%)"
    // heart & blob intentionally omitted here: they fall through to the much
    // smoother vector paths from pathFor() (SVG clipPath fallback below).
  };
  return kind ? clips[kind] : void 0;
};
const gradientCss = (g) => (g.type ?? "linear") === "radial" ? `radial-gradient(circle at 50% 50%, ${g.from}, ${g.to})` : `linear-gradient(${g.angle}deg, ${g.from}, ${g.to})`;
function shapeEffectStyle(el) {
  const e = el.effect ?? "none";
  if (e === "liquid_glass") {
    return {
      backdropFilter: "blur(14px) saturate(160%)",
      WebkitBackdropFilter: "blur(14px) saturate(160%)",
      background: "linear-gradient(135deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.18) 100%)",
      boxShadow: "inset 1px 1px 1px rgba(255,255,255,0.55), inset -1px -1px 2px rgba(0,0,0,0.18), 0 18px 40px rgba(0,0,0,0.25)",
      borderRadius: el.shape === "circle" ? "50%" : 18,
      border: "1px solid rgba(255,255,255,0.45)"
    };
  }
  if (e === "neon") {
    return {
      filter: `drop-shadow(0 0 6px ${el.fill}) drop-shadow(0 0 18px ${el.fill}) drop-shadow(0 0 32px ${el.fill})`
    };
  }
  if (e === "soft_shadow") {
    return { filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.35))" };
  }
  if (e === "inner_glow") {
    return {
      boxShadow: `inset 0 0 40px ${el.fill}`,
      borderRadius: el.shape === "circle" ? "50%" : 12
    };
  }
  return {};
}
const CROP_RATIOS = [
  { label: "1:1", r: 1 },
  { label: "4:3", r: 4 / 3 },
  { label: "3:2", r: 3 / 2 },
  { label: "16:9", r: 16 / 9 },
  { label: "9:16", r: 9 / 16 }
];
function cropRectLayout(el, nat) {
  const cr = el.cropRect;
  if (!nat || !cr) return null;
  if (!(cr.l > 5e-4 || cr.t > 5e-4 || cr.r > 5e-4 || cr.b > 5e-4)) return null;
  if (el.illustrationFormat === "svg") return null;
  const l = Math.max(0, Math.min(0.9, cr.l));
  const t = Math.max(0, Math.min(0.9, cr.t));
  const r = Math.max(0, Math.min(0.9 - l, cr.r));
  const b = Math.max(0, Math.min(0.9 - t, cr.b));
  const winW = Math.max(1e-6, nat.w * (1 - l - r));
  const winH = Math.max(1e-6, nat.h * (1 - t - b));
  const s = Math.max(el.width / winW, el.height / winH) * (el.cropZoom ?? 1);
  const imgW = nat.w * s;
  const imgH = nat.h * s;
  const wW = winW * s;
  const wH = winH * s;
  const offX = (el.cropX ?? 50) / 100 * Math.max(0, wW - el.width);
  const offY = (el.cropY ?? 50) / 100 * Math.max(0, wH - el.height);
  return { s, imgW, imgH, left: offX - l * imgW, top: offY - t * imgH };
}
const camel = (prop) => prop.replace(/-(.)/g, (_, c) => c.toUpperCase());
function cssKeyframes(name) {
  const scan = (rules) => {
    if (!rules) return null;
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSKeyframesRule) {
        if (rule.name !== name) continue;
        const frames = [];
        for (const kr of Array.from(rule.cssRules)) {
          if (!(kr instanceof CSSKeyframeRule)) continue;
          const offsets = kr.keyText.split(",").map((s) => parseFloat(s)).filter((v) => Number.isFinite(v)).map((v) => Math.min(1, Math.max(0, v / 100)));
          if (!offsets.length) continue;
          const props = {};
          for (let i = 0; i < kr.style.length; i++) {
            const prop = kr.style.item(i);
            props[camel(prop)] = kr.style.getPropertyValue(prop);
          }
          for (const offset of offsets) frames.push({ ...props, offset });
        }
        frames.sort((a, b) => (a.offset ?? 0) - (b.offset ?? 0));
        return frames.length ? frames : null;
      }
      if ("cssRules" in rule) {
        const nested = scan(rule.cssRules);
        if (nested) return nested;
      }
    }
    return null;
  };
  for (const sheet of Array.from(document.styleSheets)) {
    let rules = null;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    const frames = scan(rules);
    if (frames) return frames;
  }
  return null;
}
function CanvasElement({
  element: sourceElement,
  scale,
  morph = false,
  preview = false,
  replayEpoch = 0
}) {
  const { selectedId, selectedIds, select, toggleSelect, update, setCurrentPage } = useEditor();
  const presenting = useEditor((s) => s.presenting);
  const page = useEditor((s) => s.pages[s.currentIndex]);
  const canvasW = useEditor((s) => s.canvasW);
  const canvasH = useEditor((s) => s.canvasH);
  const selected = !presenting && !preview && selectedIds.includes(sourceElement.id);
  const croppingId = useEditor((s) => s.croppingId);
  const cropping = !presenting && !preview && croppingId === sourceElement.id;
  const [natSize, setNatSize] = reactExports.useState(null);
  const cropLayout = sourceElement.type === "image" ? cropRectLayout(sourceElement, natSize) : null;
  const ref = reactExports.useRef(null);
  const [editing, setEditing] = reactExports.useState(false);
  const [hovered, setHovered] = reactExports.useState(false);
  const [kfFx, setKfFx] = reactExports.useState(null);
  const [liveText, setLiveText] = reactExports.useState(null);
  const [pathPose, setPathPose] = reactExports.useState(null);
  const element = kfFx || liveText != null ? { ...sourceElement, ...kfFx ?? {}, ...liveText != null ? { text: liveText } : {} } : sourceElement;
  const glitchAmount = "filters" in element ? element.filters?.glitch ?? 0 : 0;
  reactExports.useEffect(() => {
    const g = glitchAmount;
    if (!g || preview) return;
    const rand = (m) => (Math.random() * 2 - 1) * m;
    const timer = setInterval(() => {
      const f = document.getElementById(`img-fx-${element.id}-glitch`);
      if (!f) return;
      const turb = f.querySelector("feTurbulence");
      const disp = f.querySelector("feDisplacementMap");
      const rOff = f.querySelector('feOffset[result="rx"]');
      const bOff = f.querySelector('feOffset[result="bx"]');
      if (turb) turb.setAttribute("seed", String(1 + Math.floor(Math.random() * 998)));
      if (disp) disp.setAttribute("scale", (g * 0.25 + Math.random() * g * 0.3).toFixed(1));
      if (rOff) rOff.setAttribute("dx", rand(g * 0.18).toFixed(1));
      if (bOff) bOff.setAttribute("dx", rand(g * 0.18).toFixed(1));
    }, 90);
    return () => clearInterval(timer);
  }, [element.id, glitchAmount, preview]);
  const [tilt, setTilt] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!element.hoverTilt || !presenting) return;
    const node = ref.current;
    if (!node) return;
    const onMove = (ev) => {
      const r = node.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width - 0.5;
      const py = (ev.clientY - r.top) / r.height - 0.5;
      setTilt({ rx: -py * 24, ry: px * 24 });
    };
    const onLeave = () => setTilt(null);
    node.addEventListener("mousemove", onMove);
    node.addEventListener("mouseleave", onLeave);
    return () => {
      node.removeEventListener("mousemove", onMove);
      node.removeEventListener("mouseleave", onLeave);
    };
  }, [element.hoverTilt, presenting]);
  const cueDelayMs = Math.max(
    0,
    Math.min(12e4, (element.audioCue ?? 0) * 1e3)
  );
  const entryDelayMs = Math.max(0, Math.min(12e4, (element.animationDelay ?? 0) + cueDelayMs));
  const entryShorthand = element.animation && element.animation !== "none" ? `el-${element.animation} 760ms cubic-bezier(0.16,1,0.3,1) ${entryDelayMs}ms both` : void 0;
  const entryAnimRef = reactExports.useRef(null);
  const kfAnimRef = reactExports.useRef(null);
  const elementKfs = element.keyframes;
  const elementKfDuration = element.keyframeDuration;
  const [kfPreviewEpoch, setKfPreviewEpoch] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const onPreview = (e) => {
      const id = e.detail?.id;
      if (id !== element.id) return;
      setKfPreviewEpoch((n) => n + 1);
    };
    window.addEventListener("diapolab:preview-keyframes", onPreview);
    return () => window.removeEventListener("diapolab:preview-keyframes", onPreview);
  }, [element.id]);
  reactExports.useEffect(() => {
    kfAnimRef.current?.cancel();
    kfAnimRef.current = null;
    if (!presenting && kfPreviewEpoch === 0 || preview || morph) return;
    if (!elementKfs || elementKfs.length < 2) return;
    const node = ref.current;
    if (!node || typeof node.animate !== "function") return;
    const sorted = [...elementKfs].sort((a, b) => a.t - b.t);
    const base = sorted[0];
    const end = sorted[sorted.length - 1];
    const duration = Math.max(200, elementKfDuration ?? end.t);
    const easingCss = (name) => (KEYFRAME_EASINGS.find((e) => e.value === name) ?? KEYFRAME_EASINGS[0]).css;
    const frames = sorted.map((k, i) => ({
      transform: `translate(${(k.x ?? base.x ?? 0) - (base.x ?? 0)}px, ${(k.y ?? base.y ?? 0) - (base.y ?? 0)}px) rotate(${(k.rotation ?? 0) - (base.rotation ?? 0)}deg) scale(${k.width != null && base.width ? k.width / base.width : 1})`,
      opacity: k.opacity ?? 1,
      // real time offsets — keyframes no longer need even spacing
      offset: Math.min(1, k.t / duration),
      // WAAPI easing on a frame drives the segment STARTING at it, so the
      // easing stored on keyframe i+1 (motion INTO it) is set on frame i.
      ...i < sorted.length - 1 ? { easing: easingCss(sorted[i + 1].easing) } : {}
    }));
    kfAnimRef.current = node.animate(frames, {
      duration,
      delay: cueDelayMs,
      easing: "linear",
      fill: "forwards"
    });
    if (!presenting) {
      kfAnimRef.current.onfinish = () => {
        kfAnimRef.current?.cancel();
        kfAnimRef.current = null;
      };
    }
    return () => {
      kfAnimRef.current?.cancel();
      kfAnimRef.current = null;
    };
  }, [presenting, preview, morph, elementKfs, elementKfDuration, replayEpoch, kfPreviewEpoch]);
  reactExports.useEffect(() => {
    setKfFx(null);
    if (!presenting && kfPreviewEpoch === 0 || preview || morph) return;
    const kfs = sourceElement.keyframes;
    if (!kfs || kfs.length < 2) return;
    const sorted = [...kfs].sort((a, b) => a.t - b.t);
    const base = sorted[0];
    const kfShadowOf = (k) => k.shadow ?? k.snapshot?.shadow;
    const kfFiltersOf = (k) => k.filters ?? k.snapshot?.filters;
    const kfEffectOf = (k) => k.effect ?? k.snapshot?.effect;
    const anyShadow = sorted.some((k) => kfShadowOf(k));
    const anyFilters = sorted.some((k) => kfFiltersOf(k));
    const anyEffect = sorted.some((k) => kfEffectOf(k));
    if (!anyShadow && !anyFilters && !anyEffect) return;
    const duration = Math.max(
      200,
      sourceElement.keyframeDuration ?? sorted[sorted.length - 1].t
    );
    const start = performance.now();
    let raf = 0;
    const tick = () => {
      const t = Math.min(duration, performance.now() - start);
      let i = 0;
      while (i < sorted.length - 2 && sorted[i + 1].t <= t) i++;
      const a = sorted[i];
      const b = sorted[Math.min(i + 1, sorted.length - 1)];
      const raw = b.t > a.t ? (t - a.t) / (b.t - a.t) : 1;
      const p = (KF_EASE_FN[b.easing ?? "linear"] ?? KF_EASE_FN.linear)(
        Math.min(1, Math.max(0, raw))
      );
      const patch = {};
      if (anyShadow)
        patch.shadow = interpShadow(
          kfShadowOf(a) ?? kfShadowOf(base),
          kfShadowOf(b) ?? kfShadowOf(base),
          p
        );
      if (anyFilters)
        patch.filters = interpFilters(
          kfFiltersOf(a) ?? kfFiltersOf(base),
          kfFiltersOf(b) ?? kfFiltersOf(base),
          p
        );
      if (anyEffect) patch.effect = (p >= 1 ? kfEffectOf(b) : kfEffectOf(a)) ?? kfEffectOf(base);
      setKfFx(patch);
      if (t < duration) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setKfFx(null);
    };
  }, [presenting, preview, morph, replayEpoch, sourceElement, kfPreviewEpoch]);
  const motionPath = element.motionPath;
  reactExports.useEffect(() => {
    setPathPose(null);
    if (!presenting && kfPreviewEpoch === 0 || preview || morph) return;
    if (!motionPath) return;
    const node = ref.current;
    if (!node) return;
    const ease = (t) => (KF_EASE_FN[motionPath.easing ?? "expo-out"] ?? KF_EASE_FN.linear)(
      Math.min(1, Math.max(0, t))
    );
    const point = (t) => {
      const dx = motionPath.dx;
      const dy = motionPath.dy;
      switch (motionPath.shape) {
        case "arc": {
          const cx = dx / 2;
          const cy = dy / 2 - (Math.abs(dx) + Math.abs(dy)) * 0.28;
          return {
            x: 2 * (1 - t) * t * cx + t * t * dx,
            y: 2 * (1 - t) * t * cy + t * t * dy,
            rot: 0
          };
        }
        case "s-curve": {
          const u = 1 - t;
          const x = 3 * u * u * t * (dx * 0.25) + 3 * u * t * t * (dx * 0.75) + t * t * t * dx;
          const y = 3 * u * t * t * dy + t * t * t * dy;
          return { x, y, rot: 0 };
        }
        case "zigzag": {
          return { x: dx * t, y: dy * (t < 0.5 ? 2 * t : 2 * (1 - t)), rot: 0 };
        }
        case "orbit": {
          const R = Math.hypot(dx, dy) / 2 || 60;
          const loops = Math.max(1, Math.round(motionPath.loops ?? 1));
          const a = 2 * Math.PI * loops * t;
          return { x: R * (Math.cos(a) - 1), y: R * Math.sin(a), rot: 0 };
        }
        default:
          return { x: dx * t, y: dy * t, rot: 0 };
      }
    };
    const duration = Math.max(200, motionPath.duration || 1200);
    const delay = Math.max(0, (motionPath.delay ?? 0) + cueDelayMs);
    let raf = 0;
    let start = 0;
    const tick = (now) => {
      if (!start) start = now;
      const t = now - start - delay;
      if (t < 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const p = ease(Math.min(1, t / duration));
      const pose = point(p);
      if (motionPath.rotateAlong) {
        const ahead = point(Math.min(1, p + 0.01));
        pose.rot = Math.atan2(ahead.y - pose.y, ahead.x - pose.x) * 180 / Math.PI;
      }
      setPathPose(pose);
      if (t < duration) raf = requestAnimationFrame(tick);
      else if (!presenting) setPathPose(null);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [presenting, preview, morph, replayEpoch, kfPreviewEpoch, motionPath]);
  const typeSpeed = element.typeSpeed;
  const countUp = element.countUp;
  const srcText = sourceElement.text;
  reactExports.useEffect(() => {
    setLiveText(null);
    if (!presenting && kfPreviewEpoch === 0 || preview || morph) return;
    if (sourceElement.type !== "text" || !srcText) return;
    if (countUp) {
      const m = srcText.match(/-?\d[\d\s,]*/);
      if (m) {
        const target = parseFloat(m[0].replace(/[^\d.-]/g, "")) || 0;
        const dur = Math.max(200, countUp.duration || 1500);
        const dec = Math.max(0, Math.min(3, Math.round(countUp.decimals ?? 0)));
        const start = performance.now() + cueDelayMs;
        let raf = 0;
        const tick = () => {
          const p = Math.min(1, Math.max(0, (performance.now() - start) / dur));
          const eased = 1 - Math.pow(1 - p, 3);
          const value = (target * eased).toLocaleString("en-US", {
            minimumFractionDigits: dec,
            maximumFractionDigits: dec
          });
          setLiveText(srcText.replace(m[0], value));
          if (p < 1) raf = requestAnimationFrame(tick);
          else if (!presenting) setLiveText(null);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
      }
    }
    if (typeSpeed && typeSpeed > 0) {
      const cps = Math.max(4, Math.min(200, typeSpeed));
      const dur = srcText.length / cps * 1e3;
      const start = performance.now() + cueDelayMs;
      let raf = 0;
      const tick = () => {
        const p = Math.min(1, Math.max(0, (performance.now() - start) / dur));
        setLiveText(srcText.slice(0, Math.ceil(srcText.length * p)));
        if (p < 1) raf = requestAnimationFrame(tick);
        else if (!presenting) setLiveText(null);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }
  }, [
    presenting,
    preview,
    morph,
    replayEpoch,
    kfPreviewEpoch,
    sourceElement,
    srcText,
    typeSpeed,
    countUp
  ]);
  const [useCssEntry, setUseCssEntry] = reactExports.useState(true);
  reactExports.useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      setUseCssEntry(false);
    }
  }, []);
  reactExports.useEffect(() => {
    entryAnimRef.current?.cancel();
    entryAnimRef.current = null;
    if (!presenting || preview || morph) return;
    if (!entryShorthand) return;
    const node = ref.current;
    if (!node) return;
    const restartCss = () => {
      if (!replayEpoch) return;
      node.style.animation = "none";
      void node.offsetWidth;
      node.style.animation = entryShorthand;
    };
    const reduced = !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!reduced) {
      setUseCssEntry(true);
      restartCss();
      return;
    }
    const frames = cssKeyframes(`el-${element.animation}`);
    if (!frames) {
      setUseCssEntry(true);
      restartCss();
      return;
    }
    setUseCssEntry(false);
    entryAnimRef.current = node.animate(frames, {
      duration: 760,
      delay: entryDelayMs,
      easing: "cubic-bezier(0.16,1,0.3,1)",
      fill: "both"
    });
  }, [presenting, preview, morph, element.animation, replayEpoch]);
  const elementFontFamily = "fontFamily" in element ? element.fontFamily : void 0;
  reactExports.useEffect(() => {
    if (elementFontFamily) {
      void ensureFontFamily(elementFontFamily);
    }
  }, [elementFontFamily]);
  const interaction = element.interaction;
  const activateInteraction = () => {
    if (!presenting || !interaction?.moveToSlide) return;
    setCurrentPage(Math.max(0, interaction.moveToSlide - 1));
  };
  const linkActive = element.type === "text" && !!element.href && presenting;
  const rotoscopeMask = element.rotoscopeMask;
  const maskStyle = rotoscopeMask ? {
    WebkitMaskImage: 'url("' + rotoscopeMask + '")',
    maskImage: 'url("' + rotoscopeMask + '")',
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat"
  } : {};
  const allow3d = element.type !== "embed" && (element.perspective ?? 0) > 0;
  const pathT = pathPose ? `translate(${pathPose.x.toFixed(1)}px, ${pathPose.y.toFixed(1)}px) rotate(${pathPose.rot.toFixed(1)}deg) ` : "";
  const transform = pathT + (tilt ? `perspective(${element.perspective ?? 800}px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotate(${element.rotation}deg)` : allow3d ? `perspective(${element.perspective}px) rotateX(${element.rotateX ?? 0}deg) rotateY(${element.rotateY ?? 0}deg) rotate(${element.rotation}deg)` : `rotate(${element.rotation}deg)`);
  const maskPath = "maskShape" in element && element.maskShape ? pathFor(element.maskShape) : null;
  const useSlideBg = "fillSource" in element && element.fillSource === "slide-bg";
  const bgFill = useSlideBg ? {
    backgroundImage: page.bgImage ? `url("${page.bgImage}")` : page.bgColor.includes("gradient(") ? page.bgColor : `linear-gradient(${page.bgColor}, ${page.bgColor})`,
    backgroundSize: `${canvasW}px ${canvasH}px`,
    backgroundPosition: `-${element.x}px -${element.y}px`,
    backgroundRepeat: "no-repeat"
  } : void 0;
  const onDragStart = (e) => {
    if (editing) return;
    if (cropping) return;
    if (presenting) return;
    if (linkActive && !e.shiftKey) return;
    e.stopPropagation();
    if (e.shiftKey) {
      toggleSelect(element.id);
      return;
    }
    if (!useEditor.getState().selectedIds.includes(element.id)) select(element.id);
    if (element.locked) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const ox = element.x;
    const oy = element.y;
    const st = useEditor.getState();
    const groupIds = st.selectedIds.includes(element.id) ? st.selectedIds : [element.id];
    const startPos = new Map(
      st.elements.filter((o) => groupIds.includes(o.id)).map((o) => [o.id, { x: o.x, y: o.y }])
    );
    const W = st.canvasW;
    const H = st.canvasH;
    const w = element.width;
    const h = element.height;
    const others = st.elements.filter((o) => o.id !== element.id);
    const vTargets = [0, W / 2, W];
    const hTargets = [0, H / 2, H];
    for (const o of others) {
      vTargets.push(o.x, o.x + o.width / 2, o.x + o.width);
      hTargets.push(o.y, o.y + o.height / 2, o.y + o.height);
    }
    const THRESH = st.snapping && !e.altKey ? 6 / scale : 0;
    const snap = (val, targets) => {
      let best = { v: val, hit: null, d: THRESH };
      for (const t of targets) {
        const d = Math.abs(val - t);
        if (d < best.d) best = { v: t, hit: t, d };
      }
      return { v: best.v, hit: best.hit };
    };
    const onMove = (m) => {
      let nx = ox + (m.clientX - startX) / scale;
      let ny = oy + (m.clientY - startY) / scale;
      const vHits = /* @__PURE__ */ new Set();
      const hHits = /* @__PURE__ */ new Set();
      const candidates = [
        { anchor: nx, kind: "v" },
        { anchor: nx + w / 2, kind: "v" },
        { anchor: nx + w, kind: "v" },
        { anchor: ny, kind: "h" },
        { anchor: ny + h / 2, kind: "h" },
        { anchor: ny + h, kind: "h" }
      ];
      let xShift = 0;
      let xDist = THRESH;
      for (const c of candidates.filter((c2) => c2.kind === "v")) {
        const s = snap(c.anchor, vTargets);
        if (s.hit !== null) {
          const d = Math.abs(s.v - c.anchor);
          if (d < xDist) {
            xDist = d;
            xShift = s.v - c.anchor;
          }
        }
      }
      nx += xShift;
      let yShift = 0;
      let yDist = THRESH;
      for (const c of candidates.filter((c2) => c2.kind === "h")) {
        const s = snap(c.anchor, hTargets);
        if (s.hit !== null) {
          const d = Math.abs(s.v - c.anchor);
          if (d < yDist) {
            yDist = d;
            yShift = s.v - c.anchor;
          }
        }
      }
      ny += yShift;
      const anchorsAfter = [
        { v: nx, k: "v" },
        { v: nx + w / 2, k: "v" },
        { v: nx + w, k: "v" },
        { v: ny, k: "h" },
        { v: ny + h / 2, k: "h" },
        { v: ny + h, k: "h" }
      ];
      for (const a of anchorsAfter) {
        const targets = a.k === "v" ? vTargets : hTargets;
        for (const t of targets) {
          if (Math.abs(a.v - t) < 0.5) {
            if (a.k === "v") vHits.add(t);
            else hHits.add(t);
          }
        }
      }
      useEditor.getState().setGuides({ v: [...vHits], h: [...hHits] });
      const dx = nx - ox;
      const dy = ny - oy;
      for (const [id, pos] of startPos) update(id, { x: pos.x + dx, y: pos.y + dy });
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      useEditor.getState().setGuides({ v: [], h: [] });
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  const onResizeStart = (handle) => (e) => {
    e.stopPropagation();
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const { x, y, width, height } = element;
    const st = useEditor.getState();
    const others = st.elements.filter((o) => o.id !== element.id);
    const vTargets = [0, st.canvasW / 2, st.canvasW];
    const hTargets = [0, st.canvasH / 2, st.canvasH];
    for (const o of others) {
      vTargets.push(o.x, o.x + o.width / 2, o.x + o.width);
      hTargets.push(o.y, o.y + o.height / 2, o.y + o.height);
    }
    const THRESH = st.snapping && !e.altKey ? 6 / scale : 0;
    const snapTo = (val, targets) => {
      let best = { v: val, hit: null, d: THRESH };
      for (const t of targets) {
        const d = Math.abs(val - t);
        if (d < best.d) best = { v: t, hit: t, d };
      }
      return { v: best.v, hit: best.hit };
    };
    const onMove = (m) => {
      const dx = (m.clientX - startX) / scale;
      const dy = (m.clientY - startY) / scale;
      let nx = x, ny = y, nw = width, nh = height;
      if (handle === "se") {
        nw = Math.max(20, width + dx);
        nh = Math.max(20, height + dy);
      }
      if (handle === "ne") {
        ny = y + dy;
        nh = Math.max(20, height - dy);
        nw = Math.max(20, width + dx);
      }
      if (handle === "sw") {
        nx = x + dx;
        nw = Math.max(20, width - dx);
        nh = Math.max(20, height + dy);
      }
      if (handle === "nw") {
        nx = x + dx;
        ny = y + dy;
        nw = Math.max(20, width - dx);
        nh = Math.max(20, height - dy);
      }
      const edgesV = [];
      if (handle.includes("w")) edgesV.push({ edge: "l", pos: nx });
      if (handle.includes("e")) edgesV.push({ edge: "r", pos: nx + nw });
      const edgesH = [];
      if (handle.includes("n")) edgesH.push({ edge: "t", pos: ny });
      if (handle.includes("s")) edgesH.push({ edge: "b", pos: ny + nh });
      const vHits = /* @__PURE__ */ new Set();
      const hHits = /* @__PURE__ */ new Set();
      let bestV = null;
      for (const ed of edgesV) {
        const s = snapTo(ed.pos, vTargets);
        if (s.hit !== null && (bestV === null || Math.abs(s.v - ed.pos) < Math.abs(bestV.shift))) {
          bestV = { edge: ed.edge, shift: s.v - ed.pos, hit: s.hit };
        }
      }
      if (bestV) {
        if (bestV.edge === "l") {
          nx += bestV.shift;
          nw -= bestV.shift;
        } else {
          nw += bestV.shift;
        }
      }
      let bestH = null;
      for (const ed of edgesH) {
        const s = snapTo(ed.pos, hTargets);
        if (s.hit !== null && (bestH === null || Math.abs(s.v - ed.pos) < Math.abs(bestH.shift))) {
          bestH = { edge: ed.edge, shift: s.v - ed.pos, hit: s.hit };
        }
      }
      if (bestH) {
        if (bestH.edge === "t") {
          ny += bestH.shift;
          nh -= bestH.shift;
        } else {
          nh += bestH.shift;
        }
      }
      nw = Math.max(20, nw);
      nh = Math.max(20, nh);
      if (bestV) vHits.add(bestV.hit);
      if (bestH) hHits.add(bestH.hit);
      useEditor.getState().setGuides({ v: [...vHits], h: [...hHits] });
      update(element.id, { x: nx, y: ny, width: nw, height: nh });
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      useEditor.getState().setGuides({ v: [], h: [] });
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  reactExports.useEffect(() => {
    if (!selected) {
      setEditing(false);
      if (useEditor.getState().croppingId === element.id) useEditor.getState().setCroppingId(null);
    }
  }, [selected]);
  reactExports.useEffect(() => {
    if (!cropping) return;
    const onKey = (e) => {
      if (e.key === "Escape") useEditor.getState().setCroppingId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cropping]);
  reactExports.useEffect(() => {
    if (!cropping) return;
    const node = ref.current;
    if (!node) return;
    const onWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const el = useEditor.getState().elements.find((x) => x.id === element.id);
      if (!el || el.type !== "image") return;
      const next = Math.max(1, Math.min(4, (el.cropZoom ?? 1) * (1 - e.deltaY * 15e-4)));
      useEditor.getState().update(element.id, { cropZoom: Math.round(next * 100) / 100 });
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [cropping, element.id]);
  const onCropPanStart = (e) => {
    if (!cropping) return;
    e.stopPropagation();
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const el0 = useEditor.getState().elements.find((x) => x.id === element.id);
    if (!el0 || el0.type !== "image") return;
    const zoom = el0.cropZoom ?? 1;
    const cx0 = el0.cropX ?? 50;
    const cy0 = el0.cropY ?? 50;
    const flipX = el0.flipX ? -1 : 1;
    const onMove = (m) => {
      const dx = (m.clientX - startX) / scale;
      const dy = (m.clientY - startY) / scale;
      const px = 100 * flipX * dx / Math.max(1, el0.width * zoom);
      const py = 100 * dy / Math.max(1, el0.height * zoom);
      useEditor.getState().update(element.id, {
        cropX: Math.round(Math.max(0, Math.min(100, cx0 - px))),
        cropY: Math.round(Math.max(0, Math.min(100, cy0 - py)))
      });
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  const onCropHandleStart = (handle) => (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (element.type !== "image") return;
    const img = ref.current?.querySelector("img");
    const iw = img?.naturalWidth || natSize?.w || 0;
    const ih = img?.naturalHeight || natSize?.h || 0;
    if (!iw || !ih) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const x0 = element.x, y0 = element.y, W0 = element.width, H0 = element.height;
    const c0 = {
      l: element.cropRect?.l ?? 0,
      t: element.cropRect?.t ?? 0,
      r: element.cropRect?.r ?? 0,
      b: element.cropRect?.b ?? 0
    };
    const winW = Math.max(1e-6, iw * (1 - c0.l - c0.r));
    const winH = Math.max(1e-6, ih * (1 - c0.t - c0.b));
    const s = Math.max(W0 / winW, H0 / winH) * (element.cropZoom ?? 1);
    const imgW = iw * s;
    const imgH = ih * s;
    const onMove = (m) => {
      const dx = (m.clientX - startX) / scale;
      const dy = (m.clientY - startY) / scale;
      let nx = x0, ny = y0, nw = W0, nh = H0;
      const cr = { ...c0 };
      if (handle.includes("w")) {
        const d = Math.max(-c0.l * imgW, Math.min(dx, W0 - 20));
        nx = x0 + d;
        nw = W0 - d;
        cr.l = Math.max(0, Math.min(0.9, c0.l + d / imgW));
      }
      if (handle.includes("e")) {
        const d = Math.max(-(W0 - 20), Math.min(dx, -c0.r * imgW));
        nw = W0 + d;
        cr.r = Math.max(0, Math.min(0.9, c0.r - d / imgW));
      }
      if (handle.includes("n")) {
        const d = Math.max(-c0.t * imgH, Math.min(dy, H0 - 20));
        ny = y0 + d;
        nh = H0 - d;
        cr.t = Math.max(0, Math.min(0.9, c0.t + d / imgH));
      }
      if (handle.includes("s")) {
        const d = Math.max(-(H0 - 20), Math.min(dy, -c0.b * imgH));
        nh = H0 + d;
        cr.b = Math.max(0, Math.min(0.9, c0.b - d / imgH));
      }
      update(element.id, { x: nx, y: ny, width: nw, height: nh, cropRect: cr });
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  const applyCropRatio = (r) => (e) => {
    e.stopPropagation();
    const W = element.width;
    const H = element.height;
    const cur = W / H;
    let nw = W;
    let nh = H;
    if (r > cur) nh = Math.max(20, W / r);
    else nw = Math.max(20, H * r);
    update(element.id, {
      x: element.x + (W - nw) / 2,
      y: element.y + (H - nh) / 2,
      width: nw,
      height: nh
    });
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      ref,
      "data-canvas-element": "true",
      "data-element-id": element.id,
      onMouseDown: onDragStart,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onClick: (event) => {
        if (presenting && interaction?.moveToSlide) {
          event.stopPropagation();
          activateInteraction();
        }
      },
      onDoubleClick: (e) => {
        if (element.type === "text") {
          e.stopPropagation();
          setEditing(true);
        }
        if (element.type === "image" && !presenting) {
          e.stopPropagation();
          useEditor.getState().setCroppingId(element.id);
        }
        if (!presenting && ["ui", "chart", "quiz", "table", "button", "icon", "embed"].includes(element.type)) {
          e.stopPropagation();
          window.dispatchEvent(new CustomEvent("diapolab:open-inspector"));
        }
      },
      className: [
        !morph && element.animation && element.animation !== "none" ? `el-anim-${element.animation}` : "",
        hovered && interaction?.hoverEffect === "glitch" ? "el-hover-glitch" : ""
      ].filter(Boolean).join(" ") || void 0,
      style: {
        position: "absolute",
        left: morph ? 0 : element.x,
        top: morph ? 0 : element.y,
        width: element.width,
        height: element.height,
        transform,
        transformStyle: allow3d || tilt ? "preserve-3d" : void 0,
        animation: useCssEntry && presenting && !preview && !morph ? entryShorthand : void 0,
        transition: morph ? void 0 : element.hoverTilt && presenting ? tilt === null ? "transform 420ms cubic-bezier(0.22,1,0.36,1)" : "transform 60ms linear" : void 0,
        cursor: editing ? "text" : "move",
        pointerEvents: element.isOverlay && (presenting && !element.interaction?.moveToSlide || element.locked && !selected) ? "none" : void 0,
        mixBlendMode: element.blendMode && element.blendMode !== "normal" ? element.blendMode : void 0,
        outline: selected ? "3px solid #2b6cff" : "none",
        outlineOffset: "2px",
        filter: element.shadow && !["text", "shape", "button"].includes(element.type) ? shadowFilter(element.shadow) : void 0,
        // Text/shape masks clip the whole element box (images keep their own clip)
        clipPath: maskPath && element.type !== "image" ? `url("#el-mask-${element.id}")` : void 0
      },
      children: [
        maskPath && element.type !== "image" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { "aria-hidden": "true", width: 0, height: 0, style: { position: "absolute" }, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("defs", { children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("clipPath", { id: `el-mask-${element.id}`, clipPathUnits: "objectBoundingBox", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("path", { d: maskPath, transform: "scale(0.01)" }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1318,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1317,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1316,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1315,
          columnNumber: 9
        }, this),
        element.type === "text" && (() => {
          const presenting2 = useEditor.getState().presenting;
          const display = element.bullet && !editing ? (element.text || "").split("\n").map((l) => l.trim() ? `• ${l}` : l).join("\n") : element.text;
          const isLink = !!element.href && presenting2 && !preview;
          const knockout = useSlideBg && !editing;
          const textStyle = {
            width: "100%",
            height: "100%",
            fontSize: element.fontSize,
            color: knockout ? "transparent" : element.gradient || element.imageOverlay || hovered && interaction?.hoverEffect === "gradient" && interaction.hoverGradient ? "transparent" : hovered && interaction?.hoverEffect === "color" ? interaction.hoverColor ?? element.color : element.color,
            backgroundImage: knockout ? bgFill.backgroundImage : element.imageOverlay ? `url("${element.imageOverlay}")` : element.gradient ? gradientCss(element.gradient) : hovered && interaction?.hoverEffect === "gradient" && interaction.hoverGradient ? gradientCss(interaction.hoverGradient) : void 0,
            backgroundSize: knockout ? bgFill.backgroundSize : element.imageOverlay ? "cover" : void 0,
            backgroundPosition: knockout ? bgFill.backgroundPosition : element.imageOverlay ? "center" : void 0,
            backgroundRepeat: knockout ? "no-repeat" : void 0,
            backgroundClip: knockout ? "text" : element.gradient || element.imageOverlay || hovered && interaction?.hoverEffect === "gradient" && interaction.hoverGradient ? "text" : void 0,
            WebkitBackgroundClip: knockout ? "text" : element.gradient || element.imageOverlay || hovered && interaction?.hoverEffect === "gradient" && interaction.hoverGradient ? "text" : void 0,
            WebkitTextFillColor: knockout ? "transparent" : element.gradient || element.imageOverlay || hovered && interaction?.hoverEffect === "gradient" && interaction.hoverGradient ? "transparent" : void 0,
            fontWeight: element.fontWeight,
            fontFamily: element.fontFamily,
            textAlign: element.align,
            fontStyle: element.italic ? "italic" : "normal",
            textDecoration: element.underline || isLink ? "underline" : "none",
            outline: "none",
            lineHeight: element.lineHeight ?? 1.15,
            letterSpacing: `${element.letterSpacing ?? -0.02}em`,
            textTransform: element.textTransform ?? "none",
            opacity: element.opacity ?? 1,
            textShadow: element.shadow ? `${element.shadow.x}px ${element.shadow.y}px ${element.shadow.blur}px ${element.shadow.color}` : void 0,
            wordBreak: "break-word",
            whiteSpace: "pre-wrap",
            transition: morph ? "font-size 620ms cubic-bezier(0.22,1,0.36,1), color 620ms ease, letter-spacing 620ms ease, opacity 320ms ease" : void 0
          };
          const inner = /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              contentEditable: editing,
              suppressContentEditableWarning: true,
              onBlur: (e) => {
                update(element.id, { text: e.currentTarget.innerText || "" });
                setEditing(false);
              },
              style: textStyle,
              children: display
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 1411,
              columnNumber: 13
            },
            this
          );
          if (isLink) {
            return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "a",
              {
                href: element.href,
                target: "_blank",
                rel: "noopener noreferrer",
                onMouseDown: (e) => e.stopPropagation(),
                style: { display: "block", width: "100%", height: "100%", color: "inherit" },
                children: inner
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 1425,
                columnNumber: 15
              },
              this
            );
          }
          return inner;
        })(),
        element.type === "shape" && (() => {
          const fx = shapeEffectStyle(element);
          const sFilter = shadowFilter(element.shadow);
          const isOverlay = element.effect === "liquid_glass" || element.effect === "inner_glow";
          return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                position: "absolute",
                inset: 0,
                ...fx,
                filter: [fx.filter, sFilter, element.feather ? `blur(${element.feather}px)` : ""].filter(Boolean).join(" ") || void 0
              },
              children: [
                useSlideBg && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "div",
                  {
                    "aria-hidden": "true",
                    style: {
                      position: "absolute",
                      inset: 0,
                      ...bgFill,
                      clipPath: `url("#shape-silhouette-${element.id}")`
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                    lineNumber: 1458,
                    columnNumber: 17
                  },
                  this
                ),
                !isOverlay && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  ShapeRender,
                  {
                    element,
                    fillOverride: useSlideBg ? "transparent" : void 0
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                    lineNumber: 1469,
                    columnNumber: 17
                  },
                  this
                )
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 1444,
              columnNumber: 13
            },
            this
          );
        })(),
        element.type === "shape" && useSlideBg && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { "aria-hidden": "true", width: 0, height: 0, style: { position: "absolute" }, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("defs", { children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("clipPath", { id: `shape-silhouette-${element.id}`, clipPathUnits: "objectBoundingBox", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("path", { d: pathFor(element.shape) ?? void 0, transform: "scale(0.01)" }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1482,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1481,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1480,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1479,
          columnNumber: 9
        }, this),
        element.type === "video" && (!presenting && !preview && !morph ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(VideoEditReader, { element }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1489,
          columnNumber: 11
        }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(VideoPresentPlayer, { element, presenting }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1491,
          columnNumber: 11
        }, this)),
        element.type === "audio" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              borderRadius: 16,
              background: "linear-gradient(150deg,#0b1120 0%,#121c36 100%)",
              color: "#d9f5ff",
              padding: 14,
              boxShadow: "0 24px 48px -20px rgba(0,0,0,0.6)"
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Volume2, { className: "size-6", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 1511,
                columnNumber: 11
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "span",
                {
                  style: {
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    maxWidth: "100%",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  children: element.title ?? element.src.split("/").pop()?.slice(0, 40) ?? "Audio"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 1512,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "audio",
                {
                  src: element.src,
                  loop: element.loop ?? true,
                  controls: !preview,
                  style: { width: "100%" }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 1525,
                  columnNumber: 11
                },
                this
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 1495,
            columnNumber: 9
          },
          this
        ),
        element.type === "image" && element.src.toLowerCase().startsWith("data:video/") && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "video",
          {
            src: element.src,
            autoPlay: true,
            loop: true,
            muted: true,
            playsInline: true,
            controls: presenting,
            style: {
              width: "100%",
              height: "100%",
              objectFit: element.fit ?? "cover",
              display: "block"
            }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 1534,
            columnNumber: 9
          },
          this
        ),
        element.type === "image" && !element.src.toLowerCase().startsWith("data:video/") && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: maskPath ? 0 : element.cornerRadius ?? 0,
              overflow: "hidden",
              clipPath: maskClipPath(element.maskShape) ?? (maskPath ? `url("#img-mask-${element.id}")` : void 0),
              border: !maskPath && element.borderWidth && element.borderWidth > 0 ? `${element.borderWidth}px solid ${element.borderColor ?? "#000000"}` : void 0,
              boxSizing: "border-box",
              opacity: element.opacity ?? 1
            },
            children: [
              maskPath && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { "aria-hidden": "true", width: 0, height: 0, style: { position: "absolute" }, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("defs", { children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("clipPath", { id: `img-mask-${element.id}`, clipPathUnits: "objectBoundingBox", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("path", { d: maskPath, transform: "scale(0.01)" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 1573,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 1572,
                columnNumber: 17
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 1571,
                columnNumber: 15
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 1570,
                columnNumber: 13
              }, this),
              advancedEffects(element.filters).length > 0 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { "aria-hidden": "true", width: 0, height: 0, style: { position: "absolute" }, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("defs", { children: advancedEffects(element.filters).map((e) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "filter",
                {
                  id: `img-fx-${element.id}-${e.key}`,
                  x: "0",
                  y: "0",
                  width: "100%",
                  height: "100%",
                  dangerouslySetInnerHTML: { __html: e.inner }
                },
                e.key,
                false,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 1584,
                  columnNumber: 19
                },
                this
              )) }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 1582,
                columnNumber: 15
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 1581,
                columnNumber: 13
              }, this),
              element.illustrationFormat === "svg" && element.tint ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "div",
                {
                  "aria-hidden": "true",
                  style: {
                    width: "100%",
                    height: "100%",
                    backgroundColor: element.tint,
                    WebkitMaskImage: `url("${element.src}")`,
                    maskImage: `url("${element.src}")`,
                    WebkitMaskSize: element.fit === "contain" ? "contain" : "100% 100%",
                    maskSize: element.fit === "contain" ? "contain" : "100% 100%",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    transform: `scale(${element.flipX ? -1 : 1}, ${element.flipY ? -1 : 1})`,
                    filter: [filterCss(element.filters, (key) => `url("#img-fx-${element.id}-${key}")`)].filter(Boolean).join(" "),
                    opacity: element.opacity ?? 1
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 1598,
                  columnNumber: 13
                },
                this
              ) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "img",
                {
                  src: element.src,
                  alt: "",
                  onError: () => {
                    if (element.illustrationFormat === "png" && element.src.endsWith(".png")) {
                      update(element.id, {
                        src: element.src.replace(/\.png$/i, ".svg"),
                        illustrationFormat: "svg"
                      });
                    }
                  },
                  draggable: false,
                  onLoad: (e) => {
                    const im = e.currentTarget;
                    if (im.naturalWidth && im.naturalHeight) {
                      setNatSize({ w: im.naturalWidth, h: im.naturalHeight });
                    }
                  },
                  style: {
                    ...cropLayout ? {
                      position: "absolute",
                      width: cropLayout.imgW,
                      height: cropLayout.imgH,
                      left: cropLayout.left,
                      top: cropLayout.top,
                      maxWidth: "none",
                      display: "block",
                      transformOrigin: "50% 50%",
                      transform: `scale(${element.flipX ? -1 : 1}, ${element.flipY ? -1 : 1})`
                    } : {
                      width: "100%",
                      height: "100%",
                      objectFit: element.fit ?? "cover",
                      objectPosition: `${element.cropX ?? 50}% ${element.cropY ?? 50}%`,
                      display: "block",
                      transformOrigin: `${element.cropX ?? 50}% ${element.cropY ?? 50}%`,
                      transform: `scale(${(element.flipX ? -1 : 1) * (element.cropZoom ?? 1)}, ${(element.flipY ? -1 : 1) * (element.cropZoom ?? 1)})`
                    },
                    filter: [
                      element.assetKind === "icon" && element.tint ? `brightness(0) drop-shadow(0 0 0 ${element.tint})` : "",
                      filterCss(element.filters, (key) => `url("#img-fx-${element.id}-${key}")`)
                    ].filter(Boolean).join(" "),
                    ...maskStyle
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 1620,
                  columnNumber: 13
                },
                this
              ),
              element.filters?.tintColor && (element.filters.tintOpacity ?? 0) > 0 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "div",
                {
                  "aria-hidden": "true",
                  style: {
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background: element.filters.tintColor,
                    opacity: (element.filters.tintOpacity ?? 0) / 100,
                    mixBlendMode: "multiply"
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 1674,
                  columnNumber: 13
                },
                this
              ),
              element.gradient && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "div",
                {
                  "aria-hidden": "true",
                  style: {
                    position: "absolute",
                    inset: 0,
                    opacity: element.gradientOpacity ?? 0.5,
                    background: (element.gradient.type ?? "linear") === "radial" ? `radial-gradient(circle at 50% 50%, ${element.gradient.from}, ${element.gradient.to})` : `linear-gradient(${element.gradient.angle}deg, ${element.gradient.from}, ${element.gradient.to})`,
                    // Clip the treatment to the source image alpha instead of tinting
                    // the full rectangular image box.
                    maskImage: `url("${element.src}")`,
                    maskSize: "100% 100%",
                    maskPosition: "center",
                    maskRepeat: "no-repeat",
                    WebkitMaskImage: `url("${element.src}")`,
                    WebkitMaskSize: "100% 100%",
                    WebkitMaskPosition: "center",
                    WebkitMaskRepeat: "no-repeat",
                    pointerEvents: "none"
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 1687,
                  columnNumber: 13
                },
                this
              ),
              cropping && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "div",
                {
                  onMouseDown: onCropPanStart,
                  style: {
                    position: "absolute",
                    inset: 0,
                    cursor: "grab",
                    touchAction: "none",
                    boxShadow: "inset 0 0 0 2px #ffd84a",
                    outline: "1px solid rgba(255,216,74,0.35)",
                    outlineOffset: "-1px"
                  },
                  children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        style: {
                          position: "absolute",
                          left: "33.333%",
                          top: 0,
                          bottom: 0,
                          width: 1,
                          background: "rgba(255,255,255,0.55)",
                          pointerEvents: "none"
                        }
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                        lineNumber: 1726,
                        columnNumber: 15
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        style: {
                          position: "absolute",
                          left: "66.667%",
                          top: 0,
                          bottom: 0,
                          width: 1,
                          background: "rgba(255,255,255,0.55)",
                          pointerEvents: "none"
                        }
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                        lineNumber: 1737,
                        columnNumber: 15
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        style: {
                          position: "absolute",
                          top: "33.333%",
                          left: 0,
                          right: 0,
                          height: 1,
                          background: "rgba(255,255,255,0.55)",
                          pointerEvents: "none"
                        }
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                        lineNumber: 1748,
                        columnNumber: 15
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        style: {
                          position: "absolute",
                          top: "66.667%",
                          left: 0,
                          right: 0,
                          height: 1,
                          background: "rgba(255,255,255,0.55)",
                          pointerEvents: "none"
                        }
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                        lineNumber: 1759,
                        columnNumber: 15
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        onMouseDown: (e) => e.stopPropagation(),
                        style: {
                          position: "absolute",
                          top: 10,
                          left: "50%",
                          transform: "translateX(-50%)",
                          display: "flex",
                          gap: 6,
                          whiteSpace: "nowrap",
                          zIndex: 2
                        },
                        children: [
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "button",
                            {
                              type: "button",
                              onClick: (e) => {
                                e.stopPropagation();
                                useEditor.getState().setCroppingId(null);
                              },
                              style: {
                                border: "2px solid #0a0f1f",
                                background: "#ffd84a",
                                color: "#0a0f1f",
                                fontWeight: 800,
                                fontSize: 11,
                                padding: "5px 12px",
                                borderRadius: 8,
                                cursor: "pointer",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.35)"
                              },
                              children: "Terminé"
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                              lineNumber: 1783,
                              columnNumber: 17
                            },
                            this
                          ),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "button",
                            {
                              type: "button",
                              onClick: (e) => {
                                e.stopPropagation();
                                useEditor.getState().update(element.id, {
                                  cropZoom: 1,
                                  cropX: 50,
                                  cropY: 50,
                                  cropRect: void 0
                                });
                              },
                              style: {
                                border: "2px solid #0a0f1f",
                                background: "#ffffff",
                                color: "#0a0f1f",
                                fontWeight: 700,
                                fontSize: 11,
                                padding: "5px 12px",
                                borderRadius: 8,
                                cursor: "pointer",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.35)"
                              },
                              children: "Réinitialiser"
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                              lineNumber: 1803,
                              columnNumber: 17
                            },
                            this
                          )
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                        lineNumber: 1770,
                        columnNumber: 15
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        onMouseDown: (e) => e.stopPropagation(),
                        style: {
                          position: "absolute",
                          top: 48,
                          left: "50%",
                          transform: "translateX(-50%)",
                          display: "flex",
                          gap: 4,
                          whiteSpace: "nowrap",
                          zIndex: 2
                        },
                        children: CROP_RATIOS.map((c) => {
                          const active = Math.abs(element.width / element.height - c.r) < 5e-3;
                          return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "button",
                            {
                              type: "button",
                              onClick: applyCropRatio(c.r),
                              style: {
                                border: "2px solid #0a0f1f",
                                background: active ? "#ffd84a" : "#ffffff",
                                color: "#0a0f1f",
                                fontWeight: active ? 800 : 700,
                                fontSize: 10,
                                padding: "4px 8px",
                                borderRadius: 7,
                                cursor: "pointer",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.35)"
                              },
                              children: c.label
                            },
                            c.label,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                              lineNumber: 1845,
                              columnNumber: 21
                            },
                            this
                          );
                        })
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                        lineNumber: 1829,
                        columnNumber: 15
                      },
                      this
                    )
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 1714,
                  columnNumber: 13
                },
                this
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 1550,
            columnNumber: 9
          },
          this
        ),
        element.type === "icon" && (() => {
          if (element.src) {
            return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                "aria-hidden": "true",
                className: element.iconAnim && element.iconAnim !== "none" ? `icon-anim-${element.iconAnim}` : void 0,
                style: {
                  width: "100%",
                  height: "100%",
                  display: "block",
                  backgroundColor: element.color,
                  maskImage: `url("${element.src}")`,
                  maskSize: "contain",
                  maskPosition: "center",
                  maskRepeat: "no-repeat",
                  WebkitMaskImage: `url("${element.src}")`,
                  WebkitMaskSize: "contain",
                  WebkitMaskPosition: "center",
                  WebkitMaskRepeat: "no-repeat",
                  opacity: 1
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 1874,
                columnNumber: 15
              },
              this
            );
          }
          const Comp = LUCIDE_ICONS[element.name] ?? CircleQuestionMark;
          return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            Comp,
            {
              color: element.color,
              strokeWidth: element.strokeWidth,
              className: element.iconAnim && element.iconAnim !== "none" ? `icon-anim-${element.iconAnim}` : void 0,
              style: { width: "100%", height: "100%", display: "block" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 1904,
              columnNumber: 13
            },
            this
          );
        })(),
        element.type === "quiz" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(QuizRender, { element, interactive: presenting && !preview }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1917,
          columnNumber: 9
        }, this),
        element.type === "chart" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChartRender, { element }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1920,
          columnNumber: 36
        }, this),
        element.type === "qr" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(QrRender, { element }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1921,
          columnNumber: 33
        }, this),
        element.type === "table" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TableRender, { element }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1922,
          columnNumber: 36
        }, this),
        element.type === "ui" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(UiRender, { element, preview, interactive: presenting && !preview }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1924,
          columnNumber: 9
        }, this),
        element.type === "button" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ButtonRender, { element, interactive: presenting && !preview }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 1927,
          columnNumber: 9
        }, this),
        element.type === "embed" && (() => {
          const presenting2 = useEditor.getState().presenting;
          return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: { width: "100%", height: "100%", position: "relative", background: "#0a0f1f" },
              children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "iframe",
                  {
                    className: "embed-live",
                    src: element.src,
                    title: element.title || "Embed",
                    allow: element.allow,
                    allowFullScreen: true,
                    style: {
                      width: "100%",
                      height: "100%",
                      border: 0,
                      display: "block",
                      background: "#000"
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                    lineNumber: 1936,
                    columnNumber: 15
                  },
                  this
                ),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "div",
                  {
                    className: "embed-fallback",
                    style: {
                      position: "absolute",
                      inset: 0,
                      display: "none",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 12,
                      padding: "6%",
                      boxSizing: "border-box",
                      background: "linear-gradient(150deg, #101828 0%, #1d2939 100%)",
                      border: "2px solid #344054",
                      borderRadius: 14,
                      color: "#ffffff",
                      fontFamily: "Inter, system-ui, sans-serif",
                      textAlign: "center",
                      overflow: "hidden"
                    },
                    children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { fontSize: "min(72px, 22%)", lineHeight: 1 }, children: embedProvider(element.src).emoji }, void 0, false, {
                        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                        lineNumber: 1975,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "div",
                        {
                          style: { fontSize: "max(18px, 7%)", fontWeight: 800, letterSpacing: "-0.01em" },
                          children: element.title || embedProvider(element.src).label
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                          lineNumber: 1978,
                          columnNumber: 17
                        },
                        this
                      ),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "div",
                        {
                          style: {
                            fontSize: "max(12px, 3.5%)",
                            color: "#94a3b8",
                            wordBreak: "break-all",
                            lineHeight: 1.5,
                            maxWidth: "92%"
                          },
                          children: element.src
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                          lineNumber: 1983,
                          columnNumber: 17
                        },
                        this
                      ),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "div",
                        {
                          style: {
                            marginTop: 6,
                            border: "2px solid #7df9ff",
                            borderRadius: 999,
                            padding: "6px 18px",
                            fontSize: "max(11px, 3.2%)",
                            fontWeight: 700,
                            color: "#7df9ff",
                            letterSpacing: "0.08em"
                          },
                          children: "▶ OPEN LINK"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                          lineNumber: 1994,
                          columnNumber: 17
                        },
                        this
                      )
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                    lineNumber: 1954,
                    columnNumber: 15
                  },
                  this
                ),
                !presenting2 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "div",
                  {
                    style: {
                      position: "absolute",
                      inset: 0,
                      background: "transparent",
                      cursor: "move"
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                    lineNumber: 2010,
                    columnNumber: 17
                  },
                  this
                )
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 1933,
              columnNumber: 13
            },
            this
          );
        })(),
        element.hideInPresent && !preview && !presenting && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            className: "editor-only-badge",
            title: "Hidden in present mode — toggle in Layers or right-click menu",
            style: {
              position: "absolute",
              left: -10,
              top: -12,
              zIndex: 6,
              display: "flex",
              alignItems: "center",
              gap: 4,
              height: 22,
              padding: "0 7px",
              borderRadius: 999,
              background: "rgba(217, 119, 6, 0.94)",
              color: "#ffffff",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.02em",
              boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
              pointerEvents: "none"
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(MonitorOff, { className: "size-3" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 2048,
                columnNumber: 11
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Hidden in present" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 2049,
                columnNumber: 11
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2025,
            columnNumber: 9
          },
          this
        ),
        element.locked && !preview && !presenting && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            title: "Element locked — unlock in the inspector",
            style: {
              position: "absolute",
              right: -12,
              top: -12,
              zIndex: 6,
              display: "grid",
              placeItems: "center",
              width: 22,
              height: 22,
              borderRadius: 999,
              background: "#0f172a",
              color: "#ffffff",
              boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
              pointerEvents: "none"
            },
            children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Lock, { className: "size-3" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2072,
              columnNumber: 11
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2054,
            columnNumber: 9
          },
          this
        ),
        selected && !editing && !element.locked && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: ["nw", "ne", "sw", "se"].map((h) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            onMouseDown: cropping && element.type === "image" ? onCropHandleStart(h) : onResizeStart(h),
            style: {
              position: "absolute",
              width: cropping ? 24 : 18,
              height: cropping ? 24 : 18,
              background: cropping ? "#0a0f1f" : "#ffd84a",
              border: cropping ? "3px solid #ffffff" : "3px solid #0a0f1f",
              ...h.includes("n") ? { top: -10 } : { bottom: -10 },
              ...h.includes("w") ? { left: -10 } : { right: -10 },
              cursor: `${h}-resize`
            }
          },
          h,
          false,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2079,
            columnNumber: 13
          },
          this
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 2077,
          columnNumber: 9
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 1235,
      columnNumber: 5
    },
    this
  );
}
function QuizRender({ element, interactive }) {
  const [picked, setPicked] = reactExports.useState(null);
  const theme = element.uiStyle ? UI_STYLE_THEMES[element.uiStyle] : void 0;
  const isPoll = element.mode === "poll";
  const [votes, setVotes] = reactExports.useState({});
  const [qrOpen, setQrOpen] = reactExports.useState(false);
  const chanRef = reactExports.useRef(null);
  const votesRef = reactExports.useRef(votes);
  votesRef.current = votes;
  const elRef = reactExports.useRef(element);
  elRef.current = element;
  const interactiveRef = reactExports.useRef(interactive);
  interactiveRef.current = interactive;
  const [origin, setOrigin] = reactExports.useState("");
  reactExports.useEffect(() => {
    setOrigin(window.location.origin);
  }, []);
  const pollUrl = origin ? `${origin}/v/${element.liveKey ?? element.id}` : "";
  reactExports.useEffect(() => {
    if (!isPoll) return;
    const chan = supabase.channel("poll-" + (element.liveKey ?? element.id));
    chanRef.current = chan;
    chan.on("broadcast", { event: "vote" }, ({ payload }) => {
      const optionId = payload?.optionId;
      if (optionId) setVotes((v) => ({ ...v, [optionId]: (v[optionId] ?? 0) + 1 }));
    }).on("broadcast", { event: "reset" }, () => setVotes({})).on("broadcast", { event: "tally" }, ({ payload }) => {
      if (payload?.votes) setVotes(payload.votes);
    }).on("broadcast", { event: "hello" }, () => {
      if (!interactiveRef.current) return;
      const el = elRef.current;
      chan.send({
        type: "broadcast",
        event: "state",
        payload: {
          question: el.question,
          options: el.options.map((o) => ({ id: o.id, text: o.text }))
        }
      });
      chan.send({ type: "broadcast", event: "tally", payload: { votes: votesRef.current } });
    }).subscribe();
    return () => {
      supabase.removeChannel(chan);
      chanRef.current = null;
    };
  }, [isPoll, element.liveKey, element.id]);
  reactExports.useEffect(() => {
    if (!interactive) {
      setPicked(null);
      setVotes({});
    }
  }, [interactive, element.id]);
  const total = Object.values(votes).reduce((a, b) => a + b, 0);
  const castVote = (optionId) => {
    if (!interactive || picked) return;
    setPicked(optionId);
    setVotes((v) => ({ ...v, [optionId]: (v[optionId] ?? 0) + 1 }));
    chanRef.current?.send({ type: "broadcast", event: "vote", payload: { optionId } });
  };
  const resetPoll = () => {
    setPicked(null);
    setVotes({});
    chanRef.current?.send({ type: "broadcast", event: "reset", payload: {} });
  };
  const glassStyle = element.effect === "liquid_glass" ? {
    backdropFilter: "blur(14px) saturate(160%)",
    WebkitBackdropFilter: "blur(14px) saturate(160%)",
    background: "linear-gradient(135deg, rgba(255,255,255,0.32), rgba(255,255,255,0.08))",
    boxShadow: "inset 1px 1px 1px rgba(255,255,255,0.55), 0 18px 40px rgba(0,0,0,0.22)"
  } : {};
  const accent = element.accentColor;
  const onAccent = theme?.onAccent ?? "#ffffff";
  const font = theme?.font ?? "Inter, system-ui, sans-serif";
  const uppercaseText = theme?.uppercase ? "uppercase" : "none";
  const tracking = theme?.letterSpacing ?? "0em";
  const optRadius = Math.max(4, Math.round((theme?.radius ?? 14) * 0.75));
  const optBg = theme ? theme.dark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.06)";
  const optBorder = theme?.border ?? "rgba(255,255,255,0.18)";
  const optBorderWidth = theme ? Math.max(1, theme.borderWidth) : 2;
  const flair = {
    neobrutalist: { boxShadow: "4px 4px 0 0 " + (theme?.border ?? "#0a0a0a") },
    cyber: { boxShadow: "0 0 12px " + accent + "44" },
    matrix: { boxShadow: "0 0 10px " + accent + "33" },
    vapor: { boxShadow: "0 0 16px " + accent + "55" },
    swiss: { borderLeft: "6px solid " + accent },
    xp: { boxShadow: "inset -1px -1px 0 #808080, inset 1px 1px 0 #ffffff" },
    glass: {
      backdropFilter: "blur(10px) saturate(150%)",
      WebkitBackdropFilter: "blur(10px) saturate(150%)"
    },
    aqua: { boxShadow: "0 4px 14px rgba(15,23,42,0.10)" },
    material: { boxShadow: "0 1px 2px rgba(0,0,0,0.30), 0 2px 8px rgba(0,0,0,0.12)" },
    midnight: { boxShadow: "0 6px 18px rgba(0,0,0,0.35)" },
    pastel: { boxShadow: "0 6px 14px rgba(244,143,177,0.28)" },
    sketch: { borderStyle: "dashed" }
  };
  const optFlair = element.uiStyle ? flair[element.uiStyle] ?? {} : {};
  const LetterChip = ({ i, solid }) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "span",
    {
      "aria-hidden": "true",
      style: {
        display: "inline-grid",
        placeItems: "center",
        width: "1.9em",
        height: "1.9em",
        flexShrink: 0,
        borderRadius: Math.max(2, Math.round(optRadius * 0.6)),
        background: solid ? "rgba(0,0,0,0.22)" : accent,
        color: onAccent,
        fontSize: "0.72em",
        fontWeight: 800,
        letterSpacing: 0,
        fontFamily: font
      },
      children: String.fromCharCode(65 + i)
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 2223,
      columnNumber: 5
    },
    this
  );
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      onMouseDown: (e) => interactive && e.stopPropagation(),
      onClick: (e) => interactive && e.stopPropagation(),
      style: {
        ...glassStyle,
        position: "relative",
        width: "100%",
        height: "100%",
        background: element.effect === "liquid_glass" && !theme ? "linear-gradient(135deg, rgba(255,255,255,0.28), rgba(255,255,255,0.08))" : element.bgColor,
        color: element.fgColor,
        padding: "5%",
        display: "flex",
        flexDirection: "column",
        gap: "4%",
        border: (theme?.borderWidth ?? 3) + "px solid " + (theme?.border ?? element.accentColor),
        borderRadius: theme?.radius ?? 18,
        boxShadow: theme?.shadow,
        fontFamily: font,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            style: {
              fontSize: "max(20px, 5%)",
              fontWeight: 800,
              lineHeight: 1.2,
              fontFamily: font,
              letterSpacing: tracking,
              textTransform: uppercaseText,
              color: theme?.fg ?? element.fgColor,
              display: "flex",
              alignItems: "center",
              gap: "3%"
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "span",
                {
                  "aria-hidden": "true",
                  style: {
                    width: 6,
                    alignSelf: "stretch",
                    borderRadius: 3,
                    background: accent,
                    boxShadow: "0 0 10px " + accent + "66",
                    flexShrink: 0
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 2283,
                  columnNumber: 9
                },
                this
              ),
              element.question
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2269,
            columnNumber: 7
          },
          this
        ),
        isPoll ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "flex", flexDirection: "column", gap: "3%", flex: 1 }, children: [
          element.options.map((opt, i) => {
            const count = votes[opt.id] ?? 0;
            const pct = total ? Math.round(count / total * 100) : 0;
            const mine = picked === opt.id;
            const optionStyle = {
              position: "relative",
              flex: 1,
              overflow: "hidden",
              background: mine ? accent : optBg,
              color: mine ? onAccent : element.fgColor,
              border: optBorderWidth + "px solid " + (mine ? accent : optBorder),
              borderRadius: optRadius,
              padding: "0 16px",
              fontFamily: font,
              letterSpacing: tracking,
              textTransform: uppercaseText,
              fontSize: "max(15px, 3%)",
              fontWeight: 600,
              textAlign: "left",
              cursor: interactive && !picked ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              ...optFlair
            };
            const optionInner = /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
              !mine && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "span",
                {
                  style: {
                    position: "absolute",
                    inset: 0,
                    width: pct + "%",
                    background: accent,
                    opacity: 0.28,
                    transition: "width 420ms cubic-bezier(0.16,1,0.3,1)"
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 2327,
                  columnNumber: 19
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "span",
                {
                  style: {
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    minWidth: 0
                  },
                  children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LetterChip, { i, solid: mine }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                      lineNumber: 2347,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: opt.text }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                      lineNumber: 2348,
                      columnNumber: 19
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 2338,
                  columnNumber: 17
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { position: "relative", fontVariantNumeric: "tabular-nums" }, children: [
                pct,
                "% · ",
                count
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 2350,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2325,
              columnNumber: 15
            }, this);
            return interactive ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "button",
              {
                type: "button",
                disabled: !!picked,
                onClick: () => castVote(opt.id),
                style: optionStyle,
                children: optionInner
              },
              opt.id,
              false,
              {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 2356,
                columnNumber: 15
              },
              this
            ) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: optionStyle, children: optionInner }, opt.id, false, {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2366,
              columnNumber: 15
            }, this);
          }),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: "max(12px, 2.2%)",
                opacity: 0.7
              },
              children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: [
                  total,
                  " vote",
                  total === 1 ? "" : "s",
                  " · live"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 2380,
                  columnNumber: 13
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
                  interactive && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "span",
                    {
                      onClick: resetPoll,
                      style: { cursor: "pointer", textDecoration: "underline" },
                      children: "reset"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                      lineNumber: 2385,
                      columnNumber: 17
                    },
                    this
                  ),
                  interactive && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "span",
                    {
                      onClick: () => setQrOpen(true),
                      style: {
                        cursor: "pointer",
                        textDecoration: "underline",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4
                      },
                      children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(QrCode, { size: 14 }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                          lineNumber: 2403,
                          columnNumber: 19
                        }, this),
                        " join"
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                      lineNumber: 2393,
                      columnNumber: 17
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                  lineNumber: 2383,
                  columnNumber: 13
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2371,
              columnNumber: 11
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 2297,
          columnNumber: 9
        }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { display: "grid", gap: "3%", flex: 1, gridTemplateColumns: "1fr 1fr" }, children: element.options.map((opt, i) => {
          const isPicked = picked === opt.id;
          const showResult = picked !== null;
          const isCorrect = showResult && opt.id === element.correctId;
          const marked = showResult && (isCorrect || isPicked);
          const optionStyle = {
            background: isCorrect ? accent : isPicked ? "#dc2626" : optBg,
            color: isCorrect ? onAccent : isPicked ? "#ffffff" : element.fgColor,
            border: optBorderWidth + "px solid " + (isCorrect ? accent : isPicked ? "#dc2626" : optBorder),
            borderRadius: optRadius,
            padding: "0 16px",
            fontFamily: font,
            letterSpacing: tracking,
            textTransform: uppercaseText,
            fontSize: "max(15px, 3.2%)",
            fontWeight: 600,
            textAlign: "left",
            opacity: showResult && !marked ? 0.55 : 1,
            cursor: interactive && !showResult ? "pointer" : "default",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            transition: "all 0.25s",
            ...optFlair
          };
          const optionInner = /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 }, children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LetterChip, { i, solid: isCorrect }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 2443,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: opt.text }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 2444,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2442,
              columnNumber: 17
            }, this),
            showResult && isCorrect && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { size: 20, strokeWidth: 3, color: onAccent }, void 0, false, {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2446,
              columnNumber: 45
            }, this),
            showResult && isPicked && !isCorrect && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(X, { size: 20, strokeWidth: 3 }, void 0, false, {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2447,
              columnNumber: 58
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2441,
            columnNumber: 15
          }, this);
          return interactive ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              disabled: showResult,
              onClick: () => setPicked(opt.id),
              style: optionStyle,
              children: optionInner
            },
            opt.id,
            false,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2451,
              columnNumber: 15
            },
            this
          ) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: optionStyle, children: optionInner }, opt.id, false, {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2461,
            columnNumber: 15
          }, this);
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 2410,
          columnNumber: 9
        }, this),
        qrOpen && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            onClick: () => setQrOpen(false),
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 10,
              background: "rgba(5,10,25,0.85)",
              display: "grid",
              placeItems: "center",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)"
            },
            children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                onClick: (e) => e.stopPropagation(),
                style: {
                  background: "#ffffff",
                  color: "#0a0f1f",
                  borderRadius: 16,
                  padding: "18px 22px",
                  textAlign: "center",
                  maxWidth: "82%",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.5)"
                },
                children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { fontSize: 15, fontWeight: 800, marginBottom: 10 }, children: "Scan to vote" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                    lineNumber: 2494,
                    columnNumber: 13
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(QRCodeSVG, { value: pollUrl, size: 170 }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                    lineNumber: 2495,
                    columnNumber: 13
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: { fontSize: 10, marginTop: 10, opacity: 0.6, wordBreak: "break-all" }, children: pollUrl }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                    lineNumber: 2496,
                    columnNumber: 13
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      type: "button",
                      onClick: () => setQrOpen(false),
                      style: {
                        marginTop: 12,
                        border: "2px solid #0a0f1f",
                        background: "#ffd84a",
                        fontWeight: 800,
                        fontSize: 11,
                        padding: "6px 14px",
                        borderRadius: 8,
                        cursor: "pointer"
                      },
                      children: "Close"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                      lineNumber: 2499,
                      columnNumber: 13
                    },
                    this
                  )
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 2482,
                columnNumber: 11
              },
              this
            )
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2469,
            columnNumber: 9
          },
          this
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 2245,
      columnNumber: 5
    },
    this
  );
}
const CHART_STYLE_RECIPES = {
  sketch: { dashGrid: true },
  blueprint: { dashGrid: true, radius: 4 },
  swiss: { flat: true, radius: 0 },
  editorial: { flat: true, radius: 2 },
  monochrome: { flat: true, radius: 8 },
  nordic: { radius: 10 },
  aurora: { radius: 14 },
  emerald: { radius: 12 },
  obsidian: { glow: true, radius: 12 },
  cyber: { glow: true },
  matrix: { glow: true },
  vapor: { glow: true }
};
function ChartRender({ element }) {
  const { chart, data, colors, bgColor, fgColor, title, showValues, showAxes } = element;
  const theme = element.uiStyle ? UI_STYLE_THEMES[element.uiStyle] : null;
  const fontFamily = theme ? theme.font : "Inter, sans-serif";
  const chartRecipe = element.uiStyle ? CHART_STYLE_RECIPES[element.uiStyle] ?? {} : {};
  const gridDash = chartRecipe.dashGrid ? "4 4" : void 0;
  const W = 400, H = 300;
  const padL = 50, padR = 20, padT = title ? 40 : 20, padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxV = Math.max(1, ...data.map((d) => d.value));
  const stroke = fgColor + "40";
  const c = (i) => colors[i % Math.max(1, colors.length)] || "#7df9ff";
  const renderBars = () => {
    const bw = plotW / data.length * 0.7;
    const gap = plotW / data.length * 0.3;
    return data.map((d, i) => {
      const h = d.value / maxV * plotH;
      const x = padL + i * (bw + gap) + gap / 2;
      const y = padT + plotH - h;
      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("g", { children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("rect", { x, y, width: bw, height: h, fill: c(i) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 2569,
          columnNumber: 11
        }, this),
        showValues && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "text",
          {
            x: x + bw / 2,
            y: y - 4,
            textAnchor: "middle",
            fill: fgColor,
            fontSize: "10",
            fontFamily,
            fontWeight: 700,
            children: d.value
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2571,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "text",
          {
            x: x + bw / 2,
            y: padT + plotH + 14,
            textAnchor: "middle",
            fill: fgColor,
            fontSize: "10",
            fontFamily,
            children: d.label
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2583,
            columnNumber: 11
          },
          this
        )
      ] }, i, true, {
        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
        lineNumber: 2568,
        columnNumber: 9
      }, this);
    });
  };
  const renderLineOrArea = (filled) => {
    if (data.length < 2) return null;
    const stepX = plotW / (data.length - 1);
    const pts = data.map(
      (d, i) => [padL + i * stepX, padT + plotH - d.value / maxV * plotH]
    );
    const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
    const area = filled ? `${path} L${pts[pts.length - 1][0]},${padT + plotH} L${pts[0][0]},${padT + plotH} Z` : null;
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("g", { children: [
      area && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("path", { d: area, fill: c(0), fillOpacity: 0.25 }, void 0, false, {
        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
        lineNumber: 2610,
        columnNumber: 18
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "path",
        {
          d: path,
          fill: "none",
          stroke: c(0),
          strokeWidth: 2.5,
          strokeLinejoin: "round",
          strokeLinecap: "round"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 2611,
          columnNumber: 9
        },
        this
      ),
      pts.map((p, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("g", { children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("circle", { cx: p[0], cy: p[1], r: 3.5, fill: c(0), stroke: bgColor, strokeWidth: 1.5 }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 2621,
          columnNumber: 13
        }, this),
        showValues && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "text",
          {
            x: p[0],
            y: p[1] - 8,
            textAnchor: "middle",
            fill: fgColor,
            fontSize: "10",
            fontFamily,
            fontWeight: 700,
            children: data[i].value
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2623,
            columnNumber: 15
          },
          this
        ),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "text",
          {
            x: p[0],
            y: padT + plotH + 14,
            textAnchor: "middle",
            fill: fgColor,
            fontSize: "10",
            fontFamily,
            children: data[i].label
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2635,
            columnNumber: 13
          },
          this
        )
      ] }, i, true, {
        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
        lineNumber: 2620,
        columnNumber: 11
      }, this))
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 2609,
      columnNumber: 7
    }, this);
  };
  const renderPie = (donut) => {
    const cx = W / 2, cy = padT + plotH / 2;
    const r = Math.min(plotW, plotH) / 2 - 10;
    const inner = donut ? r * 0.55 : 0;
    const total = data.reduce((a, b) => a + b.value, 0) || 1;
    let acc = -Math.PI / 2;
    return data.map((d, i) => {
      const ang = d.value / total * Math.PI * 2;
      const a1 = acc, a2 = acc + ang;
      acc = a2;
      const large = ang > Math.PI ? 1 : 0;
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      let path;
      if (donut) {
        const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
        const xi2 = cx + inner * Math.cos(a2), yi2 = cy + inner * Math.sin(a2);
        path = `M${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} L${xi2},${yi2} A${inner},${inner} 0 ${large} 0 ${xi1},${yi1} Z`;
      } else {
        path = `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} Z`;
      }
      const mid = (a1 + a2) / 2;
      const lx = cx + (r + 12) * Math.cos(mid);
      const ly = cy + (r + 12) * Math.sin(mid);
      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("g", { children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("path", { d: path, fill: c(i), stroke: bgColor, strokeWidth: 1.5 }, void 0, false, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 2683,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "text",
          {
            x: lx,
            y: ly,
            textAnchor: Math.cos(mid) > 0 ? "start" : "end",
            fill: fgColor,
            fontSize: "9",
            fontFamily,
            fontWeight: 600,
            children: [
              d.label,
              showValues ? ` · ${d.value}` : ""
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2684,
            columnNumber: 11
          },
          this
        )
      ] }, i, true, {
        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
        lineNumber: 2682,
        columnNumber: 9
      }, this);
    });
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        background: element.effect === "liquid_glass" ? "linear-gradient(135deg, rgba(255,255,255,0.28), rgba(255,255,255,0.08))" : bgColor,
        borderRadius: chartRecipe.radius ?? (theme ? theme.radius : 12),
        border: element.effect === "liquid_glass" ? "1px solid rgba(255,255,255,0.45)" : theme ? `${theme.borderWidth}px solid ${theme.border}` : "none",
        boxShadow: element.effect === "liquid_glass" ? "inset 1px 1px 1px rgba(255,255,255,0.55), inset -1px -1px 2px rgba(0,0,0,0.18), 0 18px 40px rgba(0,0,0,0.24)" : chartRecipe.glow ? `0 0 24px ${element.colors?.[0] ?? "#22d3ee"}55` : chartRecipe.flat ? void 0 : theme ? theme.shadow : "none",
        backdropFilter: element.effect === "liquid_glass" ? "blur(14px) saturate(160%)" : theme?.backdrop,
        WebkitBackdropFilter: element.effect === "liquid_glass" ? "blur(14px) saturate(160%)" : theme?.backdrop,
        overflow: "hidden",
        padding: "2%",
        boxSizing: "border-box"
      },
      children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: "xMidYMid meet", width: "100%", height: "100%", children: [
        title && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "text",
          {
            x: padL,
            y: 22,
            fill: fgColor,
            fontSize: "16",
            fontWeight: 800,
            fontFamily,
            children: title
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2738,
            columnNumber: 11
          },
          this
        ),
        showAxes && chart !== "pie" && chart !== "donut" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("g", { children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "line",
            {
              x1: padL,
              y1: padT,
              x2: padL,
              y2: padT + plotH,
              stroke,
              strokeWidth: 1,
              strokeDasharray: gridDash
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2751,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "line",
            {
              x1: padL,
              y1: padT + plotH,
              x2: padL + plotW,
              y2: padT + plotH,
              stroke,
              strokeWidth: 1,
              strokeDasharray: gridDash
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2760,
              columnNumber: 13
            },
            this
          ),
          [0, 0.25, 0.5, 0.75, 1].map((t, i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("g", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "line",
              {
                x1: padL - 4,
                y1: padT + plotH - t * plotH,
                x2: padL,
                y2: padT + plotH - t * plotH,
                stroke,
                strokeDasharray: gridDash
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 2771,
                columnNumber: 17
              },
              this
            ),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "text",
              {
                x: padL - 6,
                y: padT + plotH - t * plotH + 3,
                textAnchor: "end",
                fill: fgColor,
                fontSize: "9",
                fontFamily,
                opacity: 0.7,
                children: Math.round(maxV * t)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 2779,
                columnNumber: 17
              },
              this
            )
          ] }, i, true, {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 2770,
            columnNumber: 15
          }, this))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 2750,
          columnNumber: 11
        }, this),
        chart === "bar" && renderBars(),
        chart === "line" && renderLineOrArea(false),
        chart === "area" && renderLineOrArea(true),
        chart === "pie" && renderPie(false),
        chart === "donut" && renderPie(true)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
        lineNumber: 2736,
        columnNumber: 7
      }, this)
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 2702,
      columnNumber: 5
    },
    this
  );
}
function TableRender({ element }) {
  const cols = Math.max(1, element.rows[0]?.length ?? 1);
  const st = element.tableStyle ? UI_STYLE_THEMES[element.tableStyle] : null;
  const recipe = element.tableStyle ? TABLE_STYLE_RECIPES[element.tableStyle] : null;
  const accent = element.accentColor || "#2b6bff";
  const accentHex = accent.replace("#", "");
  const onAccent = accentHex.length >= 6 && parseInt(accentHex.slice(0, 2), 16) * 0.299 + parseInt(accentHex.slice(2, 4), 16) * 0.587 + parseInt(accentHex.slice(4, 6), 16) * 0.114 > 150 ? "#0f172a" : "#ffffff";
  const fgRGBA = (a) => {
    const m = (element.fgColor || "#0f172a").match(/^#([0-9a-f]{6})$/i);
    if (!m) return `rgba(15,23,42,${a})`;
    const n = parseInt(m[1], 16);
    return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${a})`;
  };
  const gridColor = recipe?.gridColor ?? fgRGBA(st?.dark ? 0.14 : 0.09);
  const gridStyle = recipe?.dashGrid ? "dashed" : "solid";
  const headerMode = recipe?.headerMode ?? "fill";
  const noVGrid = !!recipe?.rowLinesOnly;
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        background: element.bgColor,
        color: element.fgColor,
        fontSize: element.fontSize,
        fontFamily: st?.font,
        borderRadius: recipe?.radius ?? st?.radius ?? 8,
        overflow: "hidden",
        border: st ? `${st.borderWidth}px solid ${st.border}` : "1px solid rgba(15,23,42,0.12)",
        boxShadow: recipe?.glow ? `0 0 22px ${accent}55` : recipe?.flat ? void 0 : st?.shadow,
        backdropFilter: st?.backdrop,
        WebkitBackdropFilter: st?.backdrop,
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridAutoRows: "minmax(0, 1fr)"
      },
      children: element.rows.map(
        (row, ri) => row.map((cell, ci) => {
          const isHeader = element.headerRow && ri === 0;
          const headerFill = isHeader && headerMode === "fill";
          const headerLine = isHeader && headerMode === "underline";
          return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                padding: `0 ${element.cellPadding ?? 12}px`,
                overflow: "hidden",
                whiteSpace: "nowrap",
                fontWeight: isHeader ? 700 : element.firstColBold && ci === 0 ? 600 : 400,
                background: headerFill ? accent : element.zebra && !isHeader && ri % 2 === 1 ? fgRGBA(recipe?.zebraAlpha ?? 0.05) : "transparent",
                color: headerFill ? onAccent : isHeader && headerMode === "plain" ? accent : element.fgColor,
                textTransform: isHeader && (recipe?.headerUppercase ?? st?.uppercase) ? "uppercase" : void 0,
                letterSpacing: isHeader ? st?.letterSpacing : void 0,
                borderBottom: headerLine ? `2px solid ${accent}` : ri < element.rows.length - 1 ? `${element.gridWidth ?? 1}px ${gridStyle} ${gridColor}` : void 0,
                borderRight: !noVGrid && ci < cols - 1 ? `${element.gridWidth ?? 1}px ${gridStyle} ${gridColor}` : void 0
              },
              children: cell
            },
            ri + "-" + ci,
            false,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 2854,
              columnNumber: 13
            },
            this
          );
        })
      )
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 2829,
      columnNumber: 5
    },
    this
  );
}
function ButtonRender({ element, interactive }) {
  const { setCurrentPage, currentIndex, pages } = useEditor.getState();
  const onClick = () => {
    if (!interactive) return;
    switch (element.action) {
      case "next-slide": {
        const nextIdx = pages.findIndex((p, i) => i > currentIndex && !p.hiddenInPresent);
        if (nextIdx >= 0) setCurrentPage(nextIdx);
        else if (!pages.some((p) => !p.hiddenInPresent) && currentIndex < pages.length - 1)
          setCurrentPage(currentIndex + 1);
        break;
      }
      case "prev-slide": {
        let prevIdx = -1;
        for (let i = currentIndex - 1; i >= 0; i--) {
          if (!pages[i]?.hiddenInPresent) {
            prevIdx = i;
            break;
          }
        }
        if (prevIdx >= 0) setCurrentPage(prevIdx);
        else if (!pages.some((p) => !p.hiddenInPresent) && currentIndex > 0)
          setCurrentPage(currentIndex - 1);
        break;
      }
      case "first-slide":
        setCurrentPage(0);
        break;
      case "last-slide":
        setCurrentPage(pages.length - 1);
        break;
      case "link": {
        const safeHref = isSafeBrowserUrl(element.href);
        if (safeHref) window.open(safeHref, "_blank", "noopener,noreferrer");
        break;
      }
    }
  };
  const btnStyle = {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    background: element.bgColor,
    color: element.fgColor,
    border: `${element.borderWidth}px solid ${element.borderColor}`,
    borderRadius: element.cornerRadius,
    fontFamily: element.fontFamily,
    fontWeight: element.fontWeight,
    fontSize: element.fontSize,
    cursor: interactive ? "pointer" : "move",
    padding: 0,
    boxShadow: element.shadow ? `${element.shadow.x}px ${element.shadow.y}px ${element.shadow.blur}px ${element.shadow.color}` : void 0,
    transition: "transform 0.1s"
  };
  if (!interactive) {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { style: btnStyle, children: element.text }, void 0, false, {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 2956,
      columnNumber: 12
    }, this);
  }
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "button",
    {
      type: "button",
      onMouseDown: (e) => e.stopPropagation(),
      onClick: (event) => {
        event.stopPropagation();
        onClick();
      },
      style: btnStyle,
      children: element.text
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 2959,
      columnNumber: 5
    },
    this
  );
}
function QrRender({ element }) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      className: "grid size-full place-items-center overflow-hidden",
      style: { background: element.bgColor },
      children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        QRCodeSVG,
        {
          value: element.value || " ",
          size: 512,
          fgColor: element.fgColor,
          bgColor: element.bgColor,
          level: "M",
          imageSettings: element.centerImage ? { src: element.centerImage, height: 96, width: 96, excavate: true } : void 0,
          style: { width: "94%", height: "94%" }
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
          lineNumber: 2985,
          columnNumber: 7
        },
        this
      )
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 2981,
      columnNumber: 5
    },
    this
  );
}
const fmtTime = (s) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};
function VideoPresentPlayer({
  element,
  presenting
}) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (ref.current) ref.current.playbackRate = element.rate ?? 1;
  }, [element.rate]);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "video",
    {
      ref,
      src: element.src,
      poster: element.poster,
      muted: element.muted ?? true,
      loop: element.loop ?? true,
      autoPlay: true,
      playsInline: true,
      controls: presenting,
      onLoadedMetadata: (e) => {
        e.currentTarget.playbackRate = element.rate ?? 1;
        if (element.start !== void 0 && e.currentTarget.currentTime < element.start) {
          e.currentTarget.currentTime = element.start;
        }
      },
      onTimeUpdate: (e) => {
        const v = e.currentTarget;
        const s = element.start ?? 0;
        const t = element.end;
        if (t !== void 0 && t > s && v.currentTime >= t) {
          if (v.loop) v.currentTime = s;
          else v.pause();
        }
      },
      style: {
        width: "100%",
        height: "100%",
        objectFit: element.fit ?? "cover",
        display: "block",
        borderRadius: 0
      }
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
      lineNumber: 3020,
      columnNumber: 5
    },
    this
  );
}
function VideoEditReader({ element }) {
  const ref = reactExports.useRef(null);
  const [playing, setPlaying] = reactExports.useState(false);
  const [muted, setMuted] = reactExports.useState(element.muted ?? true);
  const [time, setTime] = reactExports.useState(0);
  const [dur, setDur] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (ref.current) ref.current.playbackRate = element.rate ?? 1;
  }, [element.rate]);
  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "group/video relative size-full", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "video",
      {
        ref,
        src: element.src,
        poster: element.poster,
        muted,
        loop: element.loop ?? true,
        autoPlay: true,
        playsInline: true,
        onLoadedMetadata: (e) => {
          e.currentTarget.playbackRate = element.rate ?? 1;
          setDur(e.currentTarget.duration || 0);
          if (element.start !== void 0 && e.currentTarget.currentTime < element.start) {
            e.currentTarget.currentTime = element.start;
          }
        },
        onTimeUpdate: (e) => {
          setTime(e.currentTarget.currentTime);
          const v = e.currentTarget;
          const s = element.start ?? 0;
          const t = element.end;
          if (t !== void 0 && t > s && v.currentTime >= t) {
            if (v.loop) v.currentTime = s;
            else v.pause();
          }
        },
        onPlay: () => setPlaying(true),
        onPause: () => setPlaying(false),
        style: {
          width: "100%",
          height: "100%",
          objectFit: element.fit ?? "cover",
          display: "block",
          borderRadius: 0
        }
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
        lineNumber: 3075,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        className: "absolute inset-x-1.5 bottom-1.5 z-10 flex items-center gap-2 rounded-lg bg-slate-950/85 px-2 py-1.5 text-white opacity-0 shadow-lg backdrop-blur transition-opacity duration-150 group-hover/video:opacity-100",
        onPointerDown: (e) => e.stopPropagation(),
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: togglePlay,
              className: "grid size-5 shrink-0 place-items-center rounded hover:bg-white/15",
              "aria-label": playing ? "Pause" : "Play",
              children: playing ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Pause, { className: "size-3" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 3123,
                columnNumber: 22
              }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Play, { className: "size-3" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 3123,
                columnNumber: 53
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 3117,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "input",
            {
              type: "range",
              min: element.start ?? 0,
              max: dur || element.end || 0,
              step: 0.05,
              value: time,
              onChange: (e) => {
                const v = ref.current;
                const t = Number(e.target.value);
                setTime(t);
                if (v) v.currentTime = t;
              },
              className: "h-1 min-w-0 flex-1 cursor-pointer accent-white",
              "aria-label": "Seek"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 3125,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "shrink-0 font-mono text-[9px] tabular-nums text-white/90", children: [
            fmtTime(time),
            " / ",
            fmtTime(element.end ?? dur)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
            lineNumber: 3140,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setMuted((m) => !m),
              className: "grid size-5 shrink-0 place-items-center rounded hover:bg-white/15",
              "aria-label": muted ? "Unmute" : "Mute",
              children: muted ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(VolumeX, { className: "size-3" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 3149,
                columnNumber: 20
              }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Volume2, { className: "size-3" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
                lineNumber: 3149,
                columnNumber: 53
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
              lineNumber: 3143,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
        lineNumber: 3113,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/CanvasElement.tsx",
    lineNumber: 3074,
    columnNumber: 5
  }, this);
}
function backgroundStyle(bgColor, bgImage, bgFit) {
  const bg = typeof bgColor === "string" && bgColor ? bgColor : "#ffffff";
  if (bgImage) {
    return {
      backgroundColor: bg.includes("gradient(") ? void 0 : bg,
      backgroundImage: `url(${bgImage})`,
      backgroundSize: bgFit ?? "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat"
    };
  }
  if (bg.includes("gradient(")) return { background: bg };
  return { backgroundColor: bg };
}
function SlideThumbnail({
  page,
  canvasW,
  canvasH,
  className,
  hidePresentElements = false
}) {
  const ref = reactExports.useRef(null);
  const [scale, setScale] = reactExports.useState(0.1);
  const [fontTick, setFontTick] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const sx = el.clientWidth / canvasW;
      const sy = el.clientHeight / canvasH;
      setScale(Math.min(sx, sy) || 0.1);
    };
    fit();
    const obs = new ResizeObserver(fit);
    obs.observe(el);
    return () => obs.disconnect();
  }, [canvasW, canvasH]);
  reactExports.useEffect(() => {
    let alive = true;
    ensureFontsForPages([
      {
        elements: page.elements.flatMap(
          (element) => "fontFamily" in element && element.fontFamily ? [{ fontFamily: element.fontFamily }] : []
        )
      }
    ]).finally(() => {
      if (alive) setFontTick((t) => t + 1);
    });
    document.fonts.ready.then(() => {
      if (alive) setFontTick((t) => t + 1);
    });
    return () => {
      alive = false;
    };
  }, [page]);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      ref,
      "data-slide-thumb": "",
      className: `relative overflow-hidden ${className ?? ""}`,
      style: {
        aspectRatio: `${canvasW} / ${canvasH}`,
        ...backgroundStyle(page.bgColor, page.bgImage, page.bgFit)
      },
      children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          className: "pointer-events-none absolute left-0 top-0",
          style: {
            width: canvasW,
            height: canvasH,
            ...backgroundStyle(page.bgColor, page.bgImage, page.bgFit),
            transform: `scale(${scale})`,
            transformOrigin: "top left"
          },
          children: page.elements.filter((el) => !el.hidden && !(hidePresentElements && el.hideInPresent)).map((el) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CanvasElement, { element: el, scale, preview: true }, el.id, false, {
            fileName: "/app/applet/src/components/editor/SlideThumbnail.tsx",
            lineNumber: 84,
            columnNumber: 13
          }, this))
        },
        fontTick,
        false,
        {
          fileName: "/app/applet/src/components/editor/SlideThumbnail.tsx",
          lineNumber: 70,
          columnNumber: 7
        },
        this
      )
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/SlideThumbnail.tsx",
      lineNumber: 61,
      columnNumber: 5
    },
    this
  );
}
export {
  CanvasElement as C,
  EVENODD_SHAPES as E,
  LUCIDE_ICONS as L,
  SlideThumbnail as S,
  UiRender as U,
  ensureFontFamily as a,
  parseFirstFamily as b,
  STROKE_ONLY_SHAPES as c,
  backgroundStyle as d,
  ensureFontsForPages as e,
  getCustomFontCss as g,
  pathFor as p,
  registerCustomFont as r,
  unregisterCustomFont as u
};
