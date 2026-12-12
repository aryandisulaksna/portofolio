"use client";

import { useEffect, useRef, type ReactNode, type AnchorHTMLAttributes, type HTMLAttributes } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let tx = -600;
    let ty = -600;
    let cx = -600;
    let cy = -600;

    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cx - 260}px, ${cy - 260}px, 0)`;
      }
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 hidden size-[520px] rounded-full lg:block"
      style={{
        transform: "translate3d(-600px, -600px, 0)",
        willChange: "transform",
        background: "radial-gradient(circle, rgba(250, 204, 21, 0.24) 0%, rgba(250, 204, 21, 0.08) 40%, rgba(250, 204, 21, 0) 70%)",
      }}
    />
  );
}

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_14px_36px_rgba(15,46,34,0.12)] ${className}`}
    >
      {children}
    </div>
  );
}

export function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

type MotionDivProps = HTMLAttributes<HTMLDivElement> & {
  initial?: unknown;
  animate?: unknown;
  whileInView?: unknown;
  whileHover?: unknown;
  viewport?: unknown;
  transition?: unknown;
};

export function MotionDiv({
  children,
  className = "",
  initial: _i,
  animate: _a,
  whileInView: _wiv,
  whileHover: _wh,
  viewport: _v,
  transition: _t,
  ...rest
}: MotionDivProps) {
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  );
}

type MotionAProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  initial?: unknown;
  animate?: unknown;
  whileHover?: unknown;
  transition?: unknown;
};

export function MotionA({
  children,
  className = "",
  initial: _i,
  animate: _a,
  whileHover: _wh,
  transition: _t,
  ...rest
}: MotionAProps) {
  return (
    <a className={`transition-transform duration-200 hover:-translate-y-1 ${className}`} {...rest}>
      {children}
    </a>
  );
}

type MotionSpanProps = HTMLAttributes<HTMLSpanElement> & {
  initial?: unknown;
  animate?: unknown;
  whileHover?: unknown;
  transition?: unknown;
};

export function MotionSpan({
  children,
  className = "",
  initial: _i,
  animate: _a,
  whileHover: _wh,
  transition: _t,
  ...rest
}: MotionSpanProps) {
  return (
    <span className={className} {...rest}>
      {children}
    </span>
  );
}
