import * as React from "react";
export * from "lucide-react";

// Mds* is canonical across Figma, code, and docs (25 core icons).
export * from "./components/MdsAddIcon";
export * from "./components/MdsArrowRightIcon";
export * from "./components/MdsCheckIcon";
export * from "./components/MdsCloseIcon";
export * from "./components/MdsDocumentIcon";
export * from "./components/MdsHomeIcon";
export * from "./components/MdsMenuIcon";
export * from "./components/MdsSearchIcon";
export * from "./components/MdsUserIcon";

// Status (4)
export * from "./components/MdsCheckCircleIcon";
export * from "./components/MdsAlertTriangleIcon";
export * from "./components/MdsXCircleIcon";
export * from "./components/MdsInfoIcon";

// Canvas & Assets (6)
export * from "./components/MdsLayersIcon";
export * from "./components/MdsImageIcon";
export * from "./components/MdsShapesIcon";
export * from "./components/MdsPaletteIcon";
export * from "./components/MdsBookmarkIcon";
export * from "./components/MdsLinkIcon";

// Actions & Nav (6)
export * from "./components/MdsFilterIcon";
export * from "./components/MdsCopyIcon";
export * from "./components/MdsTrashIcon";
export * from "./components/MdsDownloadIcon";
export * from "./components/MdsUploadIcon";
export * from "./components/MdsExternalLinkIcon";

// Sng* remains a source-compatible alias for the original 9 pre-MDS icons only.
// New v1.1+ icons use canonical Mds* exports exclusively.
export { MdsAddIcon as SngAddIcon } from "./components/MdsAddIcon";
export { MdsArrowRightIcon as SngArrowRightIcon } from "./components/MdsArrowRightIcon";
export { MdsCheckIcon as SngCheckIcon } from "./components/MdsCheckIcon";
export { MdsCloseIcon as SngCloseIcon } from "./components/MdsCloseIcon";
export { MdsDocumentIcon as SngDocumentIcon } from "./components/MdsDocumentIcon";
export { MdsHomeIcon as SngHomeIcon } from "./components/MdsHomeIcon";
export { MdsMenuIcon as SngMenuIcon } from "./components/MdsMenuIcon";
export { MdsSearchIcon as SngSearchIcon } from "./components/MdsSearchIcon";
export { MdsUserIcon as SngUserIcon } from "./components/MdsUserIcon";
