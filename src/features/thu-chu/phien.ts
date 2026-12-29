import type { ChatLieu, KieuKhac, PhongKhac } from "@/domain/mon";
import { phongCanvas } from "./do-chu";

/**
 * Phiến khắc: chữ thành khối bằng khoảng cách tới mép chữ, đèn rọi theo ngón tay hoặc chuột.
 * WebGL viết tay để không phải tải thư viện 3D. Máy không có WebGL thì vẽ chữ phẳng.
 */

type RGB = readonly [number, number, number];
type ThongSoChat = { nen: RGB; chu: RGB; vang: 0 | 1; bong: number; nenPhang: string; chuPhang: string };

/** Màu ở đây là màu vật liệu dưới đèn, dùng cho bộ dựng hình, không phải màu giao diện. */
const CHAT: Record<ChatLieu, ThongSoChat> = {
  then: {
    nen: [0.07, 0.042, 0.034],
    chu: [0.66, 0.43, 0.15],
    vang: 1,
    bong: 60,
    nenPhang: "#17100d",
    chuPhang: "#d9a441",
  },
  son: { nen: [0.4, 0.05, 0.028], chu: [0.7, 0.46, 0.17], vang: 1, bong: 60, nenPhang: "#8e1d14", chuPhang: "#e2ae4c" },
  nga: {
    nen: [0.56, 0.49, 0.385],
    chu: [0.5, 0.42, 0.32],
    vang: 0,
    bong: 24,
    nenPhang: "#e8dcc4",
    chuPhang: "#7a6650",
  },
  go: {
    nen: [0.36, 0.215, 0.125],
    chu: [0.19, 0.1, 0.055],
    vang: 0,
    bong: 16,
    nenPhang: "#6b4632",
    chuPhang: "#2f1c12",
  },
};
const SO_KIEU: Record<KieuKhac, number> = { chim: 0, noi: 1, "xuyen-sang": 2 };

const VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const FS = `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 kt;uniform vec3 d;uniform vec3 m;uniform vec3 c;uniform float kieu;uniform float vang;uniform float bong;
float r(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec4 s=texture2D(t,vec2(v.x,1.-v.y));vec3 n=normalize(s.xyz*2.-1.);float sau=s.a;float a=kt.x/kt.y;vec2 q=vec2(v.x*a,v.y);
 float lop=sin(v.y*kt.y*.785);n=normalize(n+vec3((r(floor(v*kt*.5))-.5)*.022,lop*.012,0.));
 vec3 P=vec3(q,0.);vec3 lv=vec3(d.x*a,d.y,d.z)-P;float k=dot(lv,lv);vec3 L=lv/sqrt(k);vec3 V=normalize(vec3(.5*a,.5,2.2)-P);vec3 H=normalize(L+V);
 float g=1./(1.+k*3.4);
 if(kieu>1.5){float qu=1./(1.+dot(q-vec2(d.x*a,d.y),q-vec2(d.x*a,d.y))*2.6);vec3 nong=mix(vec3(1.,.55,.20),vec3(1.,.86,.60),qu);float tr=exp(-sau*1.7)*(.97+.03*lop);gl_FragColor=vec4(nong*tr*(.16+qu*1.02)+vec3(.03,.02,.015),1.);return;}
 float lam=dot(n,L)*.5+.5;lam*=lam;vec3 L2=normalize(vec3(-.42,.80,.72));float l2=dot(n,L2)*.5+.5;l2*=l2;
 float trong=smoothstep(.015,.075,sau);vec3 ng=mix(m,c,trong);float am=1.-sau*(1.-trong*vang)*.45;
 float sp=pow(max(dot(n,H),0.),bong);float sp2=pow(max(dot(n,normalize(L2+V)),0.),bong*.5);
 float loa=pow(max(dot(n,H),0.),6.)*.10*(1.-trong);
 float kim=trong*vang;vec3 nen=ng*(.20+l2*.34+lam*g*1.55)*am;
 vec3 sang=mix(vec3(1.,.93,.84)*.50,vec3(1.,.83,.50)*1.15,kim);
 vec3 o=nen+sang*(sp*g*.95+sp2*.09)+vec3(1.,.9,.8)*loa*g;float vi=smoothstep(1.30,.30,length((v-.5)*vec2(1.2,1.45)));o*=.66+.34*vi;
 o+=(r(v*kt)-.5)*.010;gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(.88)),1.);}`;

