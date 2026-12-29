import * as THREE from "three";

// Orthographic triangle rasterizer for browsers without GPU acceleration.
// Use the same geometry, vertex normals and photographed UVs as the WebGL view.
export function softwareView(canvas: HTMLCanvasElement, model: THREE.Group) {
  const ctx = canvas.getContext("2d")!;
  const parts: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[] = [];
  model.traverse(node => {
    if (node instanceof THREE.Mesh) parts.push(node);
  });
  const source = parts.find(part => part.material.map)?.material.map?.image as ImageBitmap;
  const texture = document.createElement("canvas");
  texture.width = source.width;
  texture.height = source.height;
  const sampler = texture.getContext("2d")!;
  sampler.drawImage(source, 0, 0);
  const pixels = sampler.getImageData(0, 0, source.width, source.height).data;
  const count = Math.max(...parts.map(part => part.geometry.attributes.position.count));
  const x = new Float32Array(count), y = new Float32Array(count), z = new Float32Array(count);
  const light = new Float32Array(count);
  const point = new THREE.Vector3();
  const color = new THREE.Color();
  let frame: ImageData, depth: Float32Array;

  return () => {
    const { width, height } = canvas;
    if (!frame || frame.width !== width || frame.height !== height) {
      frame = ctx.createImageData(width, height);
      depth = new Float32Array(width * height);
    }
    const out = frame.data;
    out.fill(0);
    depth.fill(-Infinity);
    const scale = Math.min(width / 3.9, height / 7.35);
    model.updateMatrixWorld();
    for (const { geometry, material, matrixWorld } of parts) {
      const { position, normal, uv } = geometry.attributes;
      const indices = geometry.index!.array;
      color.copy(material.color).convertLinearToSRGB().multiplyScalar(255);
      for (let i = 0; i < position.count; i++) {
        point.fromBufferAttribute(position, i).applyMatrix4(matrixWorld);
        x[i] = width / 2 + scale * point.x;
        y[i] = height / 2 - scale * point.y;
        z[i] = point.z;
        point.fromBufferAttribute(normal, i).transformDirection(matrixWorld);
        const key = -.42 * point.x + .55 * point.y + .72 * point.z;
        light[i] = .62 + .48 * Math.max(0, key) + .18 * (1 - Math.abs(point.z));
      }
      for (let t = 0; t < indices.length; t += 3) {
        const a = indices[t], b = indices[t + 1], c = indices[t + 2];
        const ax = x[a], ay = y[a];
        const bx = x[b] - ax, by = y[b] - ay, cx = x[c] - ax, cy = y[c] - ay;
        const det = bx * cy - by * cx;
        if (det >= -1e-7) continue;
        const left = Math.max(0, Math.ceil(Math.min(ax, x[b], x[c])));
        const right = Math.min(width - 1, Math.floor(Math.max(ax, x[b], x[c])));
        const top = Math.max(0, Math.ceil(Math.min(ay, y[b], y[c])));
        const bottom = Math.min(height - 1, Math.floor(Math.max(ay, y[b], y[c])));
        for (let py = top; py <= bottom; py++) {
          for (let px = left; px <= right; px++) {
            const u = ((px - ax) * cy - (py - ay) * cx) / det;
            const v = ((py - ay) * bx - (px - ax) * by) / det;
            const w = 1 - u - v;
            if (Math.min(w, u, v) < -1e-6) continue;
            const offset = py * width + px;
            const distance = w * z[a] + u * z[b] + v * z[c];
            if (distance <= depth[offset]) continue;
            depth[offset] = distance;
            const k = w * light[a] + u * light[b] + v * light[c];
            let r = color.r, g = color.g, blue = color.b;
            if (uv) {
              const tx = Math.floor((w * uv.getX(a) + u * uv.getX(b) + v * uv.getX(c)) * source.width);
              const ty = Math.floor((w * uv.getY(a) + u * uv.getY(b) + v * uv.getY(c)) * source.height);
              const p = (ty * source.width + tx) * 4;
              r = pixels[p]; g = pixels[p + 1]; blue = pixels[p + 2];
            }
            const j = offset * 4;
            out[j] = r * k; out[j + 1] = g * k; out[j + 2] = blue * k; out[j + 3] = 255;
          }
        }
      }
    }
    ctx.putImageData(frame, 0, 0);
  };
}

