/**
 * Custom hook for managing thumbnail visibility using Intersection Observer.
 * Handles lazy loading and memory management by unmounting thumbnails far off-screen.
 */

import * as React from "react";

import { INTERSECTION_OBSERVER } from "@/lib/pdf/constants";

/**
 * Return type for useThumbnailIntersection hook.
 */
interface UseThumbnailIntersectionReturn {
  /** Whether thumbnail is visible in viewport */
  readonly isVisible: boolean;
  /** Whether thumbnail should be unmounted (far off-screen) */
  readonly shouldUnmount: boolean;
  /** Height to hold until the content is back, so unloading never moves the page */
  readonly reservedHeight: number | undefined;
  /** Call once the content is rendered */
  readonly releaseHeight: () => void;
  /** Ref to attach to thumbnail element */
  readonly thumbnailRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Custom hook for managing thumbnail visibility using Intersection Observer.
 *
 * Unloads thumbnails far off-screen to free memory. This is important for
 * large documents where rendering all thumbnails would consume too much memory.
 *
 * @returns Visibility state and ref for thumbnail element
 */
export function useThumbnailIntersection(): UseThumbnailIntersectionReturn {
  const [isVisible, setIsVisible] = React.useState(false);
  const [shouldUnmount, setShouldUnmount] = React.useState(false);
  const [reservedHeight, setReservedHeight] = React.useState<number>();
  const releaseHeight = React.useCallback(
    () => setReservedHeight(undefined),
    []
  );
  const thumbnailRef = React.useRef<HTMLDivElement>(null);

  // Intersection Observer for lazy loading and memory management
  // Unloads thumbnails far off-screen to free memory
  React.useEffect(() => {
    const element = thumbnailRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setReservedHeight(entry.boundingClientRect.height || undefined);
        }
        setShouldUnmount(!entry.isIntersecting);
      },
      {
        rootMargin: INTERSECTION_OBSERVER.LOAD_MARGIN,
        // Pages scroll inside the tool canvas, which rootMargin does not reach.
        scrollMargin: INTERSECTION_OBSERVER.LOAD_MARGIN,
        threshold: INTERSECTION_OBSERVER.THRESHOLD,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, []);

  return {
    isVisible,
    shouldUnmount,
    reservedHeight,
    releaseHeight,
    thumbnailRef,
  };
}
