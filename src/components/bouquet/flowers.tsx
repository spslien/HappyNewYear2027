import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type FlowerKind = "gerbera" | "tulip" | "sunflower" | "rose";
type Vec3 = [number, number, number];

// Rounded, softer botanical petal for gerbera/sunflower/rose
const petalShape = new THREE.Shape();
petalShape.moveTo(0, -0.1);
petalShape.bezierCurveTo(-0.16, -0.02, -0.18, 0.24, -0.07, 0.42);
petalShape.quadraticCurveTo(0, 0.48, 0.07, 0.42);
petalShape.bezierCurveTo(0.18, 0.24, 0.16, -0.02, 0, -0.1);

const petalGeometry = new THREE.ExtrudeGeometry(petalShape, {
  depth: 0.032,
  bevelEnabled: true,
  bevelSegments: 2,
  bevelSize: 0.014,
  bevelThickness: 0.01,
  curveSegments: 10,
});
petalGeometry.translate(0, 0, -0.016);

// Broad cupped rose petal
const rosePetalShape = new THREE.Shape();
rosePetalShape.moveTo(0, -0.1);
rosePetalShape.bezierCurveTo(-0.22, -0.04, -0.26, 0.22, -0.1, 0.34);
rosePetalShape.quadraticCurveTo(0, 0.39, 0.1, 0.34);
rosePetalShape.bezierCurveTo(0.26, 0.22, 0.22, -0.04, 0, -0.1);

const rosePetalGeometry = new THREE.ExtrudeGeometry(rosePetalShape, {
  depth: 0.022,
  bevelEnabled: true,
  bevelSegments: 2,
  bevelSize: 0.012,
  bevelThickness: 0.008,
  curveSegments: 12,
});
rosePetalGeometry.translate(0, 0, -0.011);

// Upright tulip petal for chalice silhouette
const tulipPetalShape = new THREE.Shape();
tulipPetalShape.moveTo(0, 0);
tulipPetalShape.bezierCurveTo(-0.22, 0.06, -0.24, 0.44, -0.09, 0.62);
tulipPetalShape.quadraticCurveTo(0, 0.69, 0.09, 0.62);
tulipPetalShape.bezierCurveTo(0.24, 0.44, 0.22, 0.06, 0, 0);

const tulipPetalGeometry = new THREE.ExtrudeGeometry(tulipPetalShape, {
  depth: 0.026,
  bevelEnabled: true,
  bevelSegments: 2,
  bevelSize: 0.012,
  bevelThickness: 0.01,
  curveSegments: 12,
});
tulipPetalGeometry.translate(0, 0, -0.013);

const stemGeometry = new THREE.CylinderGeometry(0.022, 0.026, 1, 8);
const leafGeometry = new THREE.SphereGeometry(1, 14, 10);
const centerGeometry = new THREE.SphereGeometry(1, 20, 16);

interface PetalRingProps {
  color: string;
  count: number;
  depth?: number;
  radius: number;
  scale: Vec3;
  offset?: number;
  tilt?: number;
  highlighted?: boolean;
  geometry?: THREE.BufferGeometry;
}

function PetalRing({
  color,
  count,
  depth = 0,
  radius,
  scale,
  offset = 0,
  tilt = 0.14,
  highlighted = false,
  geometry = petalGeometry,
}: PetalRingProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.5,
        metalness: 0.04,
        emissive: highlighted ? color : "#000000",
        emissiveIntensity: highlighted ? 0.3 : 0,
      }),
    [color, highlighted],
  );

  useEffect(() => () => material.dispose(), [material]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const petal = new THREE.Object3D();
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2 + offset;
      petal.position.set(Math.sin(angle) * radius, Math.cos(angle) * radius, depth);
      petal.rotation.order = "ZXY";
      petal.rotation.set(tilt, 0, -angle);
      petal.scale.set(...scale);
      petal.updateMatrix();
      mesh.setMatrixAt(index, petal.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, depth, offset, radius, scale, tilt]);

  return <instancedMesh args={[geometry, material, count]} ref={meshRef} />;
}

function TulipBloom({ highlighted }: { highlighted: boolean }) {
  const outerMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#f4dce3",
        roughness: 0.46,
        metalness: 0.04,
        emissive: highlighted ? "#f4dce3" : "#000000",
        emissiveIntensity: highlighted ? 0.28 : 0,
      }),
    [highlighted],
  );
  const innerMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#fff4ef",
        roughness: 0.44,
        metalness: 0.04,
        emissive: highlighted ? "#fff4ef" : "#000000",
        emissiveIntensity: highlighted ? 0.24 : 0,
      }),
    [highlighted],
  );

  useEffect(() => {
    return () => {
      outerMat.dispose();
      innerMat.dispose();
    };
  }, [outerMat, innerMat]);

  return (
    <group position={[0, -0.24, 0]}>
      {[0, 1, 2].map((i) => {
        const angle = (i / 3) * Math.PI * 2;
        return (
          <group key={`outer-${i}`} rotation={[0, angle, 0]}>
            <mesh geometry={tulipPetalGeometry} material={outerMat} position={[0, 0, 0.14]} rotation={[-0.22, 0, 0]} scale={[1.05, 1.04, 1]} />
          </group>
        );
      })}
      {[0, 1, 2].map((i) => {
        const angle = (i / 3) * Math.PI * 2 + Math.PI / 3;
        return (
          <group key={`inner-${i}`} rotation={[0, angle, 0]}>
            <mesh geometry={tulipPetalGeometry} material={innerMat} position={[0, 0.02, 0.1]} rotation={[-0.14, 0, 0]} scale={[0.92, 0.98, 0.95]} />
          </group>
        );
      })}
      <mesh position={[0, 0.03, 0]} scale={[0.14, 0.12, 0.14]}>
        <primitive attach="geometry" object={centerGeometry} />
        <meshStandardMaterial color="#64785b" roughness={0.7} />
      </mesh>
    </group>
  );
}

