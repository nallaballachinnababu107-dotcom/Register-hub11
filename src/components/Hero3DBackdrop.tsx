import ThreeHeroBackground from './ThreeHeroBackground';

interface Hero3DBackdropProps {
  variant?: 'hero' | 'banner' | 'subtle';
}

/**
 * Reusable 3D WebGL backdrop combining composite Three.js sculptures,
 * perspective isometric floor grid, and soft atmospheric depth glows.
 */
export default function Hero3DBackdrop({ variant = 'banner' }: Hero3DBackdropProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-3d opacity-35 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#F28C28]/20 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sky-400/18 blur-3xl z-0"
      />
      <ThreeHeroBackground variant={variant} />
    </>
  );
}
