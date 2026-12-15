// "How to Tie a Tie" — Figma: for 케타 › 2번째 시안 (iPhone 17 - 1…5, 구매페이지)
//
// Illustration layer: [file, x, y, w, h, inset, rotateDeg?, flipY?, innerW?, innerH?]
//   x/y/w/h  — layer box inside the 402×874 frame
//   inset    — CSS inset of the image inside the box (negative = stroke overflow)
//   rotate/flipY/inner — for layers Figma rotates/flips inside a centred box
const EYE = '11.11% 14.82% 25% 14.82%';
const HAIR = '-1.85% -1.42% -1.97% -1.42%';
const HEAD = '-0.97% 7.25% -1.56% 10.96%';
const BROW = '-43.41% -17.6%';

const SLIDES = [
  {
    num: 1, ord: '첫번째', name: '넥타이 걸기',
    desc: '넥타이를 목에 두르고, 넓은 쪽을 좁은 쪽보다 길게 늘어뜨려 주세요.',
    art: [
      ['e448e016fefcc553.png', 140.94, 205, 126.72, 97.2, HAIR],
      ['b13cb6f310fc516e.svg', 183.42, 347.56, 36, 32.4, '-7.84% -7.07% -5.56% -7.06%'],
      ['82138bb41706804f.svg', 154.62, 343.96, 29.88, 153, '-0.99% -5.84% -0.48% -5.77%'],
      ['a69dd11773061e18.svg', 176.94, 345.76, 20.16, 30.24, '-3.61% -4.61% -0.72% -8.41%'],
      ['cc58ce46761aa0fc.svg', 217.26, 345.4, 27.72, 113.04, '-1.36% -6.25% -0.91% -6.09%'],
      ['dcb3c60f2e15a6f7.svg', 205.38, 346.84, 20.88, 30.24, '-2.77% -4.72% -0.2% -8.08%', 180, 1],
      ['c8b8c6f08e8a5a04.svg', 104, 352.6, 61.057, 82.08, '-2.87% -3.86% -2.69% -3.61%'],
      ['25890653ce11b17f.svg', 239.58, 355.48, 57.96, 98.28, '-2.4% -4.06% -2.11% -3.57%', 180, 1],
      ['aa39bcaf700257db.svg', 118.62, 233.08, 165.24, 115.59, HEAD],
      ['fd45e8de0fa648a4.svg', 192.06, 326.68, 20.16, 1.44, '-133.59% -9.54%'],
      ['6562309a78c4a712.svg', 180.54, 282.04, 8.64, 10.08, '0'],
      ['6562309a78c4a712.svg', 221.58, 284.92, 8.64, 10.08, '0'],
      ['185536d2b2d195b7.svg', 179.82, 269.8, 13.32, 5.4, BROW],
      ['58cbf7d8ae7ba614.svg', 217.26, 269.8, 13.32, 5.4, BROW, 180, 1],
      ['1627889eec0de7f2.svg', 199.26, 297.88, 6.48, 6.48, EYE],
    ],
  },
  {
    num: 2, ord: '두번째', name: '교차하기',
    desc: '넓은 쪽을 좁은 쪽 위로 교차시킨 뒤, 좁은 쪽 뒤로 감아 반대편으로 넘겨 주세요.',
    art: [
      ['9b8de5b6142e193c.svg', 211.52, 346.56, 98.823, 150.875, '-1.56% -1.82% -1.19% -2.38%'],
      ['126169b6b0e57f4c.svg', 167.96, 341.88, 48.24, 107.64, '-1.4% -3.36% -1.45% -3.27%'],
      ['c8b8c6f08e8a5a04.svg', 92, 346.56, 61.057, 82.08, '-2.87% -3.86% -2.69% -3.61%'],
      ['3165ce763bc3b85a.svg', 143.84, 342.24, 101.457, 132.465, '-0.84% -1.66% -0.99% -1.77%'],
      ['fc14953e726ff4d3.png', 118.86, 204, 126.72, 97.2, HAIR],
      ['edddf48174a42a64.svg', 161.34, 346.56, 36, 19.8, '-12.84% -7.07% -4.03% -7.06%'],
      ['e21026cba84bcf92.svg', 154.86, 344.76, 20.663, 30.24, '-3.61% -3.21% -0.5% -8.21%'],
      ['49581b721d64935c.svg', 183.3, 345.84, 20.88, 30.24, '-2.77% -3.21% -0.2% -8.08%', 180, 1],
      ['aa39bcaf700257db.svg', 96.54, 232.08, 165.24, 115.59, HEAD],
      ['fd45e8de0fa648a4.svg', 169.04, 324.24, 20.16, 1.44, '-133.59% -9.54%'],
      ['6562309a78c4a712.svg', 158.46, 281.04, 8.64, 10.08, '0'],
      ['6562309a78c4a712.svg', 199.5, 283.92, 8.64, 10.08, '0'],
      ['ea1e1ff6e289d808.svg', 157.7, 264.96, 13.386, 13.078, BROW, 43.42, 0, 13.32, 5.4],
      ['35894ad22e56e746.svg', 194.97, 265.2, 13.731, 12.61, BROW, 140.75, 1, 13.32, 5.4],
      ['1627889eec0de7f2.svg', 177.18, 296.88, 6.48, 6.48, EYE],
      ['1492f8d60b270791.svg', 222.32, 422.88, 45.36, 41.111, '-4.32% -3.97% -4.38% -3.97%'],
      ['921dddb62fed3afe.svg', 266.96, 439.44, 17.248, 36, '-6.22% -10.44% -7% -12.98%'],
      ['019ed66238aebc54.svg', 251.84, 394.8, 5.04, 28.8, '-7.23% -41.34%'],
    ],
  },
  {
    num: 3, ord: '세번째', name: '고리 만들기',
    desc: '넓은 쪽을 목 앞쪽의 고리 아래에서 위로 통과시켜 올려 주세요.',
    art: [
      ['c4b027f280ece498.svg', 203.29, 339.45, 90, 21.96, '-10.8% -2.64% -8.08% -2.11%'],
      ['888ccbc686250ad6.svg', 197.17, 220.69, 87.506, 172.756, '-0.81% -1.79% 0 -0.91%'],
      ['3468138329e21cd2.svg', 163.33, 353.49, 42.48, 116.871, '0.59% -3.59% -1.27% -3.91%'],
      ['795c6c5f85ee2a68.svg', 85.21, 440.25, 65.52, 49.32, '-0.96% -1.38% -5.1% -3.8%'],
      ['b9d889f055a5d05c.svg', 133.45, 402.09, 64.698, 63, '-2.86% -2.78% -2.22% -2.48%'],
      ['dbf3680357fded60.svg', 177.01, 412.89, 16.2, 0.36, '-510.98% -11.36%'],
      ['27fbe92aab884658.svg', 183.13, 422.21, 10.098, 1.051, '-267.18% -19.08%', -1.89, 0, 10.08, 0.72],
      ['1e79b42f44aa7444.svg', 182.41, 432.69, 10.084, 2.087, '-267.18% -19.08%', -7.83, 0, 10.08, 0.72],
      ['fc14953e726ff4d3.png', 106.09, 221.01, 126.72, 97.2, HAIR],
      ['edddf48174a42a64.svg', 155.05, 360.69, 36, 19.8, '-12.84% -7.07% -4.03% -7.06%'],
      ['aa0c8e6226c8bec0.svg', 139.57, 345.57, 62.28, 52.06, '13.08% -1.58% -3.46% -2.43%'],
      ['e21026cba84bcf92.svg', 148.57, 358.89, 20.663, 30.24, '-3.61% -3.21% -0.5% -8.21%'],
      ['49581b721d64935c.svg', 177.01, 359.97, 20.88, 30.24, '-2.77% -3.21% -0.2% -8.08%', 180, 1],
      ['aa39bcaf700257db.svg', 83.77, 249.09, 165.24, 115.59, HEAD],
      ['2254823ae5207e38.svg', 159.01, 337.55, 20.337, 4.618, '-69.27% -10.67% -28.12% -10.83%', -4.19, 0, 20.16, 3.153],
      ['8fb0517b75e32661.svg', 145.69, 298.05, 8.64, 10.08, '0'],
      ['8fb0517b75e32661.svg', 186.73, 300.93, 8.64, 10.08, '0'],
      ['9efc4d934bd2ced0.svg', 164.41, 313.89, 6.48, 6.48, EYE],
      ['95bc311be1903457.svg', 249.01, 270.33, 88.956, 156.96, '-0.13% -2.02% -1.57% -2.77%'],
      ['31bf6cfbeeca28b0.svg', 294.01, 305.61, 24.84, 4.792, '-51.29% -9.9% -37.55% -8.5%'],
      ['6b58811ef76be325.svg', 246.85, 390.21, 1.8, 87.48, '-2.1% -102.04%'],
      ['45b32f2b754ff220.svg', 65, 370.77, 74.569, 117.36, '-2.03% -3.2% -1.59% -2.41%'],
      ['60aa15b7d7f24e4b.svg', 255.51, 213, 61.537, 71.007, '-2.54% -2.25% -2.26% -2.92%'],
      ['8a8e5587d8dd761b.svg', 260.89, 223.89, 18.36, 11.88, '-18.37% -11.89% -21.23% -13.74%'],
      ['f5f3864800902c05.svg', 264.49, 237.93, 16.56, 12.96, '-16.84% -13.18% -19.46% -15.23%'],
      ['ceef2ace8b1fe7ec.svg', 274.57, 249.09, 12.6, 9.36, '-23.32% -17.32% -26.95% -20.02%'],
      ['b556120ecfce2065.svg', 146.86, 284.28, 13.386, 13.078, BROW, 43.42, 0, 13.32, 5.4],
      ['35894ad22e56e746.svg', 184.13, 284.51, 13.731, 12.61, BROW, 140.75, 1, 13.32, 5.4],
    ],
  },
  {
    num: 4, ord: '네번째', name: '매듭 완성하기',
    desc: '넓은 쪽을 앞쪽에 생긴 고리 안으로 위에서 아래로 통과시킨 뒤, 아래로 당겨 매듭을 조여 주세요.',
    art: [
      ['8c86fa6d0ba67cc1.svg', 229.08, 343.16, 108.251, 156.34, '-1.49% -1.66% -1.15% -2.16%'],
      ['3c3bc8db728b9f25.svg', 178.75, 335.24, 49.966, 114.153, '0.6% -3.05% -1.51% -3.2%'],
      ['c0c2d4198d49e586.svg', 165.72, 327.32, 59.04, 52.06, '-0.92% -1.66% -3.46% -1.69%'],
      ['fc14953e726ff4d3.png', 137.28, 197, 126.72, 97.2, HAIR],
      ['edddf48174a42a64.svg', 180.48, 337.76, 36, 19.8, '-12.84% -7.07% -4.03% -7.06%'],
      ['e8f059cab84a1c25.svg', 174, 335.96, 20.16, 30.24, '-3.61% -3.59% -0.72% -8.41%'],
      ['bb29818ae78d83ac.svg', 202.44, 337.04, 20.88, 30.24, '-2.77% -3.21% -0.2% -8.08%', 180, 1],
      ['aa39bcaf700257db.svg', 114.96, 225.08, 165.24, 115.59, HEAD],
      ['6562309a78c4a712.svg', 176.88, 274.04, 8.64, 10.08, '0'],
      ['6562309a78c4a712.svg', 217.92, 276.92, 8.64, 10.08, '0'],
      ['f59e12aa18a22ede.svg', 175.71, 258.8, 14.219, 11.409, BROW, 30.47, 0, 13.32, 5.4],
      ['374fcaeec17a570e.svg', 213.12, 258.9, 14.265, 11.194, BROW, 150.92, 1, 13.32, 5.4],
      ['1627889eec0de7f2.svg', 195.6, 289.88, 6.48, 6.48, EYE],
      ['a18c22a70f1ab414.svg', 289.56, 453.68, 8.311, 37.08, '-6.85% -21.68% -6.4% -30.57%'],
      ['97358a1c60068558.svg', 131.52, 441.8, 23.479, 30.403, '-7.91% -26.71% -6.71% -37.75%', 146.13, 1, 6.729, 32.101],
      ['883b8d4c2e580f07.svg', 271.2, 388.88, 9, 61.92, '-3.34% -22.98% -3.95% -11.08%'],
      ['3f19f304a974e614.svg', 65, 344.96, 109.356, 156.24, '-1.48% 0 1.29% -1.65%'],
      ['a92d195c55cf2afe.svg', 159.96, 415.16, 53.28, 43.366, '-4.15% -2.63% -2.33% -2.97%'],
      ['26e5a2cbf7dbc52f.svg', 192.72, 362.96, 63.986, 141.001, '-1.26% -2.5% -0.64% -1.86%'],
      ['c3bb78fa3c559607.svg', 212.31, 433.57, 63.742, 58.783, '-2.59% -3.03% -2.71% -3.03%', -4.71, 0, 59.502, 54.079],
      ['0d90f006899f1e52.svg', 114.96, 415.16, 7.92, 30.96, '-7.07% -27.65%'],
      ['bafcaf7ca8d4e86a.svg', 190.87, 311.7, 20.367, 7.407, '-69.27% -10.67% -28.12% -10.83%', -12.39, 0, 20.16, 3.153],
      ['abc85a10109f7870.svg', 211.85, 310.95, 3.037, 2.197, '-227.15% -57.06%', 30, 0, 3.062, 0.769],
    ],
  },
  {
    num: 5, ord: '다섯번째', name: '내 맘대로',
    desc: '사실 모든 순서는 중요하지 않아요 그냥 내 맘대로, 내 멋대로 !',
    // Figma: "iPhone 17 - 5 수정프레임" (1158:192), in Figma layer order (bottom → top)
    art: [
      ['14c3ae174a39c113.svg', 210, 313, 141, 202, '-1.22% -1.79% -0.14% -0.26%'],
      ['1fce734245d7c404.svg', 38.5, 310.5, 116.5, 203, '-1.21% -0.38% 0 -2.14%'],
      ['42173f35006f2b5c.svg', 180.5, 410.5, 0, 20.5, '0 -1.86px'],
      ['2eff3ff26b3bf8b2.svg', 163.5, 391.5, 34.5, 19, '-6.42% -4.07% -9.79% -4.08%'],
      ['b939680baae82204.svg', 185, 389.5, 24, 32.049, '-2.04% -7.78% -5.8% -4.23%'],
      ['075eab7932cd679f.png', 115.09, 243.93, 131.098, 100.558, HAIR],
      ['6c2a746df7995fbe.svg', 92, 272.98, 170.949, 119.583, HEAD],
      ['1cb49c2d7e9b78cf.svg', 168.5, 359.38, 19.219, 15.642, '-10.46% -3.88% -3.86% -2.52%'],
      ['e6bd0015c21a7602.svg', 155.31, 310.97, 13.78, 5.587, BROW, 0, 1],
      ['b8491fe991a7bbf5.svg', 194.05, 310.97, 13.78, 5.587, BROW, 180, 0],
      ['4d3001fa6bbe7b2e.svg', 193.48, 324.7, 12.971, 10.9, '-24.28% 3.49% -24.35% -19.87%', -175.94, 0, 12.29, 10.056],
      ['b0c3d36b420d3d99.svg', 155.3, 322.96, 13.363, 11.399, '-24.28% 3.49% -24.35% -19.87%', 6.59, 1, 12.29, 10.056],
      ['d9609459fa361d79.svg', 175.43, 340.02, 6.704, 6.704, EYE],
      ['f5b44ddee01df3a2.png', 235.54, 197, 88.762, 126.9, '-1.54% -2.37%', -4.98, 0, 78.593, 120.531],
      ['4fae7c4f8316cf78.png', 115.36, 242.74, 129.691, 47.091, '-4.6% -1.19% -2.41% -1.18%', -4.98, 0, 127.027, 36.198],
      ['90e2fc37c6e5543a.svg', 232.56, 264.78, 22.651, 25.403, '-7.86% -9.01%', -4.98, 0, 20.671, 23.698],
      ['38a1c5ef12351b64.svg', 154.5, 389.5, 22, 32.5, '-0.18% -5.07% -5.72% -8.45%'],
      ['339b37c034b7aa34.svg', 316.83, 263.49, 20.173, 50.008, '-3.72% -10.76% -1.55% -9.22%'],
      ['9200629c6440a694.svg', 327, 254, 42.12, 73, '-2.55% -4.41% -1.08% -3.49%'],
      ['013c84ab7f6ab483.svg', 55.12, 265.49, 20.173, 47.508, '-3.92% -10.76% -1.14% -9.22%', 180, 1],
      ['341c02f22b8eebbb.svg', 23, 256, 42.12, 66.5, '-2.8% -4.41% -1.03% -3.49%', 180, 1],
      ['f5b53db1d325f3f3.svg', 341, 212.5, 7, 22, '-2.56% -25.32%'],
      ['dda49ffc4ebc6bc1.svg', 355.5, 227, 15.5, 14, '-9.86% -8.04%'],
      ['e4eae504cc75d888.svg', 44, 212.5, 9, 22.5, '-3.07% -19.19%'],
      ['19f73f14a08d77ca.svg', 21, 225.5, 14.5, 16.5, '-7.44% -9.64%'],
      ['54dd1272071e88c8.svg', 55, 264, 3, 5, '-19.24% -53.45%'],
      ['2b7df8c860c26e7f.svg', 52, 277, 7.5, 5.573, '-12.04% -23.27% -33.55% -4.89%'],
      ['648152ec113b58c7.svg', 42, 270, 8.915, 19.5, '-6.56% -21.05% -9.41% -4%'],
      ['99e8893ae5ab2eeb.svg', 33, 277.5, 10.04, 15.772, '-7.59% -18.63% -11.88% -17.29%'],
      ['87bec529e0f14cd1.svg', 334.5, 262, 3, 5, '-19.24% -53.45%', 180, 1],
      ['5df79ece9d74a626.svg', 333, 275, 7.5, 5.573, '-12.04% -23.27% -33.55% -4.89%', 180, 1],
      ['f2c48c877ff3107b.svg', 341.59, 268, 8.915, 19.5, '-6.56% -21.05% -9.41% -4%', 180, 1],
      ['494619336f05a5e3.svg', 349.46, 275.5, 10.04, 15.772, '-7.59% -18.63% -11.88% -17.29%', 180, 1],
    ],
  },
];

