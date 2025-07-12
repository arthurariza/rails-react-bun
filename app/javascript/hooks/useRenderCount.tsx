import { useRef, useEffect } from "react";

export function useRenderCount(name: string) {
  const count = useRef(1);

  useEffect(() => {
    count.current++;
    console.log(`${name} rendered ${count.current} times`);
  });

  return count.current;
}