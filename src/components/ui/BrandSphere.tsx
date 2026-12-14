import React, { useState, useEffect, useRef, useCallback } from "react";

export interface SphereBrandNode {
  id: string;
  src: string;
  alt: string;
  title: string;
  category?: string;
}

export interface BrandSphereProps {
  items: SphereBrandNode[];
  containerSize?: number;
  sphereRadius?: number;
  dragSensitivity?: number;
  momentumDecay?: number;
  maxRotationSpeed?: number;
  baseImageScale?: number;
  perspective?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  className?: string;
  onSelectChange?: (item: SphereBrandNode | null) => void;
}

interface Position3D {
  x: number;
  y: number;
  z: number;
}

interface SphericalPosition {
  theta: number;
  phi: number;
  radius: number;
}

interface WorldPosition extends Position3D {
  scale: number;
  zIndex: number;
  isVisible: boolean;
  fadeOpacity: number;
  originalIndex: number;
}

const SPHERE_MATH = {
  degreesToRadians: (deg: number) => deg * (Math.PI / 180),
  normalizeAngle: (angle: number) => {
    while (angle > 180) angle -= 360;
    while (angle < -180) angle += 360;
    return angle;
  },
};

/**
 * Esfera 3D interactiva de marcas (tonyzebastian/img-sphere adaptado a Lorena Dávila):
 * - 24 logos únicos en distribución Fibonacci 3D (cero repeticiones).
 * - Sin modal ni imagen emergente: al tocar un logo, ÚNICAMENTE se agranda y destaca
 *   el círculo seleccionado sobre la esfera con un aro rosado luminoso.
 */
