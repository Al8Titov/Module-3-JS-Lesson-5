import { useState } from 'react';
import { useWindowEvent } from './useWindowEvent';

type ScrollPosition = {
  x: number;
  y: number;
};

type ScrollToOptions = {
  x?: number;
  y?: number;
};

export function useWindowScroll() {
  const [scroll, setScroll] = useState<ScrollPosition>(() => ({
    x: window.scrollX,
    y: window.scrollY,
  }));

  const handleScroll = () => {
    setScroll({
      x: window.scrollX,
      y: window.scrollY,
    });
  };

  useWindowEvent('scroll', handleScroll);

  const scrollTo = ({ x, y }: ScrollToOptions) => {
    window.scrollTo({
      left: x ?? window.scrollX,
      top: y ?? window.scrollY,
      behavior: 'smooth',
    });
  };

  return [scroll, scrollTo] as const;
}