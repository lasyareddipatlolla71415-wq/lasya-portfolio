
"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const routes = [
  "/",
  "/about",
  "/skills",
  "/projects",
  "/education",
  "/certifications",
  "/contact",
];

export default function ScrollNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const isNavigating = useRef(false);
  const scrollAmount = useRef(0);
  const touchStartY = useRef(0);
  const touchStartX = useRef(0);

  useEffect(() => {
    scrollAmount.current = 0;
    isNavigating.current = true;

    const unlockTimer = window.setTimeout(() => {
      isNavigating.current = false;
    }, 1000);

    let resetTimer: number | undefined;

    const navigate = (direction: number) => {
      if (isNavigating.current) return;

      const currentIndex = routes.indexOf(pathname);

      if (currentIndex === -1) return;

      const nextIndex = currentIndex + direction;

      if (nextIndex < 0 || nextIndex >= routes.length) {
        return;
      }

      isNavigating.current = true;
      scrollAmount.current = 0;

      router.push(routes[nextIndex]);
    };

    const isAtBoundary = (direction: number) => {
      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const pageHeight =
        document.documentElement.scrollHeight;

      if (direction > 0) {
        return scrollTop + viewportHeight >= pageHeight - 8;
      }

      return scrollTop <= 8;
    };

    const ignoreTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;

      return Boolean(
        target.closest(
          "input, textarea, select, [contenteditable], .mobile-navigation, [data-no-scroll-navigation]"
        )
      );
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || ignoreTarget(event.target)) return;

      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        return;
      }

      if (isNavigating.current) return;

      const direction = event.deltaY > 0 ? 1 : -1;

      if (!isAtBoundary(direction)) {
        scrollAmount.current = 0;
        return;
      }

      const multiplier =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? window.innerHeight
            : 1;

      scrollAmount.current += event.deltaY * multiplier;

      window.clearTimeout(resetTimer);

      resetTimer = window.setTimeout(() => {
        scrollAmount.current = 0;
      }, 200);

      if (Math.abs(scrollAmount.current) >= 80) {
        navigate(scrollAmount.current > 0 ? 1 : -1);
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;

      touchStartY.current = event.touches[0].clientY;
      touchStartX.current = event.touches[0].clientX;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (ignoreTarget(event.target)) return;

      if (event.touches.length !== 0) return;

      const deltaY =
        touchStartY.current -
        event.changedTouches[0].clientY;

      const deltaX =
        touchStartX.current -
        event.changedTouches[0].clientX;

      if (Math.abs(deltaY) < 80) return;

      if (Math.abs(deltaX) > Math.abs(deltaY)) return;

      const direction = deltaY > 0 ? 1 : -1;

      if (isAtBoundary(direction)) {
        navigate(direction);
      }
    };

    window.addEventListener("wheel", handleWheel, {
      passive: true,
    });

    window.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });

    window.addEventListener("touchend", handleTouchEnd, {
      passive: true,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);

      window.clearTimeout(unlockTimer);
      window.clearTimeout(resetTimer);
    };
  }, [pathname, router]);

  return null;
}