export const BrandSphere: React.FC<BrandSphereProps> = ({
  items,
  containerSize = 560,
  sphereRadius,
  dragSensitivity = 0.58,
  momentumDecay = 0.94,
  maxRotationSpeed = 4.5,
  baseImageScale = 0.215,
  perspective = 1000,
  autoRotate = true,
  autoRotateSpeed = 0.24,
  className = "",
  onSelectChange,
}) => {
  const [rotation, setRotation] = useState({ x: 14, y: 18, z: 0 });
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [positions, setPositions] = useState<SphericalPosition[]>([]);
  const [inView, setInView] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const lastPointer = useRef({ x: 0, y: 0 });
  const dragMoved = useRef(0);
  const rafRef = useRef<number | null>(null);

  const actualRadius = sphereRadius ?? Math.round(containerSize * 0.435);
  const baseSize = containerSize * baseImageScale;

  // Distribución Fibonacci determinista para distribución uniforme sin huecos ni apilamientos
  useEffect(() => {
    const count = items.length;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const angleIncrement = (2 * Math.PI) / goldenRatio;
    const out: SphericalPosition[] = [];

    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = angleIncrement * i;
      const phi = 16 + (inclination * (180 / Math.PI) / 180) * 148;
      const theta = ((azimuth * (180 / Math.PI)) % 360 + 360) % 360;
      out.push({ theta, phi, radius: actualRadius });
    }
    setPositions(out);
  }, [items.length, actualRadius]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const clampSpeed = useCallback(
    (speed: number) => Math.max(-maxRotationSpeed, Math.min(maxRotationSpeed, speed)),
    [maxRotationSpeed],
  );

  const updateMomentum = useCallback(() => {
    if (isDragging) return;

    setVelocity((prev) => {
      const next = { x: prev.x * momentumDecay, y: prev.y * momentumDecay };
      if (Math.abs(next.x) < 0.008 && Math.abs(next.y) < 0.008) return { x: 0, y: 0 };
      return next;
    });

    setRotation((prev) => {
      // Si el usuario apunta a un logo o seleccionó uno, pausa/ralentiza para tocarlo cómodamente
      const speedFactor = hoveredIndex !== null ? 0 : selectedId ? 0.15 : 1;
      let nextY = prev.y + (autoRotate ? autoRotateSpeed * speedFactor : 0);
      nextY += clampSpeed(velocity.y);
      return {
        x: SPHERE_MATH.normalizeAngle(prev.x + clampSpeed(velocity.x)),
        y: SPHERE_MATH.normalizeAngle(nextY),
        z: prev.z,
      };
    });
  }, [isDragging, momentumDecay, velocity, clampSpeed, autoRotate, autoRotateSpeed, selectedId, hoveredIndex]);

  useEffect(() => {
    if (!inView) return;
    const tick = () => {
      updateMomentum();
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [inView, updateMomentum]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragMoved.current = 0;
    setVelocity({ x: 0, y: 0 });
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setIsDragging(true);
    dragMoved.current = 0;
    setVelocity({ x: 0, y: 0 });
    lastPointer.current = { x: touch.clientX, y: touch.clientY };
  };

  useEffect(() => {
    if (!isDragging) return;

    const onMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastPointer.current.x;
      const dy = e.clientY - lastPointer.current.y;
      dragMoved.current += Math.hypot(dx, dy);
      const rotDx = -dy * dragSensitivity;
      const rotDy = dx * dragSensitivity;
      setRotation((prev) => ({
        x: SPHERE_MATH.normalizeAngle(prev.x + clampSpeed(rotDx)),
        y: SPHERE_MATH.normalizeAngle(prev.y + clampSpeed(rotDy)),
        z: prev.z,
      }));
      setVelocity({ x: clampSpeed(rotDx), y: clampSpeed(rotDy) });
      lastPointer.current = { x: e.clientX, y: e.clientY };
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const dx = touch.clientX - lastPointer.current.x;
      const dy = touch.clientY - lastPointer.current.y;
      dragMoved.current += Math.hypot(dx, dy);
      if (dragMoved.current > 6) e.preventDefault();
      const rotDx = -dy * dragSensitivity;
      const rotDy = dx * dragSensitivity;
      setRotation((prev) => ({
        x: SPHERE_MATH.normalizeAngle(prev.x + clampSpeed(rotDx)),
        y: SPHERE_MATH.normalizeAngle(prev.y + clampSpeed(rotDy)),
        z: prev.z,
      }));
      setVelocity({ x: clampSpeed(rotDx), y: clampSpeed(rotDy) });
      lastPointer.current = { x: touch.clientX, y: touch.clientY };
    };

    const onUp = () => setIsDragging(false);

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchmove", onTouchMove, { passive: false });
    document.addEventListener("touchend", onUp);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onUp);
    };
  }, [isDragging, dragSensitivity, clampSpeed]);

  const worldPositions: WorldPosition[] = positions.map((pos, index) => {
    const thetaRad = SPHERE_MATH.degreesToRadians(pos.theta);
    const phiRad = SPHERE_MATH.degreesToRadians(pos.phi);
    const rotXRad = SPHERE_MATH.degreesToRadians(rotation.x);
    const rotYRad = SPHERE_MATH.degreesToRadians(rotation.y);

    let x = pos.radius * Math.sin(phiRad) * Math.cos(thetaRad);
    let y = pos.radius * Math.cos(phiRad);
    let z = pos.radius * Math.sin(phiRad) * Math.sin(thetaRad);

    const x1 = x * Math.cos(rotYRad) + z * Math.sin(rotYRad);
    const z1 = -x * Math.sin(rotYRad) + z * Math.cos(rotYRad);
    x = x1;
    z = z1;

    const y2 = y * Math.cos(rotXRad) - z * Math.sin(rotXRad);
    const z2 = y * Math.sin(rotXRad) + z * Math.cos(rotXRad);
    y = y2;
    z = z2;

    const fadeStart = -actualRadius * 0.14;
    const fadeEnd = -actualRadius * 0.56;
    const isVisible = z > fadeEnd;
    let fadeOpacity = 1;
    if (z <= fadeStart) {
      fadeOpacity = Math.max(0.18, (z - fadeEnd) / (fadeStart - fadeEnd));
    }

    const depthRatio = (z + actualRadius) / (2 * actualRadius); // 0..1
    const scale = 0.58 + depthRatio * 0.5;

    return {
      x,
      y,
      z,
      scale,
      zIndex: Math.round(1000 + z),
      isVisible,
      fadeOpacity,
      originalIndex: index,
    };
  });

  const handleToggleSelect = (item: SphereBrandNode, e: React.MouseEvent) => {
    e.stopPropagation();
    if (dragMoved.current > 8) return;
    const nextId = selectedId === item.id ? null : item.id;
    setSelectedId(nextId);
    onSelectChange?.(nextId ? item : null);
  };

  return (
    <div
      ref={containerRef}
      className={`relative select-none cursor-grab active:cursor-grabbing ${className}`}
      style={{
        width: containerSize,
        height: containerSize,
        perspective: `${perspective}px`,
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      onClick={() => {
        if (dragMoved.current <= 8 && selectedId) {
          setSelectedId(null);
          onSelectChange?.(null);
        }
      }}
    >
      {/* Halo editorial sutil detrás de la esfera */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[12%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(246,224,226,0.16) 0%, rgba(244,143,177,0.06) 46%, transparent 72%)",
        }}
      />

      <div className="relative h-full w-full" style={{ zIndex: 10 }}>
        {items.map((item, index) => {
          const pos = worldPositions[index];
          if (!pos || !pos.isVisible) return null;

          const isSelected = selectedId === item.id;
          const isHovered = hoveredIndex === index;
          const circleSize = baseSize * pos.scale;
          const visualScale = isSelected ? 1.56 : isHovered ? 1.2 : 1;

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              aria-label={`Marca ${item.title}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={(e) => handleToggleSelect(item, e)}
              className="absolute cursor-pointer select-none border-0 bg-transparent p-0 focus:outline-none"
              style={{
                width: `${circleSize}px`,
                height: `${circleSize}px`,
                left: `${containerSize / 2 + pos.x}px`,
                top: `${containerSize / 2 + pos.y}px`,
                opacity: isSelected ? 1 : pos.fadeOpacity,
                transform: `translate(-50%, -50%) scale(${visualScale})`,
                transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease",
                zIndex: isSelected ? 2600 : isHovered ? 2100 : pos.zIndex,
              }}
            >
              <div
                className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white p-[14%] transition-all duration-300 ${
                  isSelected
                    ? "border-[2.5px] border-[#f48fb1] shadow-[0_0_0_5px_rgba(244,143,177,0.28),0_16px_38px_rgba(0,0,0,0.45)]"
                    : "border border-[#f6e0e2]/65 shadow-[0_8px_22px_rgba(0,0,0,0.28)] hover:border-[#f48fb1]"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  draggable={false}
                  loading={index < 8 ? "eager" : "lazy"}
                  className="h-full w-full object-contain"
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
