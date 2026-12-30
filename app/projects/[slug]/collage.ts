/**
 * Lays images out as a collage with flush outer edges and even gaps, without
 * cropping. Every way to split the images into nested rows and columns is
 * tried, and the most balanced one wins. The order of the images is kept.
 */

export interface Size {
  width: number;
  height: number;
}

/** In percent of the collage's width and height. */
export interface Tile {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Collage {
  aspectRatio: number;
  tiles: Tile[];
}

interface CollageOptions {
  /** Width in px the layout is made for. It scales from there. */
  width: number;
  gap: number;
  /** Shape to aim for, width divided by height. */
  aspectRatio: number;
}

/** Width as a function of height: `a * height + b`. */
interface Block {
  a: number;
  b: number;
  row: boolean;
  children: Block[];
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

function join(children: Block[], row: boolean, gap: number): Block {
  const gaps = gap * (children.length - 1);
  if (row) {
    return { a: sum(children.map((c) => c.a)), b: sum(children.map((c) => c.b)) + gaps, row, children };
  }
  const a = 1 / sum(children.map((c) => 1 / c.a));
  return { a, b: a * (sum(children.map((c) => c.b / c.a)) - gaps), row, children };
}

/** All ways to cut `items` into two or more runs, each filled by `blocks`. */
function splits(items: Size[], blocks: (run: Size[]) => Block[]): Block[][] {
  const result: Block[][] = [];
  for (let end = 1; end < items.length; end++) {
    const rest = items.slice(end);
    const tails = [...blocks(rest).map((block) => [block]), ...splits(rest, blocks)];
    for (const head of blocks(items.slice(0, end))) {
      for (const tail of tails) result.push([head, ...tail]);
    }
  }
  return result;
}

function arrangements(items: Size[], row: boolean, gap: number): Block[] {
  if (items.length === 1) {
    return [{ a: items[0].width / items[0].height, b: 0, row, children: [] }];
  }
  return splits(items, (run) => arrangements(run, !row, gap)).map((c) => join(c, row, gap));
}

function place(block: Block, { x, y, w, h }: Rect, gap: number): Rect[] {
  if (block.children.length === 0) return [{ x, y, w, h }];
  let offset = 0;
  return block.children.flatMap((child) => {
    const rect = block.row
      ? { x: x + offset, y, w: child.a * h + child.b, h }
      : { x, y: y + offset, w, h: (w - child.b) / child.a };
    offset += (block.row ? rect.w : rect.h) + gap;
    return place(child, rect, gap);
  });
}

/** Lower is better. */
function cost(rects: Rect[], items: Size[], width: number, height: number, target: number) {
  if (rects.some((r) => r.w <= 0 || r.h <= 0)) return Infinity;
  const fair = (width * height) / rects.length;
  return (
    2 * Math.abs(Math.log(width / height / target)) +
    sum(
      rects.map(({ w, h }, i) => {
        const tooSmall = Math.max(0, Math.log(fair / (w * h)));
        const enlarged = Math.max(0, w / items[i].width - 1);
        return (tooSmall ** 2 + 4 * enlarged) / rects.length;
      }),
    )
  );
}

export function layoutCollage(items: Size[], { width, gap, aspectRatio }: CollageOptions): Collage {
  const candidates = [true, false].flatMap((row) => arrangements(items, row, gap));
  let best: { cost: number; rects: Rect[]; height: number } | undefined;

  for (const block of candidates) {
    const height = (width - block.b) / block.a;
    const rects = place(block, { x: 0, y: 0, w: width, h: height }, gap);
    const value = cost(rects, items, width, height, aspectRatio);
    if (!best || value < best.cost) best = { cost: value, rects, height };
  }
  if (!best) return { aspectRatio, tiles: [] };

  const { height, rects } = best;
  return {
    aspectRatio: width / height,
    tiles: rects.map(({ x, y, w, h }) => ({
      left: (x / width) * 100,
      top: (y / height) * 100,
      width: (w / width) * 100,
      height: (h / height) * 100,
    })),
  };
}