/** Bình phương khoảng cách một chiều (Felzenszwalb và Huttenlocher). Chạy theo cột rồi theo hàng. */
function khoangCach(f: Float32Array, n: number, D: Float32Array, V: Uint16Array, Z: Float32Array): void {
  let k = 0;
  V[0] = 0;
  Z[0] = -1e20;
  Z[1] = 1e20;
  for (let q = 1; q < n; q++) {
    let s: number;
    do {
      const r = V[k]!;
      s = (f[q]! - f[r]! + q * q - r * r) / (q - r) / 2;
    } while (s <= Z[k]! && --k > -1);
    k++;
    V[k] = q;
    Z[k] = s;
    Z[k + 1] = 1e20;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (Z[k + 1]! < q) k++;
    const r = V[k]!;
    D[q] = f[r]! + (q - r) * (q - r);
  }
}

/** Chữ thành bản đồ khối: ba kênh đầu là hướng mặt, kênh cuối là độ sâu. */
function banDoKhoi(chu: string, kieu: number, phong: PhongKhac, W: number, H: number): Uint8Array<ArrayBuffer> {
  const N = W * H;
  const kq = new Uint8Array(N * 4);
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const g = cv.getContext("2d", { willReadFrequently: true });
  if (!g) return kq;
  let co = H * 0.56;
  g.font = phongCanvas(phong, co);
  const rong = g.measureText(chu).width;
  if (rong > W * 0.82) co *= (W * 0.82) / rong;
  g.font = phongCanvas(phong, co);
  g.textAlign = "center";
  g.lineJoin = "round";
  g.lineWidth = co * (phong === "lon" ? 0.045 : 0.01);
  g.fillStyle = g.strokeStyle = "white";
  const mt = g.measureText(chu);
  const y = H / 2 + (mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2;
  g.strokeText(chu, W / 2, y);
  g.fillText(chu, W / 2, y);

  const a = g.getImageData(0, 0, W, H).data;
  const f = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const al = a[i * 4 + 3]! / 255;
    f[i] = al <= 0 ? 0 : al >= 1 ? 1e9 : Math.max(0, al - 0.5) ** 2;
  }
  const M = Math.max(W, H);
  const A = new Float32Array(M);
  const D = new Float32Array(M);
  const V = new Uint16Array(M);
  const Z = new Float32Array(M + 1);
  for (let x = 0; x < W; x++) {
    for (let r = 0; r < H; r++) A[r] = f[r * W + x]!;
    khoangCach(A, H, D, V, Z);
    for (let r = 0; r < H; r++) f[r * W + x] = D[r]!;
  }
  for (let r = 0; r < H; r++) {
    khoangCach(f.subarray(r * W, r * W + W), W, D, V, Z);
    f.set(D.subarray(0, W), r * W);
  }

  const vat = Math.max(W * 0.007, co * 0.075);
  const noi = kieu === 1;
  const h = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const t = Math.min(Math.sqrt(f[i]!) / vat, 1);
    h[i] = noi ? Math.sqrt(1 - (1 - t) * (1 - t)) : t;
  }
  const doc = (noi ? 0.62 : -0.95) * vat * 0.5;
  for (let r = 0; r < H; r++) {
    for (let x = 0; x < W; x++) {
      const i = r * W + x;
      const nx = -(h[x < W - 1 ? i + 1 : i]! - h[x ? i - 1 : i]!) * doc;
      const ny = (h[r < H - 1 ? i + W : i]! - h[r ? i - W : i]!) * doc;
      const q = 1 / Math.sqrt(nx * nx + ny * ny + 1);
      const j = i * 4;
      kq[j] = (nx * q * 0.5 + 0.5) * 255;
      kq[j + 1] = (ny * q * 0.5 + 0.5) * 255;
      kq[j + 2] = (q * 0.5 + 0.5) * 255;
      kq[j + 3] = h[i]! * 255;
    }
  }
  return kq;
}

export type CachKhac = { chu: string; kieu: KieuKhac; chat: ChatLieu; phong: PhongKhac };
export type Phien = { dat(moi: CachKhac): void; bo(): void };

const TEN_BIEN = ["kt", "d", "m", "c", "kieu", "vang", "bong"] as const;

