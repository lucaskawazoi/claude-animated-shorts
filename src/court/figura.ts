// Picture-card person: an AI-drawn character (Azure gpt-image, cut out) standing on the floor, facing the camera
// (yaw-only billboard), swapping its picture on a word (calm -> laughing). Unlit so the white faces stay white, like the
// reference; on the NOINK layer because the pictures carry their own outline. A soft contact shadow sits under the feet.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";

const QUAD = (() => { const g = new THREE.PlaneGeometry(1, 1); g.translate(0, 0.5, 0); return g; })();
export class Figura {
  mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; depth: THREE.MeshDepthMaterial;
  constructor(parent: THREE.Object3D) {
    this.mat = new THREE.MeshBasicMaterial({ alphaTest: 0.5, side: THREE.DoubleSide, color: new THREE.Color(0.97, 0.96, 0.95) });
    this.depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, alphaTest: 0.5 });
    this.mesh = new THREE.Mesh(QUAD, this.mat); this.mesh.customDepthMaterial = this.depth;
    this.mesh.castShadow = true; this.mesh.layers.set(NOINK); this.mesh.renderOrder = 1; parent.add(this.mesh);
  }
  /** picture `tex`, height h (m), feet at (x, y, z), facing the camera; lean = roll in radians, bob = lift in metres */
  set(tex: THREE.Texture, h: number, x: number, y: number, z: number, cam: THREE.Vector3, lean = 0, bob = 0) {
    if (this.mat.map !== tex) { this.mat.map = tex; this.depth.map = tex; this.mat.needsUpdate = true; this.depth.needsUpdate = true; }
    const img = tex.image as { width: number; height: number };
    this.mesh.scale.set((h * img.width) / img.height, h, 1);
    this.mesh.position.set(x, y + bob, z);
    this.mesh.rotation.set(0, Math.atan2(cam.x - x, cam.z - z), lean, "YXZ");
    this.mesh.visible = true;
  }
}