const px = (n) => `${n}px`;


// ---------------------------------------------------------------------------
// Morph roles — which body part each layer is, in the same order as `art`.
// Layers sharing a role in neighbouring steps glide from one pose to the next;
// the rest dissolve in/out in place.
// ---------------------------------------------------------------------------
const ROLES = [
  ['hair', 'collar', 'tieA', 'collarL', 'tieB', 'collarR', 'bodyL', 'bodyR', 'head', 'mouth',
    'eyeL', 'eyeR', 'browL', 'browR', 'nose'],
  ['bodyR', 'tieB', 'bodyL', 'tieA', 'hair', 'collar', 'collarL', 'collarR', 'head', 'mouth',
    'eyeL', 'eyeR', 'browL', 'browR', 'nose', 'hand2', 'cuffR', 'handLine'],
  ['tieC', 'tieA', 'tieB', 'cuffL', 'hand', 'f1', 'f2', 'f3', 'hair', 'collar', 'knot', 'collarL',
    'collarR', 'head', 'mouth', 'eyeL', 'eyeR', 'nose', 'bodyR', 'cuffR', 'bodyLine', 'bodyL',
    'hand2', 'g1', 'g2', 'g3', 'browL', 'browR'],
  ['bodyR', 'tieB', 'knot', 'hair', 'collar', 'collarL', 'collarR', 'head', 'eyeL', 'eyeR', 'browL',
    'browR', 'nose', 'cuffR', 'cuffL', 'bodyLine', 'bodyL', 'hand', 'tieA', 'hand2', 'armLine',
    'mouth', 'mouth2'],
  ['bodyR', 'bodyL', 'collarLine', 'collar', 'collarR', 'hair', 'head', 'mouth', 'browL', 'browR',
    'eyeR', 'eyeL', 'nose', 'band1', 'band2', 'band3', 'collarL', 'cuffR', 'hand2', 'cuffL', 'hand',
    'g1', 'g2', 'f1', 'f2', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
];

// Paint order: body behind, head and face on top (keeps overlaps like the Figma frames)
const Z = ['bodyLine', 'bodyLine2', 'bodyL', 'bodyR', 'armLine', 'cuffL', 'cuffR', 'tieB', 'tieA',
  'tieC', 'collar', 'collarL', 'collarR', 'knot', 'hand', 'f1', 'f2', 'f3', 'hand2', 'handLine',
  'g1', 'g2', 'g3', 'hair', 'head', 'eyeL', 'eyeR', 'browL', 'browR', 'nose', 'mouth', 'mouth2',
  'band2', 'band1', 'band3'];

const STEPS = SLIDES.map((s, i) => {
  if (ROLES[i].length !== s.art.length) console.warn(`role count mismatch on step ${i + 1}`);
  const byRole = {};
  s.art.forEach(([file, x, y, w, h, inset, rot = 0, flipY = 0, iw, ih], k) => {
    byRole[ROLES[i][k]] = { file, x, y, w, h, inset, rot, flipY, iw: iw ?? w, ih: ih ?? h };
  });
  return byRole;
});

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => t * t * (3 - 2 * t); // smoothstep
// Drawings swap in one clean cut at the midpoint — no crossfade, so two poses are
// never visible on top of each other. Matching parts still glide the whole way.
const SWAP = (raw) => (raw < 0.5 ? 0 : 1);

// ---- DOM ----
const phone = document.getElementById('phone');
const track = document.getElementById('track');
const artEl = document.getElementById('art');
const textEl = document.getElementById('texts');
const numEl = document.getElementById('nums');
const titleEl = document.getElementById('title');
const loadingEl = document.getElementById('loading');
const dotsEl = document.getElementById('dots');
// one scroll page = the scroller's own width (402 on desktop, screen width on mobile)
let W = 402;
const PAGES = SLIDES.length + 1; // + loading screen

// one sprite per (step, role)
function makeSprite(L, parent = artEl) {
  const box = document.createElement('div');
  box.className = 'layer rot';
  // Fixed size, set once: motion is done with transforms only, so the browser
  // rasterises each drawing a single time and never redraws it mid-motion.
  Object.assign(box.style, { left: px(L.x), top: px(L.y), width: px(L.w), height: px(L.h) });
  const inner = document.createElement('div');
  inner.className = 'inner';
  Object.assign(inner.style, { width: px(L.iw), height: px(L.ih) });
  inner.style.scale = L.flipY ? '1 -1' : '1 1';
  inner.style.rotate = `${L.rot}deg`;
  const pad = document.createElement('div');
  pad.className = 'pad';
  pad.style.inset = L.inset;
  const img = document.createElement('img');
  img.src = `assets/${L.file}`;
  img.alt = '';
  img.draggable = false;
  pad.append(img);
  inner.append(pad);
  box.append(inner);
  parent.append(box);
  return { box, inner, L, rot: L.rot };
}

// Mobile: steps 1–4 illustrations sit a little lower (closer to the text).
// Step 5's art is taller (fists, headband), so it stays put.
const ART_DY_MOBILE = [20, 20, 20, 20, 0];
let artNudge = false; // set by fit() when the mobile layout is active
const sprites = STEPS.map((byRole, si) => {
  const out = {};
  for (const role of Object.keys(byRole)) {
    out[role] = makeSprite(byRole[role]);
    out[role].dy = ART_DY_MOBILE[si] || 0;
  }
  return out;
});
// decode every illustration up front so no step waits on image decoding
document.querySelectorAll('#art img').forEach((img) => img.decode && img.decode().catch(() => {}));

// apply paint order
// Per-step overrides: roles listed here are lifted to the top (in this order)
const Z_TOP = {
  2: ['tieB', 'tieA', 'knot', 'hand', 'f1', 'f2', 'f3', 'hand2', 'g1', 'g2', 'g3'], // step 3: tie over the body
};
// steps whose paint order is simply their art order (taken straight from Figma)
const Z_NATIVE = new Set([4]);
sprites.forEach((set, si) => {
  if (Z_NATIVE.has(si)) {
    ROLES[si].forEach((role, k) => set[role] && (set[role].box.style.zIndex = k));
    return;
  }
  const top = Z_TOP[si] || [];
  const order = Z.filter((r) => !top.includes(r)).concat(top);
  order.forEach((role, z) => set[role] && (set[role].box.style.zIndex = z));
});

// Sprites of the steps next to the current one are never fully hidden: they sit at
// an invisible opacity so the browser has already decoded and painted them before
// they fade in (otherwise the first frame of a busy step, e.g. step 3, hitches).
const WARM = 0.001;
function place(sp, g, rot, opacity, warm = false) {
  const { box, inner, L } = sp;
  if (opacity <= WARM && !warm) {
    if (box.style.visibility !== 'hidden') box.style.visibility = 'hidden';
    return;
  }
  box.style.visibility = 'visible';
  box.style.opacity = opacity >= 1 ? 1 : Math.max(opacity, WARM);
  g = g || L;
  // move/stretch the fixed-size box from its own spot to g (transform-origin 0 0)
  const sx = L.w ? g.w / L.w : 1, sy = L.h ? g.h / L.h : 1;
  const dy = artNudge ? sp.dy : 0;
  box.style.transform = `translate3d(${g.x - L.x}px, ${g.y - L.y + dy}px, 0) scale(${sx}, ${sy})`;
  if (rot !== sp.rot) { inner.style.rotate = `${rot}deg`; sp.rot = rot; }
}

const geo = (L) => ({ x: L.x, y: L.y, w: L.w, h: L.h });

function renderArt(p) {
  const i = Math.min(Math.floor(p), SLIDES.length - 1);
  const raw = p - i;
  const A = STEPS[i];
  const B = STEPS[i + 1]; // undefined past the last step → everything fades out
  const fadeAll = !B ? 1 - SWAP(raw) : 1; // into the loading screen: same clean cut

  sprites.forEach((set, si) => {
    for (const role in set) {
      const sp = set[role];
      const warm = si >= i - 1 && si <= i + 2; // neighbouring steps stay pre-painted
      if (si !== i && si !== i + 1) { place(sp, null, sp.L.rot, 0, warm); continue; }
      const a = A[role], b = B && B[role];
      const mine = si === i ? a : b;
      if (!mine) { place(sp, null, 0, 0, warm); continue; }

      // geometry: glide toward the matching part in the other pose
      // no in-between poses: every drawing stays exactly where Figma has it
      const g = geo(mine);
      // rotation: interpolate only when both share orientation and the turn is small
      const rot = mine.rot;

      // Every drawing change (swapped parts AND parts that only exist on one side)
      // happens in the SAME short window around the midpoint — where the step
      // number/text switches — so no line shows up earlier or later than the rest.
      let o;
      o = si === i ? 1 - SWAP(raw) : SWAP(raw); // every part switches in the same frame
      place(sp, g, rot, o * fadeAll, warm);
    }
  });
}

// ---- text ----
const textBlocks = SLIDES.map((s) => {
  const el = document.createElement('div');
  el.className = 'step-text';
  el.innerHTML = `
    <div class="step-label"><small>${s.ord}</small><strong>${s.name}</strong></div>
    <p class="desc">${s.desc}</p>`;
  textEl.append(el);
  const num = document.createElement('span');
  num.textContent = s.num;
  numEl.append(num);
  return { el, num };
});

function renderText(p) {
  // step text/number switch instantly at the halfway point — no fade
  const active = Math.min(SLIDES.length - 1, Math.round(p));
  textBlocks.forEach(({ el, num }, i) => {
    const on = i === active ? '1' : '0';
    el.style.opacity = on;
    num.style.opacity = on;
  });
  const end = SWAP(p - (SLIDES.length - 1)); // loading screen cuts in at the midpoint
  document.getElementById('step').style.opacity = 1 - end;
  titleEl.style.opacity = 1 - end;
  loadingEl.style.opacity = end;
  if (end === 1) startLoading(); else stopLoading();
}

// ---- loading: the blade rolls up into a spinning roll, then springs back ----
// Figma 로딩1 (unrolled) → 로딩3 (rolled). The knot never moves. The blade is the
// 로딩1 drawing; the roll is drawn live (tie stripes + a spiral end) so it can
// actually turn while it winds up the tie.
const SVGNS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, parent) => {
  const n = document.createElementNS(SVGNS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
};
const TIE = { x: 170, y: 318, w: 61.86, h: 227.172 };       // 로딩1 blade box
const TIE_PURPLE = '#4a203d', TIE_TEAL = '#47a2a5', INK = '#000';
const STRIPE_P = 8.25;                                        // stripe period on the tie
// blade outline (local coords of the 로딩1 vector) → left/right edge at any height
const BLADE_PATH = 'M 18.77 0 C 14.91 15.01 6.88 54.59 5.56 92.79 C 4.23 130.99 1.3 175.87 0 193.54 C 8.11 204.75 25.34 227.17 29.43 227.17 C 33.51 227.17 52.75 204.75 61.86 193.54 C 59.06 138.94 51.05 23.78 41.44 0 Z';
const EDGE = (() => {
  const p = svgEl('path', { d: BLADE_PATH });
  const tmp = svgEl('svg', { width: 0, height: 0, style: 'position:absolute' }, document.body);
  tmp.appendChild(p);
  const len = p.getTotalLength(), rows = [];
  for (let i = 0; i <= 1200; i++) {
    const q = p.getPointAtLength((len * i) / 1200), y = Math.round(q.y);
    const r = rows[y] || (rows[y] = [q.x, q.x]);
    r[0] = Math.min(r[0], q.x); r[1] = Math.max(r[1], q.x);
  }
  tmp.remove();
  return (y) => rows[Math.max(0, Math.min(rows.length - 1, Math.round(y)))] || [0, TIE.w];
})();
const ROLL_END = 34;            // 로딩3: blade meets the roll ~34px under the knot
const L_MAX = TIE.h - ROLL_END; // length of tie wound up at the end
const R_CORE = 3, R_MAX = 34;   // roll radius: core → 로딩3 roll (≈68 tall)
const THICK = ((R_MAX * R_MAX - R_CORE * R_CORE) * Math.PI) / L_MAX; // so the spiral area grows to R_MAX
const GAP_START = 15.5, GAP_END = 14;

// timeline (ms)
const LOAD_UP = 1700, LOAD_HOLD = 420, LOAD_DROP = 520, LOAD_SETTLE = 700, LOAD_REST = 250;
const LOAD_LOOPS = 2;

const loadArtEl = document.getElementById('loadArt');
const loadTextEl = document.getElementById('loadText');
const svg = svgEl('svg', { viewBox: '0 0 402 874', width: 402, height: 874, class: 'load-svg' }, loadArtEl);
const defs = svgEl('defs', {}, svg);
const stripes = svgEl('pattern', { id: 'tieStripes', patternUnits: 'userSpaceOnUse', width: 40, height: STRIPE_P }, defs);
svgEl('rect', { width: 40, height: STRIPE_P, fill: TIE_PURPLE }, stripes);
svgEl('rect', { y: 0, width: 40, height: 2.6, fill: TIE_TEAL }, stripes);
const bladeClip = svgEl('clipPath', { id: 'bladeClip' }, defs);
const bladeClipRect = svgEl('rect', { x: 0, y: 0, width: 402, height: 874 }, bladeClip);
// blade (로딩1 drawing, pad insets from Figma)
const blade = svgEl('g', { 'clip-path': 'url(#bladeClip)' }, svg);
const bladeImg = svgEl('image', { href: 'assets/e6a46b4eb24b63dd.png', x: TIE.x - 0.0414 * TIE.w, y: TIE.y - 0.011 * TIE.h, width: TIE.w * 1.0826, height: TIE.h * 1.022, preserveAspectRatio: 'none' }, blade);
// roll
const roll = svgEl('g', {}, svg);
const rollBody = svgEl('rect', { fill: 'url(#tieStripes)', stroke: INK, 'stroke-width': 4.6 }, roll);
const rollFace = svgEl('ellipse', { fill: TIE_PURPLE, stroke: INK, 'stroke-width': 4.2 }, roll);
const rollSpiral = svgEl('path', { fill: 'none', stroke: INK, 'stroke-width': 3, 'stroke-linecap': 'round' }, roll);
// knot (로딩1–3: fixed)
svgEl('image', { href: 'assets/6541340f778b5a89.svg', x: 176 - 0.0535 * 47.146, y: 283 - 0.0643 * 38.888, width: 47.146 * 1.1071, height: 38.888 * 1.1315, preserveAspectRatio: 'none' }, svg);

function spiralPath(cx, cy, rx, ry, turns, angle) {
  let d = '';
  const steps = 64;
  for (let i = 0; i <= steps; i++) {
    const k = i / steps, a = angle + k * turns * 2 * Math.PI, rr = 0.92 - 0.82 * k;
    d += (i ? ' L ' : 'M ') + (cx + rx * rr * Math.cos(a)).toFixed(2) + ' ' + (cy + ry * rr * Math.sin(a)).toFixed(2);
  }
  return d;
}

// L: wound length (0 = flat, L_MAX = 로딩3). L < 0 = blade stretched past full length.
function drawLoading(L) {
  const wound = Math.max(0, Math.min(L_MAX, L));
  const stretch = L < 0 ? 1 - L / TIE.h : 1;
  const r = wound > 0 ? Math.sqrt(R_CORE * R_CORE * Math.min(1, wound / 6) + (wound * THICK) / Math.PI) : 0;
  const cut = TIE.h - wound;                 // where the blade enters the roll (local y)
  // the roll is as wide as the widest part already wound into it
  const [l0, r0] = EDGE(cut);
  const [lT, rT] = EDGE(Math.min(TIE.h - 4, Math.max(cut, 193.5)));
  const wl = Math.min(l0, wound > 0 ? lT : l0), wr = Math.max(r0, wound > 0 ? rT : r0);
  const x1 = TIE.x + wl - 1.5, x2 = TIE.x + wr + 1.5;
  const top = TIE.y + cut - 2;
  // blade: hidden under the roll, stretched on the bounce
  bladeClipRect.setAttribute('height', TIE.y + cut + Math.min(r, 6)); // clip lives in the blade's own (stretched) space
  blade.setAttribute('transform', `translate(0 ${TIE.y}) scale(1 ${stretch}) translate(0 ${-TIE.y})`);
  if (r < 0.5) {
    roll.setAttribute('visibility', 'hidden');
  } else {
    roll.setAttribute('visibility', 'visible');
    const h = 2 * r, faceRx = Math.max(2, r * 0.42);
    Object.entries({ x: x1, y: top, width: Math.max(1, x2 - x1), height: h, rx: Math.min(r, (x2 - x1) / 2), ry: r })
      .forEach(([k, v]) => rollBody.setAttribute(k, v));
    // stripes turn with the roll: the surface slides as the roll climbs
    stripes.setAttribute('patternTransform', `translate(0 ${(-wound * 0.9) % STRIPE_P})`);
    const fx = x2 - faceRx * 0.35, fy = top + r;
    rollFace.setAttribute('cx', fx); rollFace.setAttribute('cy', fy);
    rollFace.setAttribute('rx', faceRx); rollFace.setAttribute('ry', r);
    const angle = wound / Math.max(r, 4);    // radians turned so far
    rollSpiral.setAttribute('d', spiralPath(fx, fy, faceRx, r, Math.max(1, r / 9), angle));
  }
  // "Loading" stays just under the lowest point
  const bottom = r >= 0.5 ? top + 2 * r : TIE.y + TIE.h * stretch;
  const gap = GAP_START + (wound / L_MAX) * (GAP_END - GAP_START);
  loadTextEl.style.transform = `translate3d(0, ${bottom + gap}px, 0)`;
}
drawLoading(0);

const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
const easeInQuad = (t) => t * t;

let loadRaf = 0, loadStart = 0, loadPlaying = false;
function loadFrame(now) {
  const loopLen = LOAD_UP + LOAD_HOLD + LOAD_DROP + LOAD_SETTLE + LOAD_REST;
  const el = now - loadStart;
  if (el >= loopLen * LOAD_LOOPS) { drawLoading(0); loadRaf = 0; return; }
  let t = el % loopLen, L;
  if (t < LOAD_UP) L = L_MAX * easeInOutSine(t / LOAD_UP);                 // wind up
  else if ((t -= LOAD_UP) < LOAD_HOLD) L = L_MAX;                           // hold
  else if ((t -= LOAD_HOLD) < LOAD_DROP) L = L_MAX * (1 - easeInQuad(t / LOAD_DROP)); // drops & unrolls
  else if ((t -= LOAD_DROP) < LOAD_SETTLE) {                                // spring at full length
    const u = t / LOAD_SETTLE;
    L = -34 * Math.exp(-4.2 * u) * Math.abs(Math.sin(Math.PI * 3 * u)); // bounces: stretch, settle, smaller stretch
  } else L = 0;
  drawLoading(L);
  loadRaf = requestAnimationFrame(loadFrame);
}
function startLoading() {
  if (loadPlaying) return;
  loadPlaying = true;
  loadStart = performance.now();
  loadRaf = requestAnimationFrame(loadFrame);
}
function stopLoading() {
  if (!loadPlaying) return;
  loadPlaying = false;
  cancelAnimationFrame(loadRaf);
  drawLoading(0);
}

// ---- page indicator (Figma "Frame 27"): dot 12px, active pill 26px, gap 10px ----
const DOT = 12, PILL = 26;
const OFF = [217, 217, 217], ON = [26, 26, 26]; // #D9D9D9 → #1A1A1A
const dots = SLIDES.map(() => dotsEl.appendChild(document.createElement('span')));

function renderDots(p) {
  dots.forEach((d, i) => {
    const t = Math.max(0, 1 - Math.abs(p - i));
    d.style.width = `${DOT + (PILL - DOT) * t}px`;
    d.style.background = `rgb(${OFF.map((o, k) => Math.round(o + (ON[k] - o) * t))})`;
  });
  dotsEl.style.opacity = clamp01(SLIDES.length - p);
  dotsEl.setAttribute('aria-label', `${Math.min(SLIDES.length, Math.round(p) + 1)} / ${SLIDES.length}`);
}

// ---- scroll input: an invisible snapping strip drives one continuous progress value ----
for (let i = 0; i < PAGES; i++) track.appendChild(document.createElement('div')).className = 'page';

const page = () => track.scrollLeft / W;
let frame = 0;
function render() {
  frame = 0;
  const p = Math.max(0, Math.min(PAGES - 1, page()));
  renderArt(p);
  renderText(p);
  renderDots(p);
}
render();

function go(i) {
  const target = Math.max(0, Math.min(PAGES - 1, i));
  track.scrollTo({ left: target * W, behavior: 'smooth' });
}

let settleTimer;
const HAS_SCROLLEND = 'onscrollend' in window;
track.addEventListener('scroll', () => {
  if (!frame) frame = requestAnimationFrame(render);
  if (HAS_SCROLLEND) return;
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settle, 250);
}, { passive: true });
// Safety net if a scroll ever rests between steps; never runs while the snap is animating
function settle() {
  if (drag) return;
  const p = page();
  if (Math.abs(p - Math.round(p)) > 0.01) go(Math.round(p));
}
track.addEventListener('scrollend', settle);

