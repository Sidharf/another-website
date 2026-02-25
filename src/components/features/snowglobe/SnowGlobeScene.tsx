'use client';

import React, { useRef, useMemo, useCallback, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const DOME_RADIUS = 2.2;
const MAX_PARTICLES = 1000;
const GRAVITY = -1.6;
const MELT_DURATION = 4;
const GROUND_Y = -0.05;
const AMBIENT_SPAWN_RATE = 3;
const WIND_STRENGTH = 0.12;

interface Particle {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  stuck: boolean;
  melt: number;
  alpha: number;
  size: number;
}

function GlassDome() {
  return (
    <group>
      <mesh renderOrder={10}>
        <sphereGeometry args={[DOME_RADIUS, 64, 48, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.15}
          roughness={0.02}
          metalness={0.05}
          color="#c0d8ff"
          side={THREE.DoubleSide}
          depthWrite={false}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>
      <mesh renderOrder={9}>
        <sphereGeometry args={[DOME_RADIUS * 0.995, 64, 48, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial
          transparent
          opacity={0.05}
          color="#8B6DFF"
          side={THREE.BackSide}
          depthWrite={false}
          emissive="#8B6DFF"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

function StarTopper() {
  return (
    <group position={[0, DOME_RADIUS * 0.92, 0]}>
      <mesh>
        <octahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial
          color="#FFD700"
          emissive="#FFD700"
          emissiveIntensity={0.8}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      <pointLight intensity={0.5} color="#FFD700" distance={1.5} />
    </group>
  );
}

function Base() {
  return (
    <group position={[0, -0.35, 0]}>
      <mesh>
        <cylinderGeometry args={[DOME_RADIUS * 0.95, DOME_RADIUS * 1.05, 0.5, 32]} />
        <meshStandardMaterial color="#1a0f30" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <torusGeometry args={[DOME_RADIUS * 0.95, 0.04, 8, 32]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.9}
          roughness={0.1}
          emissive="#FFD700"
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <torusGeometry args={[DOME_RADIUS * 1.04, 0.03, 8, 32]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.9}
          roughness={0.1}
          emissive="#FFD700"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
}

function Person({
  position,
  bodyColor,
  headColor,
  mirror,
}: {
  position: [number, number, number];
  bodyColor: string;
  headColor: string;
  mirror?: boolean;
}) {
  const armAngle = mirror ? -0.6 : 0.6;
  const armX = mirror ? 0.15 : -0.15;

  return (
    <group position={position}>
      <mesh position={[0, 0.85, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={headColor} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <capsuleGeometry args={[0.12, 0.4, 8, 16]} />
        <meshStandardMaterial color={bodyColor} roughness={0.5} />
      </mesh>
      <mesh position={[-0.07, 0.05, 0]}>
        <capsuleGeometry args={[0.05, 0.25, 4, 8]} />
        <meshStandardMaterial color={bodyColor} roughness={0.5} />
      </mesh>
      <mesh position={[0.07, 0.05, 0]}>
        <capsuleGeometry args={[0.05, 0.25, 4, 8]} />
        <meshStandardMaterial color={bodyColor} roughness={0.5} />
      </mesh>
      <group position={[armX, 0.6, 0]} rotation={[0, 0, armAngle]}>
        <mesh position={[0, -0.15, 0]}>
          <capsuleGeometry args={[0.035, 0.2, 4, 8]} />
          <meshStandardMaterial color={headColor} roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function Figures() {
  return (
    <group>
      <Person position={[-0.25, 0, 0]} bodyColor="#3EC6B6" headColor="#F0D9B5" />
      <Person position={[0.25, 0, 0]} bodyColor="#8B6DFF" headColor="#F0D9B5" mirror />
      <mesh position={[0, 0.52, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.025, 0.15, 4, 8]} />
        <meshStandardMaterial color="#F0D9B5" roughness={0.6} />
      </mesh>
    </group>
  );
}

function MiniTree() {
  return (
    <group position={[0.8, 0, -0.5]}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.03, 0.04, 0.25, 8]} />
        <meshStandardMaterial color="#5C3317" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <coneGeometry args={[0.18, 0.3, 8]} />
        <meshStandardMaterial color="#0D5E3A" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <coneGeometry args={[0.13, 0.25, 8]} />
        <meshStandardMaterial color="#0F7A4D" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <coneGeometry args={[0.08, 0.2, 8]} />
        <meshStandardMaterial color="#11905B" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.78, 0]} scale={0.5}>
        <octahedronGeometry args={[0.06, 0]} />
        <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function GiftBox({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.12, 0.12, 0.12]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.13, 0.02, 0.02]} />
        <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.3} metalness={0.8} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.02, 0.02, 0.13]} />
        <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.3} metalness={0.8} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function SnowGround() {
  return (
    <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[DOME_RADIUS * 0.85, 64]} />
      <meshStandardMaterial color="#e8eef5" roughness={0.9} />
    </mesh>
  );
}

function GroundSparkles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 40;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * DOME_RADIUS * 0.8;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = 0.01;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      const mat = pointsRef.current.material as THREE.PointsMaterial;
      mat.opacity = 0.3 + Math.sin(clock.getElapsedTime() * 2) * 0.2;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.03} transparent opacity={0.4} depthWrite={false} />
    </points>
  );
}

