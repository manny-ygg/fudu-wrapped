function advanceSprite(state, ms) {
  const next = {
    mode: state.mode,
    frame: state.frame,
    acc: state.acc + ms,
    idleLoops: state.idleLoops,
    idleFrames: state.idleFrames,
    victoryFrames: state.victoryFrames,
  };
  let guard = 0;
  while (guard < 12) {
    const dur = next.mode === "hold" ? 160 : next.mode === "victory" ? 90 : 140;
    if (next.acc < dur) break;
    next.acc -= dur;
    if (next.mode === "hold") {
      next.mode = "victory";
      next.frame = 0;
      next.idleLoops = 0;
    } else {
      next.frame += 1;
      const count = next.mode === "victory" ? next.victoryFrames : next.idleFrames;
      if (next.frame >= count) {
        if (next.mode === "idle") {
          next.idleLoops += 1;
          if (next.idleLoops >= 1) {
            next.mode = "hold";
            next.frame = next.idleFrames - 1;
            next.idleLoops = 0;
          } else {
            next.frame = 0;
          }
        } else {
          next.mode = "idle";
          next.frame = 0;
          next.idleLoops = 0;
        }
      }
    }
    guard += 1;
  }
  return next;
}

function spriteFile(state) {
  const folder = state.mode === "victory" ? "victory" : "idle";
  return folder + "/" + state.frame + ".png";
}

globalThis.advanceSprite = advanceSprite;
globalThis.spriteFile = spriteFile;
