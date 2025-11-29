import * as React from "react";

const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

interface Breakpoints {
  mobile: number;
  tablet: number;
  desktop: number;
}

export function useIsMobile(breakpoints: Breakpoints = { mobile: MOBILE_BREAKPOINT, tablet: TABLET_BREAKPOINT, desktop: 1200 }) {
  const [device, setDevice] = React.useState<'mobile' | 'tablet' | 'desktop' | undefined>(undefined);
  const [windowSize, setWindowSize] = React.useState<{ width: number; height: number } | undefined>(undefined);

  React.useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === "undefined") {
      return;
    }

    const updateDeviceType = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setWindowSize({ width, height });

      if (width < breakpoints.mobile) {
        setDevice('mobile');
      } else if (width < breakpoints.tablet) {
        setDevice('tablet');
      } else {
        setDevice('desktop');
      }
    };

    // Initial detection
    updateDeviceType();

    // Create media query listeners
    const mobileMediaQuery = window.matchMedia(`(max-width: ${breakpoints.mobile - 1}px)`);
    const tabletMediaQuery = window.matchMedia(`(min-width: ${breakpoints.mobile}px) and (max-width: ${breakpoints.tablet - 1}px)`);

    const handleMobileChange = (e: MediaQueryListEvent) => {
      if (e.matches) setDevice('mobile');
    };

    const handleTabletChange = (e: MediaQueryListEvent) => {
      if (e.matches) setDevice('tablet');
    };

    // Fallback: resize listener for better compatibility
    const handleResize = () => {
      updateDeviceType();
    };

    // Add event listeners
    mobileMediaQuery.addEventListener("change", handleMobileChange);
    tabletMediaQuery.addEventListener("change", handleTabletChange);
    window.addEventListener("resize", handleResize);

    return () => {
      mobileMediaQuery.removeEventListener("change", handleMobileChange);
      tabletMediaQuery.removeEventListener("change", handleTabletChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [breakpoints.mobile, breakpoints.tablet]);

  return {
    isMobile: device === 'mobile',
    isTablet: device === 'tablet',
    isDesktop: device === 'desktop',
    deviceType: device,
    windowSize,
    breakpoints
  };
}

// Backward compatibility - original hook
export function useIsMobileBasic() {
  const { isMobile } = useIsMobile();
  return isMobile;
}

// Custom hook for specific breakpoint
export function useBreakpoint(breakpoint: number) {
  const [isBelow, setIsBelow] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const onChange = () => {
      setIsBelow(window.innerWidth < breakpoint);
    };
    
    mql.addEventListener("change", onChange);
    setIsBelow(window.innerWidth < breakpoint);
    
    return () => mql.removeEventListener("change", onChange);
  }, [breakpoint]);

  return !!isBelow;
}