// Layout: framed phone on desktop, full-bleed on mobile
const scene = document.getElementById('scene');
const mobile = matchMedia('(max-width: 600px)');
const probe = document.body.appendChild(document.createElement('div'));
probe.className = 'safe-probe';
// frame area used to fit/centre the scene on mobile (title y≈110 → old dots y=813).
// Kept as-is so moving the dots up (CSS) doesn't re-centre everything else.
const CONTENT_TOP = 100, CONTENT_BOTTOM = 833;
const MOBILE_SHIFT = 90; // move the whole scene down (screen px), limited so the dots stay clear of the bottom bar
const DOTS_BOTTOM = 788; // mobile dots: top 776 + 12

function fit() {
  const at = page();
  artNudge = mobile.matches;
  if (mobile.matches) {
    phone.style.setProperty('--fit', 1);
    const vw = phone.clientWidth, vh = phone.clientHeight;
    const ps = getComputedStyle(probe);
    const top = parseFloat(ps.paddingTop) || 0;
    // touch phones: leave room for Safari's floating bottom toolbar
    const toolbar = matchMedia('(pointer: coarse)').matches ? 56 : 16;
    const bottom = (parseFloat(ps.paddingBottom) || 0) + toolbar;
    const avail = vh - top - bottom;
    const span = CONTENT_BOTTOM - CONTENT_TOP;
    const s = Math.min(vw / 402, avail / span);
    scene.style.setProperty('--ss', s);
    scene.style.setProperty('--sx', `${(vw - 402 * s) / 2}px`);
    const centred = top + (avail - span * s) / 2 - CONTENT_TOP * s;
    const lowest = vh - bottom - DOTS_BOTTOM * s; // dots may not go below this
    scene.style.setProperty('--sy', `${Math.min(centred + MOBILE_SHIFT, Math.max(centred, lowest))}px`);
  } else {
    phone.style.setProperty('--fit', Math.min(1, innerWidth / 402, innerHeight / 874));
    ['--ss', '--sx', '--sy'].forEach((v) => scene.style.removeProperty(v));
  }
  W = track.clientWidth || 402;
  // keep the same step in view after a size change
  if (Number.isFinite(at)) track.scrollLeft = Math.round(at) * W;
  render();
}
addEventListener('resize', fit);
mobile.addEventListener('change', fit);
fit();

