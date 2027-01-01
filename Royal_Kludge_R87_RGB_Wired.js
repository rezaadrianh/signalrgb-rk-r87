// Royal Kludge R87 RGB Wired (258A:00F6), ANSI TKL.
// Key matrix reference: https://github.com/rnayabed/rangoli/blob/503cdc3b5c630d56b14d7f18533f57e39583a7db/keyboards/258a/configs/f6.json
// Live RGB report format: SignalRGB's built-in Royal Kludge keyboard controller.

// SignalRGB key name, canvas x, canvas y, hardware LED index.
const keys = [
    ["Esc",           0,  0,   0],
    ["F1",            4,  0,  12],
    ["F2",            6,  0,  18],
    ["F3",            8,  0,  24],
    ["F4",           10,  0,  30],
    ["F5",           13,  0,  36],
    ["F6",           15,  0,  42],
    ["F7",           17,  0,  48],
    ["F8",           19,  0,  54],
    ["F9",           22,  0,  60],
    ["F10",          24,  0,  66],
    ["F11",          26,  0,  72],
    ["F12",          28,  0,  78],
    ["Print Screen", 31,  0,  84],
    ["Scroll Lock",  33,  0,  90],
    ["Pause Break",  35,  0,  96],

    ["`",             0,  3,   1],
    ["1",             2,  3,   7],
    ["2",             4,  3,  13],
    ["3",             6,  3,  19],
    ["4",             8,  3,  25],
    ["5",            10,  3,  31],
    ["6",            12,  3,  37],
    ["7",            14,  3,  43],
    ["8",            16,  3,  49],
    ["9",            18,  3,  55],
    ["0",            20,  3,  61],
    ["-_",           22,  3,  67],
    ["=+",           24,  3,  73],
    ["Backspace",    27,  3,  79],
    ["Insert",       31,  3,  85],
    ["Home",         33,  3,  91],
    ["Page Up",      35,  3,  97],

    ["Tab",           1,  5,   2],
    ["Q",             3,  5,   8],
    ["W",             5,  5,  14],
    ["E",             7,  5,  20],
    ["R",             9,  5,  26],
    ["T",            11,  5,  32],
    ["Y",            13,  5,  38],
    ["U",            15,  5,  44],
    ["I",            17,  5,  50],
    ["O",            19,  5,  56],
    ["P",            21,  5,  62],
    ["[",            23,  5,  68],
    ["]",            25,  5,  74],
    ["\\",           28,  5,  80],
    ["Del",          31,  5,  86],
    ["End",          33,  5,  92],
    ["Page Down",    35,  5,  98],

    ["Caps Lock",     1,  7,   3],
    ["A",             4,  7,   9],
    ["S",             6,  7,  15],
    ["D",             8,  7,  21],
    ["F",            10,  7,  27],
    ["G",            12,  7,  33],
    ["H",            14,  7,  39],
    ["J",            16,  7,  45],
    ["K",            18,  7,  51],
    ["L",            20,  7,  57],
    [";",            22,  7,  63],
    ["'",            24,  7,  69],
    ["Enter",        27,  7,  81],

    ["Left Shift",    1,  9,   4],
    ["Z",             5,  9,  10],
    ["X",             7,  9,  16],
    ["C",             9,  9,  22],
    ["V",            11,  9,  28],
    ["B",            13,  9,  34],
    ["N",            15,  9,  40],
    ["M",            17,  9,  46],
    [",",            19,  9,  52],
    [".",            21,  9,  58],
    ["/",            23,  9,  64],
    ["Right Shift",  26,  9,  82],
    ["Up Arrow",     33,  9,  94],

    ["Left Ctrl",     0, 11,   5],
    ["Left Win",      3, 11,  11],
    ["Left Alt",      5, 11,  17],
    ["Space",        13, 11,  35],
    ["Right Alt",    20, 11,  53],
    ["Fn",           23, 11,  59],
    ["Menu",         25, 11,  65],
    ["Right Ctrl",   28, 11,  83],
    ["Left Arrow",   31, 11,  89],
    ["Down Arrow",   33, 11,  95],
    ["Right Arrow",  35, 11, 101],
];

const reportLength = 65;
const reportId = 0x0a;
const reportsPerFrame = 7;
const liveRgbCommand = 0x06;
const firstPayloadLength = reportLength - 4;
const nextPayloadLength = reportLength - 3;
const rgbLength = firstPayloadLength + (reportsPerFrame - 1) * nextPayloadLength;
const black = [0, 0, 0];

export function Name() { return "Royal Kludge R87 RGB Wired"; }
export function VendorId() { return 0x258a; }
export function ProductId() { return 0x00f6; }
export function Publisher() { return "Community"; }
export function Type() { return "hid"; }
export function DeviceType() { return "keyboard"; }
export function Size() { return [36, 12]; }
export function DefaultPosition() { return [240, 120]; }
export function DefaultScale() { return 4; }
export function ImageUrl() { return "https://assets.signalrgb.com/devices/default/keyboards/tkl-keyboard-render.png"; }
export function LedNames() { return keys.map(([name]) => name); }
export function LedPositions() { return keys.map(([, x, y]) => [x, y]); }

export function Validate(endpoint) {
    return endpoint.interface === 1 && endpoint.collection === 5 &&
        endpoint.usage_page === 0xff00 && endpoint.usage === 1;
}

/* global device, lightingMode, forcedColor, shutdownColor, swapRedGreen */
export function ControllableParameters() {
    return [
        { property: "lightingMode", group: "lighting", label: "Lighting Mode", type: "combobox",
            values: ["Canvas", "Forced"], default: "Canvas" },
        { property: "forcedColor", group: "lighting", label: "Forced Color", type: "color",
            min: "0", max: "360", default: "#009bde" },
        { property: "shutdownColor", group: "lighting", label: "Shutdown Color", type: "color",
            min: "0", max: "360", default: "#000000" },
        { property: "swapRedGreen", group: "lighting", label: "Swap Red and Green", type: "boolean",
            default: "false" },
    ];
}

export function Initialize() {
    device.log("RK R87 RGB Wired: 87 keys on HID interface 1, collection 5");
}

export function Render() {
    sendFrame(lightingMode === "Forced" ? parseColor(forcedColor) : null);
}

export function Shutdown(systemSuspending) {
    sendFrame(systemSuspending ? black : parseColor(shutdownColor));
}

function parseColor(hex) {
    const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return match ? match.slice(1).map(channel => parseInt(channel, 16)) : black;
}

function sendFrame(solidColor) {
    const rgb = new Array(rgbLength).fill(0);
    const swap = swapRedGreen === true || swapRedGreen === "true";

    for (const [, x, y, index] of keys) {
        const [red, green, blue] = solidColor || device.color(x, y);
        // The streaming payload reserves one byte before the RGB matrix.
        const offset = 1 + index * 3;
        rgb[offset] = swap ? green : red;
        rgb[offset + 1] = swap ? red : green;
        rgb[offset + 2] = blue;
    }

    const firstHeader = [reportId, reportsPerFrame, 1, liveRgbCommand];
    device.send_report(firstHeader.concat(rgb.slice(0, firstPayloadLength)), reportLength);
    device.pause(2);

    for (let report = 2; report <= reportsPerFrame; report++) {
        device.pause(3);
        const offset = firstPayloadLength + (report - 2) * nextPayloadLength;
        const header = [reportId, reportsPerFrame, report];
        device.send_report(header.concat(rgb.slice(offset, offset + nextPayloadLength)), reportLength);
    }
    device.pause(3);
}
