"use client";

import { useEffect, useRef } from "react";

export interface GameKeys {
  left: boolean;
  right: boolean;
  jump: boolean;
  sprint: boolean;
}

export function useGameKeys(): React.MutableRefObject<GameKeys> {
  const keys = useRef<GameKeys>({ left: false, right: false, jump: false, sprint: false });

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case "ArrowLeft": case "KeyA": keys.current.left = true; break;
        case "ArrowRight": case "KeyD": keys.current.right = true; break;
        case "Space": keys.current.jump = true; e.preventDefault(); break;
        case "ShiftLeft": case "ShiftRight": keys.current.sprint = true; break;
      }
    };
    const onUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case "ArrowLeft": case "KeyA": keys.current.left = false; break;
        case "ArrowRight": case "KeyD": keys.current.right = false; break;
        case "Space": keys.current.jump = false; break;
        case "ShiftLeft": case "ShiftRight": keys.current.sprint = false; break;
      }
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, []);

  return keys;
}