const snowVertexShader = `
  attribute float alpha;
  attribute float size;
  varying float vAlpha;
  void main() {
    vAlpha = alpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = min(size * (100.0 / -mv.z), 8.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const snowFragmentShader = `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d) * vAlpha;
    gl_FragColor = vec4(0.95, 0.97, 1.0, a);
  }
`;

function SnowParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef(new THREE.Vector2(9999, 9999));
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const windTime = useRef(0);
  const { camera, gl } = useThree();

  const domeOrigin = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const posArr = useMemo(() => new Float32Array(MAX_PARTICLES * 3), []);
  const alphaArr = useMemo(() => new Float32Array(MAX_PARTICLES).fill(0), []);
  const sizeArr = useMemo(() => new Float32Array(MAX_PARTICLES).fill(3.5), []);

  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexShader: snowVertexShader,
        fragmentShader: snowFragmentShader,
      }),
    []
  );

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    },
    [gl]
  );

  const onPointerLeave = useCallback(() => {
    mouse.current.set(9999, 9999);
  }, []);

  useEffect(() => {
    const el = gl.domElement;
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerleave', onPointerLeave);
    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [gl, onPointerMove, onPointerLeave]);

  useFrame((_, dt) => {
    const clampedDt = Math.min(dt, 0.05);
    windTime.current += clampedDt;

    const windX = Math.sin(windTime.current * 0.7) * WIND_STRENGTH;
    const windZ = Math.cos(windTime.current * 0.5) * WIND_STRENGTH * 0.5;

    if (particles.current.length < MAX_PARTICLES - 20) {
      const spawnCount = Math.min(AMBIENT_SPAWN_RATE, MAX_PARTICLES - particles.current.length);
      for (let i = 0; i < spawnCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * DOME_RADIUS * 0.7;
        const spawnY = DOME_RADIUS * (0.3 + Math.random() * 0.45);

        particles.current.push({
          pos: new THREE.Vector3(Math.cos(angle) * r, spawnY, Math.sin(angle) * r),
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 0.1,
            -0.2 - Math.random() * 0.3,
            (Math.random() - 0.5) * 0.1
          ),
          life: 0,
          stuck: false,
          melt: 0,
          alpha: 0.7 + Math.random() * 0.3,
          size: 1.8 + Math.random() * 1.5,
        });
      }
    }

    raycaster.setFromCamera(mouse.current, camera);
    const dir = raycaster.ray.direction;
    const origin = raycaster.ray.origin;

    const oc = origin.clone().sub(domeOrigin);
    const a = dir.dot(dir);
    const b = 2 * oc.dot(dir);
    const c = oc.dot(oc) - DOME_RADIUS * DOME_RADIUS;
    const disc = b * b - 4 * a * c;

    if (disc > 0 && particles.current.length < MAX_PARTICLES) {
      const t1 = (-b - Math.sqrt(disc)) / (2 * a);
      const hit = origin.clone().add(dir.clone().multiplyScalar(t1));

      if (hit.y > 0.1 && hit.y < DOME_RADIUS * 0.95) {
        const spawn = hit.clone().sub(domeOrigin).multiplyScalar(0.85).add(domeOrigin);
        const count = Math.min(6, MAX_PARTICLES - particles.current.length);
        for (let i = 0; i < count; i++) {
          particles.current.push({
            pos: spawn.clone().add(
              new THREE.Vector3(
                (Math.random() - 0.5) * 0.3,
                (Math.random() - 0.5) * 0.1,
                (Math.random() - 0.5) * 0.3
              )
            ),
            vel: new THREE.Vector3(
              (Math.random() - 0.5) * 0.15,
              -0.4 - Math.random() * 0.5,
              (Math.random() - 0.5) * 0.15
            ),
            life: 0,
            stuck: false,
            melt: 0,
            alpha: 1,
            size: 2.0 + Math.random() * 1.8,
          });
        }
      }
    }

    const alive: Particle[] = [];
    for (const p of particles.current) {
      p.life += clampedDt;

      if (!p.stuck) {
        p.vel.y += GRAVITY * clampedDt;
        p.vel.x += windX * clampedDt;
        p.vel.z += windZ * clampedDt;
        p.vel.multiplyScalar(1 - 0.6 * clampedDt);
        p.pos.addScaledVector(p.vel, clampedDt);

        const fromCenter = p.pos.clone().sub(domeOrigin);
        if (fromCenter.length() > DOME_RADIUS * 0.88) {
          fromCenter.normalize().multiplyScalar(DOME_RADIUS * 0.88);
          p.pos.copy(fromCenter.add(domeOrigin));
          const normal = fromCenter.normalize();
          p.vel.reflect(normal).multiplyScalar(0.15);
        }

        if (p.pos.y <= GROUND_Y) {
          p.pos.y = GROUND_Y;
          p.vel.set(0, 0, 0);
          p.stuck = true;
        }

        const fig1d = Math.sqrt((p.pos.x + 0.25) ** 2 + p.pos.z ** 2);
        const fig2d = Math.sqrt((p.pos.x - 0.25) ** 2 + p.pos.z ** 2);
        const onFig = (fig1d < 0.22 || fig2d < 0.22) && p.pos.y < 1.05 && p.pos.y > 0;
        if (onFig) {
          p.stuck = true;
          p.vel.set(0, 0, 0);
        }
      } else {
        const fig1d = Math.sqrt((p.pos.x + 0.25) ** 2 + p.pos.z ** 2);
        const fig2d = Math.sqrt((p.pos.x - 0.25) ** 2 + p.pos.z ** 2);
        const onFigure = (fig1d < 0.25 || fig2d < 0.25) && p.pos.y > 0.05;

        if (onFigure) {
          p.melt += clampedDt;
          p.alpha = Math.max(0, 1 - p.melt / MELT_DURATION);
        } else {
          p.alpha = Math.max(0, 1 - p.life / 8);
        }
      }

      if (p.alpha > 0.01 && p.life < 15) {
        alive.push(p);
      }
    }
    particles.current = alive;

    if (pointsRef.current) {
      const geo = pointsRef.current.geometry;
      const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
      const alpAttr = geo.getAttribute('alpha') as THREE.BufferAttribute;
      const sizeAttr = geo.getAttribute('size') as THREE.BufferAttribute;

      for (let i = 0; i < MAX_PARTICLES; i++) {
        if (i < alive.length) {
          posAttr.setXYZ(i, alive[i].pos.x, alive[i].pos.y, alive[i].pos.z);
          alpAttr.setX(i, alive[i].alpha);
          sizeAttr.setX(i, alive[i].size);
        } else {
          posAttr.setXYZ(i, 0, -10, 0);
          alpAttr.setX(i, 0);
          sizeAttr.setX(i, 0);
        }
      }
      posAttr.needsUpdate = true;
      alpAttr.needsUpdate = true;
      sizeAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef} material={shaderMat} renderOrder={5}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[posArr, 3]} />
        <bufferAttribute attach="attributes-alpha" args={[alphaArr, 1]} />
        <bufferAttribute attach="attributes-size" args={[sizeArr, 1]} />
      </bufferGeometry>
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.0} color="#fff5e6" />
      <pointLight position={[-2, 3, -2]} intensity={0.7} color="#8B6DFF" />
      <pointLight position={[2, 1, 3]} intensity={0.5} color="#3EC6B6" />
      <pointLight position={[0, 1.5, 2]} intensity={0.4} color="#FFB347" />
      <pointLight position={[-1, 0.5, 1.5]} intensity={0.3} color="#FF6B6B" />

      <group>
        <SnowGround />
        <GroundSparkles />
        <Figures />
        <MiniTree />
        <GiftBox position={[-0.7, 0, 0.4]} color="#FF6B6B" />
        <GiftBox position={[0.5, 0, 0.6]} color="#8B6DFF" />
        <SnowParticles />
        <GlassDome />
        <StarTopper />
        <Base />
      </group>

      <fog attach="fog" args={['#060010', 8, 15]} />
    </>
  );
}

export default function SnowGlobeScene() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: 300 }}>
      <Canvas
        camera={{ position: [0, 2.2, 5.5], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
        style={{ background: 'transparent' }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