// vertical mouse wheel → one step per gesture (trackpad horizontal scroll is native)
let wheelLock = false;
track.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
  e.preventDefault();
  if (wheelLock || Math.abs(e.deltaY) < 4) return;
  wheelLock = true;
  go(Math.round(page()) + (e.deltaY > 0 ? 1 : -1));
  setTimeout(() => (wheelLock = false), 600);
}, { passive: false });

// tap/click on the left half of the screen → previous step, right half → next
function tapDir(clientX) {
  const r = track.getBoundingClientRect();
  return clientX - r.left < r.width / 2 ? -1 : 1;
}

// mouse drag (touch uses native scrolling)
let drag = null;
track.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse') return;
  drag = { x: e.clientX, left: track.scrollLeft, moved: 0 };
  track.setPointerCapture(e.pointerId);
  track.classList.add('dragging');
});
track.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const scale = parseFloat(phone.style.getPropertyValue('--fit')) || 1;
  drag.moved = (e.clientX - drag.x) / scale;
  track.scrollLeft = drag.left - drag.moved;
});
const endDrag = (e) => {
  if (!drag) return;
  track.classList.remove('dragging');
  const from = Math.round(drag.left / W);
  if (Math.abs(drag.moved) > 50) go(from + (drag.moved < 0 ? 1 : -1));
  else if (Math.abs(drag.moved) < 6) go(from + tapDir(e.clientX)); // click: left half back, right half next
  else go(from);
  drag = null;
};
track.addEventListener('pointerup', endDrag);
track.addEventListener('pointercancel', endDrag);

// touch: a tap goes back (left half) or forward (right half) (a swipe turns into native scroll
// and fires pointercancel instead, so it never counts as a tap)
let tap = null;
track.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse') return;
  tap = { x: e.clientX, y: e.clientY, t: performance.now() };
});
track.addEventListener('pointerup', (e) => {
  if (!tap || e.pointerType === 'mouse') return;
  const still = Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 10;
  if (still && performance.now() - tap.t < 400) go(Math.round(page()) + tapDir(e.clientX));
  tap = null;
});
track.addEventListener('pointercancel', () => (tap = null));

addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') go(Math.round(page()) + 1);
  if (e.key === 'ArrowLeft') go(Math.round(page()) - 1);
});
