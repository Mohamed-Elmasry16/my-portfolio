import React from 'react';

interface TopographicBackdropProps {
  className?: string;
  subtle?: boolean;
}

/**
 * Pure matte deep charcoal (#0A0D14) canvas with seamless, organic
 * topographic elevation contour waves (stroke rgba(255,255,255,0.055), 1px).
 * Zero grids, zero circuits, zero glowing dots or radial neon blobs.
 */
export const TopographicBackdrop: React.FC<TopographicBackdropProps> = ({
  className = '',
  subtle = false,
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0A0D14] [contain:strict] [transform:translateZ(0)] ${className}`}
    >
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 h-full w-full ${subtle ? 'opacity-85' : 'opacity-100'}`}
      >
        <g stroke="rgba(255, 255, 255, 0.055)" strokeWidth="1" strokeLinecap="round">
          {/* Upper-right organic elevation peak contours */}
          <path d="M880 -60 C950 55, 1025 135, 1140 190 C1255 245, 1345 275, 1500 390" />
          <path d="M935 -60 C1000 45, 1070 118, 1175 168 C1280 218, 1365 248, 1505 348" />
          <path d="M995 -60 C1052 38, 1118 102, 1212 146 C1308 192, 1385 220, 1510 305" />
          <path d="M1060 -60 C1108 28, 1168 85, 1252 124 C1336 164, 1405 190, 1515 262" />
          <path d="M1130 -60 C1170 18, 1222 68, 1296 102 C1368 136, 1428 158, 1518 218" />
          <path d="M1205 -60 C1238 8, 1280 50, 1344 80 C1402 108, 1455 128, 1520 172" />
          <path d="M820 -60 C898 68, 980 158, 1105 218 C1228 278, 1325 310, 1495 438" />

          {/* Center-left flowing valley contour rings */}
          <path d="M-80 165 C45 142, 145 175, 225 248 C305 322, 300 432, 205 492 C110 552, -10 520, -80 465" />
          <path d="M-80 212 C28 192, 118 220, 185 282 C252 344, 248 432, 170 480 C92 528, -5 498, -80 445" />
          <path d="M-80 258 C12 242, 88 265, 142 315 C196 365, 192 432, 132 468 C72 504, 2 478, -80 422" />
          <path d="M-80 305 C-4 294, 58 310, 98 348 C138 386, 134 432, 92 456 C50 480, 5 458, -80 398" />

          {/* Lower-left sweeping topographic ridge */}
          <path d="M-70 595 C65 628, 170 675, 290 725 C410 775, 495 835, 580 960" />
          <path d="M-70 645 C52 676, 148 718, 258 764 C368 810, 448 864, 522 965" />
          <path d="M-70 698 C40 724, 128 762, 226 804 C324 846, 398 892, 464 970" />
          <path d="M-70 752 C28 774, 108 806, 194 844 C280 882, 348 922, 405 975" />
          <path d="M-70 810 C18 828, 86 854, 160 886 C234 918, 292 948, 340 980" />

          {/* Lower-right organic closed elevation island */}
          <path d="M980 680 C1065 605, 1215 588, 1325 642 C1435 696, 1475 805, 1390 885 C1305 965, 1110 960, 1015 885 C920 810, 895 755, 980 680 Z" />
          <path d="M1032 708 C1098 650, 1212 638, 1296 678 C1380 718, 1410 800, 1346 862 C1282 924, 1134 918, 1060 862 C986 806, 966 766, 1032 708 Z" />
          <path d="M1085 736 C1132 696, 1212 688, 1270 716 C1328 744, 1348 800, 1304 842 C1260 884, 1158 880, 1106 842 C1054 804, 1038 776, 1085 736 Z" />
          <path d="M1140 765 C1168 742, 1214 738, 1246 754 C1278 770, 1288 802, 1264 824 C1240 846, 1182 844, 1152 822 C1122 800, 1112 788, 1140 765 Z" />

          {/* Subtle mid-canvas connecting contour waves */}
          <path d="M410 -40 C485 110, 590 215, 725 275 C860 335, 960 415, 1010 545" opacity="0.6" />
          <path d="M350 -40 C432 128, 545 245, 692 312 C838 378, 940 465, 995 605" opacity="0.45" />
        </g>
      </svg>
    </div>
  );
};