function khoiGl(gl: WebGLRenderingContext) {
  const dich = (loai: number, ma: string) => {
    const s = gl.createShader(loai)!;
    gl.shaderSource(s, ma);
    gl.compileShader(s);
    return s;
  };
  const pr = gl.createProgram();
  gl.attachShader(pr, dich(gl.VERTEX_SHADER, VS));
  gl.attachShader(pr, dich(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return Object.fromEntries(TEN_BIEN.map((n) => [n, gl.getUniformLocation(pr, n)])) as Record<
    (typeof TEN_BIEN)[number],
    WebGLUniformLocation | null
  >;
}

export function taoPhien(khung: HTMLElement, cv: HTMLCanvasElement, dau: CachKhac): Phien {
  const itHieuUng = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Màn nhỏ dùng bản đồ khối nhỏ hơn để gõ chữ không bị khựng.
  const W = khung.clientWidth < 700 ? 640 : 1024;
  let H = Math.round(W * 0.62);
  let nay = dau;
  let den: [number, number, number] = [0.24, 0.74, 0.34];
  let cho = 0;
  let quet = 0;
  const gl = cv.getContext("webgl", { antialias: false, preserveDrawingBuffer: true });
  const bien = gl && khoiGl(gl);

  const khac = () => {
    if (!gl || !bien) return;
    const khoi = banDoKhoi(nay.chu, SO_KIEU[nay.kieu], nay.phong, W, H);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, khoi);
  };
  const ve = () => {
    cho = 0;
    const C = CHAT[nay.chat];
    if (!gl || !bien) {
      const g = gl ? null : cv.getContext("2d");
      if (!g) return;
      g.fillStyle = C.nenPhang;
      g.fillRect(0, 0, cv.width, cv.height);
      g.fillStyle = C.chuPhang;
      g.textAlign = "center";
      g.font = phongCanvas(nay.phong, cv.height * 0.3);
      g.fillText(nay.chu, cv.width / 2, cv.height * 0.6, cv.width * 0.86);
      return;
    }
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(bien.kt, cv.width, cv.height);
    gl.uniform3f(bien.d, ...den);
    gl.uniform3f(bien.m, ...C.nen);
    gl.uniform3f(bien.c, ...(nay.kieu === "noi" && !C.vang ? C.nen : C.chu));
    gl.uniform1f(bien.kieu, SO_KIEU[nay.kieu]);
    gl.uniform1f(bien.vang, C.vang);
    gl.uniform1f(bien.bong, C.bong);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const goi = () => {
    cho ||= requestAnimationFrame(ve);
  };

  const doCo = () => {
    const r = khung.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * x);
    cv.height = Math.round(r.height * x);
    const caoMoi = Math.round((W * r.height) / r.width);
    if (Math.abs(caoMoi - H) > 2) {
      H = caoMoi;
      khac();
    }
    goi();
  };
  const theo = (ev: PointerEvent) => {
    const r = khung.getBoundingClientRect();
    quet = 0;
    den = [(ev.clientX - r.left) / r.width, 1 - (ev.clientY - r.top) / r.height, 0.3];
    goi();
  };

  // Lần đầu vào khung nhìn thì đèn lướt qua một lượt, để khách thấy chữ có khối.
  const chay = (t: number) => {
    if (!quet) return;
    const k = Math.min((t - quet) / 2200, 1);
    const z = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
    den = [0.02 + z * 0.66, 0.8 - Math.sin(z * Math.PI) * 0.22, 0.3];
    ve();
    if (k < 1) requestAnimationFrame(chay);
    else quet = 0;
  };
  const xem = new IntersectionObserver(
    (es) => {
      if (!es[0]?.isIntersecting || itHieuUng) return;
      xem.disconnect();
      quet = performance.now();
      requestAnimationFrame(chay);
    },
    { threshold: 0.55 },
  );

  khac();
  const co = new ResizeObserver(doCo);
  co.observe(khung);
  xem.observe(khung);
  khung.addEventListener("pointermove", theo);
  khung.addEventListener("pointerdown", theo);

  return {
    dat(moi) {
      const doiKhoi = moi.chu !== nay.chu || moi.kieu !== nay.kieu || moi.phong !== nay.phong;
      nay = moi;
      if (doiKhoi) khac();
      goi();
    },
    bo() {
      quet = 0;
      cancelAnimationFrame(cho);
      co.disconnect();
      xem.disconnect();
      khung.removeEventListener("pointermove", theo);
      khung.removeEventListener("pointerdown", theo);
    },
  };
}
