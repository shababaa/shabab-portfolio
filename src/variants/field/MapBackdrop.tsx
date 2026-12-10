const ridgePaths = [
  'M-90 690 Q130 570 315 650 T690 565 T1060 610 T1450 455 T1720 510',
  'M-90 725 Q130 605 315 685 T690 600 T1060 645 T1450 490 T1720 545',
  'M-90 760 Q130 640 315 720 T690 635 T1060 680 T1450 525 T1720 580',
  'M-90 795 Q130 675 315 755 T690 670 T1060 715 T1450 560 T1720 615',
  'M-90 830 Q130 710 315 790 T690 705 T1060 750 T1450 595 T1720 650',
  'M-90 865 Q130 745 315 825 T690 740 T1060 785 T1450 630 T1720 685',
]

function MapDrawing() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="map__contours" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M700 105 C790 18 890 30 930 108 S1050 216 1140 132 S1310 13 1390 100 S1550 225 1660 130" />
        <path d="M670 135 C775 44 876 61 908 137 S1045 247 1150 165 S1320 48 1400 137 S1545 260 1670 165" />
        <path d="M640 166 C760 76 860 92 885 165 S1040 280 1160 198 S1330 82 1410 172 S1540 295 1680 200" />
        <path d="M610 200 C745 110 845 127 865 198 S1030 315 1170 235 S1345 120 1425 210 S1540 330 1690 235" />
        <path d="M580 236 C730 143 835 159 845 233 S1020 352 1180 270 S1360 158 1440 248 S1540 365 1700 270" />
        <path d="M535 270 C710 175 825 194 827 268 S1010 386 1190 307 S1375 196 1455 285 S1540 405 1710 310" />
        <path d="M500 305 C695 210 815 228 812 302 S1000 420 1200 344 S1390 232 1470 322 S1540 440 1720 345" />
        <path d="M-100 350 C30 292 155 315 220 370 S370 455 490 398 S665 290 760 370" />
        <path d="M-100 383 C30 325 155 348 220 403 S370 488 490 431 S665 323 760 403" />
        <path d="M-100 416 C30 358 155 381 220 436 S370 521 490 464 S665 356 760 436" />
        <path d="M-100 449 C30 391 155 414 220 469 S370 554 490 497 S665 389 760 469" />
        {ridgePaths.map((path) => <path key={`${path}-ridge`} d={path} />)}
      </g>
      <g className="map__trail" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M150 820 C230 745 265 740 337 770 S480 735 545 680 S660 665 710 590 S870 520 908 445 S1000 388 1075 325 S1190 270 1260 222 S1390 185 1465 105" strokeWidth="2" strokeDasharray="3 9" />
        <circle cx="337" cy="770" r="4" />
        <circle cx="710" cy="590" r="4" />
        <circle cx="1075" cy="325" r="4" />
        <circle cx="1465" cy="105" r="5" />
      </g>
      <g className="map__marks" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M1325 705 l16 -42 16 42 -16 -10z M1341 663 v74 M1307 700 h68" />
        <circle cx="1341" cy="700" r="51" strokeDasharray="2 10" />
        <path d="M1130 740 l18 -31 18 31 M1150 746 l22 -39 22 39 M1176 747 l16 -28 16 28" />
        <path d="M220 215 l15 -26 15 26 M240 220 l20 -36 20 36 M270 220 l16 -28 16 28" />
      </g>
    </svg>
  )
}

export function MapBackdrop() {
  return (
    <div className="map" aria-hidden="true">
      <div className="map__base"><MapDrawing /></div>
      <div className="map__reveal"><MapDrawing /></div>
    </div>
  )
}
