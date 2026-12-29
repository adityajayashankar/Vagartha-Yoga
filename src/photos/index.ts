// Made by scripts/prepare-photos.mjs. Do not edit by hand.
import type { StaticImageData } from "next/image";
import alone1200avif from "./sizes/alone-1200.avif";
import alone1200webp from "./sizes/alone-1200.webp";
import alone400avif from "./sizes/alone-400.avif";
import alone400webp from "./sizes/alone-400.webp";
import alone640avif from "./sizes/alone-640.avif";
import alone640webp from "./sizes/alone-640.webp";
import alone900avif from "./sizes/alone-900.avif";
import alone900webp from "./sizes/alone-900.webp";
import jasmine1100avif from "./sizes/jasmine-1100.avif";
import jasmine1100webp from "./sizes/jasmine-1100.webp";
import jasmine400avif from "./sizes/jasmine-400.avif";
import jasmine400webp from "./sizes/jasmine-400.webp";
import jasmine640avif from "./sizes/jasmine-640.avif";
import jasmine640webp from "./sizes/jasmine-640.webp";
import jasmine900avif from "./sizes/jasmine-900.avif";
import jasmine900webp from "./sizes/jasmine-900.webp";
import lamp1100avif from "./sizes/lamp-1100.avif";
import lamp1100webp from "./sizes/lamp-1100.webp";
import lamp400avif from "./sizes/lamp-400.avif";
import lamp400webp from "./sizes/lamp-400.webp";
import lamp640avif from "./sizes/lamp-640.avif";
import lamp640webp from "./sizes/lamp-640.webp";
import lamp900avif from "./sizes/lamp-900.avif";
import lamp900webp from "./sizes/lamp-900.webp";
import loom1200avif from "./sizes/loom-1200.avif";
import loom1200webp from "./sizes/loom-1200.webp";
import loom400avif from "./sizes/loom-400.avif";
import loom400webp from "./sizes/loom-400.webp";
import loom640avif from "./sizes/loom-640.avif";
import loom640webp from "./sizes/loom-640.webp";
import loom900avif from "./sizes/loom-900.avif";
import loom900webp from "./sizes/loom-900.webp";
import postnatal1200avif from "./sizes/postnatal-1200.avif";
import postnatal1200webp from "./sizes/postnatal-1200.webp";
import postnatal400avif from "./sizes/postnatal-400.avif";
import postnatal400webp from "./sizes/postnatal-400.webp";
import postnatal640avif from "./sizes/postnatal-640.avif";
import postnatal640webp from "./sizes/postnatal-640.webp";
import postnatal900avif from "./sizes/postnatal-900.avif";
import postnatal900webp from "./sizes/postnatal-900.webp";
import prenatal1200avif from "./sizes/prenatal-1200.avif";
import prenatal1200webp from "./sizes/prenatal-1200.webp";
import prenatal400avif from "./sizes/prenatal-400.avif";
import prenatal400webp from "./sizes/prenatal-400.webp";
import prenatal640avif from "./sizes/prenatal-640.avif";
import prenatal640webp from "./sizes/prenatal-640.webp";
import prenatal900avif from "./sizes/prenatal-900.avif";
import prenatal900webp from "./sizes/prenatal-900.webp";
import regular1200avif from "./sizes/regular-1200.avif";
import regular1200webp from "./sizes/regular-1200.webp";
import regular400avif from "./sizes/regular-400.avif";
import regular400webp from "./sizes/regular-400.webp";
import regular640avif from "./sizes/regular-640.avif";
import regular640webp from "./sizes/regular-640.webp";
import regular900avif from "./sizes/regular-900.avif";
import regular900webp from "./sizes/regular-900.webp";
import river1200avif from "./sizes/river-1200.avif";
import river1200webp from "./sizes/river-1200.webp";
import river1800avif from "./sizes/river-1800.avif";
import river1800webp from "./sizes/river-1800.webp";
import river2600avif from "./sizes/river-2600.avif";
import river2600webp from "./sizes/river-2600.webp";
import river400avif from "./sizes/river-400.avif";
import river400webp from "./sizes/river-400.webp";
import river640avif from "./sizes/river-640.avif";
import river640webp from "./sizes/river-640.webp";
import river900avif from "./sizes/river-900.avif";
import river900webp from "./sizes/river-900.webp";
import room1200avif from "./sizes/room-1200.avif";
import room1200webp from "./sizes/room-1200.webp";
import room1800avif from "./sizes/room-1800.avif";
import room1800webp from "./sizes/room-1800.webp";
import room2400avif from "./sizes/room-2400.avif";
import room2400webp from "./sizes/room-2400.webp";
import room400avif from "./sizes/room-400.avif";
import room400webp from "./sizes/room-400.webp";
import room640avif from "./sizes/room-640.avif";
import room640webp from "./sizes/room-640.webp";
import room900avif from "./sizes/room-900.avif";
import room900webp from "./sizes/room-900.webp";

export type Picture = {
  width: number;
  height: number;
  avif: StaticImageData[];
  webp: StaticImageData[];
};

export const alone: Picture = {
  width: 1200,
  height: 1500,
  avif: [alone400avif, alone640avif, alone900avif, alone1200avif],
  webp: [alone400webp, alone640webp, alone900webp, alone1200webp],
};
export const jasmine: Picture = {
  width: 1100,
  height: 1467,
  avif: [jasmine400avif, jasmine640avif, jasmine900avif, jasmine1100avif],
  webp: [jasmine400webp, jasmine640webp, jasmine900webp, jasmine1100webp],
};
export const lamp: Picture = {
  width: 1100,
  height: 1375,
  avif: [lamp400avif, lamp640avif, lamp900avif, lamp1100avif],
  webp: [lamp400webp, lamp640webp, lamp900webp, lamp1100webp],
};
export const loom: Picture = {
  width: 1200,
  height: 1700,
  avif: [loom400avif, loom640avif, loom900avif, loom1200avif],
  webp: [loom400webp, loom640webp, loom900webp, loom1200webp],
};
export const postnatal: Picture = {
  width: 1200,
  height: 1600,
  avif: [
    postnatal400avif,
    postnatal640avif,
    postnatal900avif,
    postnatal1200avif,
  ],
  webp: [
    postnatal400webp,
    postnatal640webp,
    postnatal900webp,
    postnatal1200webp,
  ],
};
export const prenatal: Picture = {
  width: 1200,
  height: 1600,
  avif: [prenatal400avif, prenatal640avif, prenatal900avif, prenatal1200avif],
  webp: [prenatal400webp, prenatal640webp, prenatal900webp, prenatal1200webp],
};
export const regular: Picture = {
  width: 1200,
  height: 1600,
  avif: [regular400avif, regular640avif, regular900avif, regular1200avif],
  webp: [regular400webp, regular640webp, regular900webp, regular1200webp],
};
export const river: Picture = {
  width: 2600,
  height: 965,
  avif: [
    river400avif,
    river640avif,
    river900avif,
    river1200avif,
    river1800avif,
    river2600avif,
  ],
  webp: [
    river400webp,
    river640webp,
    river900webp,
    river1200webp,
    river1800webp,
    river2600webp,
  ],
};
export const room: Picture = {
  width: 2400,
  height: 1360,
  avif: [
    room400avif,
    room640avif,
    room900avif,
    room1200avif,
    room1800avif,
    room2400avif,
  ],
  webp: [
    room400webp,
    room640webp,
    room900webp,
    room1200webp,
    room1800webp,
    room2400webp,
  ],
};