interface FlowerHeadProps {
  kind: FlowerKind;
  position: Vec3;
  rotation?: Vec3;
  highlighted?: boolean;
}

export function FlowerHead({ kind, position, rotation = [0, 0, 0], highlighted = false }: FlowerHeadProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetScale = highlighted ? 1.1 : 1;

  useFrame((_state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const next = THREE.MathUtils.lerp(group.scale.x, targetScale, Math.min(1, delta * 8));
    group.scale.setScalar(next);
  });

  if (kind === "tulip") {
    return (
      <group position={position} ref={groupRef} rotation={rotation}>
        <TulipBloom highlighted={highlighted} />
      </group>
    );
  }

  if (kind === "rose") {
    return (
      <group position={position} ref={groupRef} rotation={rotation}>
        <PetalRing
          color="#b6546c"
          count={9}
          depth={0}
          geometry={rosePetalGeometry}
          highlighted={highlighted}
          radius={0.18}
          scale={[0.96, 0.9, 0.85]}
          tilt={0.22}
        />
        <PetalRing
          color="#8f3150"
          count={7}
          depth={0.04}
          geometry={rosePetalGeometry}
          highlighted={highlighted}
          offset={0.35}
          radius={0.11}
          scale={[0.78, 0.74, 0.8]}
          tilt={0.32}
        />
        <PetalRing
          color="#681f3d"
          count={5}
          depth={0.08}
          geometry={rosePetalGeometry}
          highlighted={highlighted}
          offset={0.7}
          radius={0.055}
          scale={[0.56, 0.54, 0.75]}
          tilt={0.38}
        />
        <mesh position={[0, 0, 0.13]} scale={[0.095, 0.095, 0.075]}>
          <primitive attach="geometry" object={centerGeometry} />
          <meshStandardMaterial color="#581632" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0, 0.175]} scale={[0.045, 0.045, 0.03]}>
          <primitive attach="geometry" object={centerGeometry} />
          <meshStandardMaterial color="#d8b77a" metalness={0.28} roughness={0.42} />
        </mesh>
      </group>
    );
  }

  const config: { center: string; rings: PetalRingProps[]; size: number } =
    kind === "gerbera"
      ? {
          center: "#703c37",
          rings: [
            { color: "#d99aa9", count: 16, radius: 0.17, scale: [0.88, 0.84, 0.72] as Vec3, tilt: 0.12 },
            { color: "#ebc0cb", count: 12, radius: 0.12, scale: [0.68, 0.62, 0.68] as Vec3, offset: 0.2, tilt: 0.22 },
          ],
          size: 0.165,
        }
      : {
          center: "#472f25",
          rings: [
            { color: "#e6b145", count: 16, radius: 0.18, scale: [0.86, 0.82, 0.74] as Vec3, tilt: 0.12 },
            { color: "#f4ce72", count: 12, radius: 0.135, scale: [0.66, 0.6, 0.68] as Vec3, offset: 0.2, tilt: 0.2 },
          ],
          size: 0.19,
        };

  return (
    <group position={position} ref={groupRef} rotation={rotation}>
      {config.rings.map((ring, index) => (
        <PetalRing
          color={ring.color}
          count={ring.count}
          depth={index * 0.025}
          highlighted={highlighted}
          key={`${kind}-${index}`}
          offset={ring.offset}
          radius={ring.radius}
          scale={ring.scale}
          tilt={ring.tilt}
        />
      ))}
      <mesh position={[0, 0, 0.085]} scale={[config.size, config.size, config.size * 0.48]}>
        <primitive attach="geometry" object={centerGeometry} />
        <meshStandardMaterial color={config.center} roughness={0.82} />
      </mesh>
    </group>
  );
}

export function Leaf({
  position,
  rotation,
  scale = [0.14, 0.34, 0.032],
  animate,
}: {
  position: Vec3;
  rotation: Vec3;
  scale?: Vec3;
  animate: boolean;
}) {
  const leafRef = useRef<THREE.Mesh>(null);

  useLayoutEffect(() => {
    if (leafRef.current) leafRef.current.rotation.set(...rotation);
  }, [rotation]);

  useFrame(({ clock }) => {
    if (!animate || !leafRef.current) return;
    leafRef.current.rotation.z = rotation[2] + Math.sin(clock.elapsedTime * 0.8 + position[0] * 3) * 0.028;
  });

  return (
    <mesh position={position} ref={leafRef} scale={scale}>
      <primitive attach="geometry" object={leafGeometry} />
      <meshStandardMaterial color="#64785b" roughness={0.72} />
    </mesh>
  );
}

export function ConnectingStem({ from, to }: { from: Vec3; to: Vec3 }) {
  const { midpoint, quaternion, length } = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    const mid = start.clone().addScaledVector(dir, 0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return { midpoint: mid, quaternion: quat, length: len };
  }, [from, to]);

  return (
    <mesh
      geometry={stemGeometry}
      position={[midpoint.x, midpoint.y, midpoint.z]}
      quaternion={quaternion}
      scale={[1, length, 1]}
    >
      <meshStandardMaterial color="#586c50" roughness={0.78} />
    </mesh>
  );
}

const floretGeometry = new THREE.SphereGeometry(1, 8, 6);
const budGeometry = new THREE.SphereGeometry(1, 10, 8);

/** Delicate baby's breath cluster (tiny cream-white florets on fine branches) */
export function BabysBreathCluster({
  position,
  scale = 1,
  animate = true,
}: {
  position: Vec3;
  scale?: number;
  animate?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const florets: { pos: Vec3; r: number }[] = [
    { pos: [0, 0.14, 0], r: 0.042 },
    { pos: [-0.09, 0.08, 0.04], r: 0.036 },
    { pos: [0.09, 0.09, -0.02], r: 0.038 },
    { pos: [-0.05, 0.02, -0.06], r: 0.032 },
    { pos: [0.07, -0.01, 0.06], r: 0.034 },
    { pos: [-0.14, 0.15, -0.02], r: 0.03 },
    { pos: [0.13, 0.17, 0.03], r: 0.032 },
    { pos: [0.02, 0.22, -0.04], r: 0.035 },
  ];

  useFrame(({ clock }) => {
    if (!animate || !groupRef.current) return;
    groupRef.current.rotation.z = Math.sin(clock.elapsedTime * 0.9 + position[0] * 4) * 0.04;
  });

  return (
    <group position={position} ref={groupRef} scale={scale}>
      {florets.map((floret, index) => (
        <mesh geometry={floretGeometry} key={index} position={floret.pos} scale={floret.r}>
          <meshStandardMaterial color={index % 2 === 0 ? "#fff8f0" : "#f4dce3"} roughness={0.62} />
        </mesh>
      ))}
    </group>
  );
}

/** Slender soft-lavender floral sprig for airy height and romantic accent */
export function LavenderSprig({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  animate = true,
}: {
  position: Vec3;
  rotation?: Vec3;
  scale?: number;
  animate?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const buds: { y: number; x: number; z: number; r: number }[] = [
    { y: 0.0, x: 0.03, z: 0.0, r: 0.042 },
    { y: 0.05, x: -0.03, z: 0.02, r: 0.042 },
    { y: 0.11, x: 0.02, z: -0.02, r: 0.039 },
    { y: 0.17, x: -0.025, z: 0.01, r: 0.036 },
    { y: 0.23, x: 0.02, z: 0.01, r: 0.033 },
    { y: 0.28, x: -0.015, z: -0.01, r: 0.029 },
    { y: 0.33, x: 0, z: 0, r: 0.024 },
  ];

  useLayoutEffect(() => {
    if (groupRef.current) groupRef.current.rotation.set(...rotation);
  }, [rotation]);

  useFrame(({ clock }) => {
    if (!animate || !groupRef.current) return;
    groupRef.current.rotation.z = rotation[2] + Math.sin(clock.elapsedTime * 0.75 + position[0] * 3) * 0.035;
  });

  return (
    <group position={position} ref={groupRef} scale={scale}>
      <mesh geometry={stemGeometry} position={[0, 0.04, 0]} scale={[0.45, 0.56, 0.45]}>
        <meshStandardMaterial color="#586c50" roughness={0.8} />
      </mesh>
      {buds.map((bud, index) => (
        <mesh
          geometry={budGeometry}
          key={index}
          position={[bud.x, bud.y, bud.z]}
          scale={[bud.r, bud.r * 1.35, bud.r]}
        >
          <meshStandardMaterial
            color={index % 2 === 0 ? "#c9b9d9" : "#b09ac7"}
            roughness={0.58}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Small 5-petal decorative filler blossom (chamomile / blush ranunculus accent) */
export function FillerBlossom({
  position,
  rotation = [0, 0, 0],
  color = "#f4dce3",
  centerColor = "#d8b77a",
  scale = 1,
}: {
  position: Vec3;
  rotation?: Vec3;
  color?: string;
  centerColor?: string;
  scale?: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <PetalRing
        color={color}
        count={6}
        geometry={rosePetalGeometry}
        radius={0.075}
        scale={[0.38, 0.36, 0.5]}
        tilt={0.18}
      />
      <mesh geometry={centerGeometry} position={[0, 0, 0.035]} scale={[0.055, 0.055, 0.032]}>
        <meshStandardMaterial color={centerColor} roughness={0.6} />
      </mesh>
    </group>
  );
}

