// Each web page has its own hand-drawn masthead. No remote image requests.
export const art = {
  moth: `<rect width="400" height="160" fill="#14194c"/>
  <g fill="#f3e7ad">${Array.from({length:92},(_,i)=>'<circle cx="'+((17+i*223)%399)+'" cy="'+((i*i*23+i*7)%159)+'" r="'+(i%4===0?1.25:.65)+'"/>').join('')}</g>
  <g transform="translate(80 77) rotate(-23)" stroke="#ffedb9" fill="none">
    <circle r="49" stroke-dasharray="2 5"/><circle r="40" fill="#ffefc0"/>
    <path d="M3 -39C-24 -20 -6 33 32 22A40 40 0 0 0 3 -39" fill="#14194c" stroke="none"/>
    <path d="M-25 -14q8 6 13 -1m-13 12q4 13 13 11" stroke="#14194c" stroke-width="2.1"/>
    <path d="M-43 -6C-103 6 -86 23 10 14S112 -14 40 -7" stroke-width="1.7"/>
  </g><g fill="#ffefc0" text-anchor="middle">
  <text x="254" y="91" font-family="Georgia,serif" font-size="48" letter-spacing="-2" font-style="italic">Moonmilk</text>
  <text x="258" y="117" font-family="monospace" font-size="11.5" letter-spacing="3">THE NIGHT ALMANAC</text></g>
  <path d="M165 38h12m-6 -6v12m180 -16h15m-7 -7v14m-314 87h11m-5 -6v11" stroke="#fff1bc" stroke-width="1.6"/>`,
  pico: `<rect width="400" height="160" fill="#fff1d9"/>
    ${Array.from({length:14},(_,i)=>'<path d="M'+(i*32-17)+' 0l-7 11h13l7 -11zM'+(i*32-17)+' 149l-7 11h13l7 -11z" fill="#cc3a25"/><path d="M'+(i*32-1)+' 0l-7 11h13l7 -11zM'+(i*32-1)+' 149l-7 11h13l7 -11z" fill="#154790"/>').join('')}
    <g transform="rotate(-5 186 80)" fill="#b12817"><text x="28" y="92" font-family="Georgia,serif" font-weight="bold" font-size="50" letter-spacing="-2.5">Slow Post</text>
    <text x="34" y="118" font-size="12" font-family="monospace" letter-spacing="2">BY SNAIL MAIL ONLY</text></g>
    <g transform="translate(306 80) rotate(9)" stroke="#16468b" stroke-width="2.5" fill="none" stroke-linecap="round">
      <circle r="52" stroke-dasharray="4 3"/><circle r="46"/>
      <path d="M-36 19Q-20 18 2 12Q18 7 19 -6Q24 -22 32 -12Q40 -3 30 12Q26 23 13 23L-31 23Z" fill="#fff1d9"/>
      <circle cx="-8" cy="-2" r="22" fill="#ffdfb6"/>
      <path d="M-9 4C-19 2 -12 -9 -6 -6C6 -1 -4 15 -14 11Q-28 6 -21 -9Q-14 -23 2 -15M21 -11l-2 -10M30 -13l4 -8m-9 24q3 4 8 -1"/>
      <g fill="#16468b"><circle cx="19" cy="-21" r="2"/><circle cx="34" cy="-21" r="2"/></g>
      <path d="M-75 -40q18 -8 34 1t30 -1m-63 7q18 -8 34 1t30 -1m-63 7q18 -8 34 1t30 -1" stroke-width="1.2"/>
    </g>`,
  fern: `<rect width="400" height="160" fill="#a0e695"/>
    <g fill="#093b2d">
      <path d="M0 0h400v23H0zM0 137h400v23H0z"/>
      <text x="27" y="94" font-family="Arial, sans-serif" font-size="54" letter-spacing="-3.3" font-weight="900" transform="skewX(-7)">MOSS FM</text>
      <text x="27" y="119" font-family="monospace" font-size="12.5" font-weight="bold" letter-spacing="2.4">88.3 • FIELD RADIO</text>
    </g>
    <g fill="#a0e695">${Array.from({length:50},(_,i)=>'<path d="M'+(i*8+4)+' 12v'+(4+Math.round(6*Math.cos(i*0.41)*Math.sin(i*37)))+'m0 124v6" stroke="#a0e695" stroke-width="2"/>').join('')}</g>
    <g transform="translate(310 81) rotate(-7)" stroke="#093b2d" stroke-width="3.5" fill="#e1ffc2" stroke-linecap="round">
      <path d="M-26 -21L23 -45"/><circle cx="23" cy="-45" r="2"/><rect x="-47" y="-25" width="103" height="66" rx="7" fill="#093b2d"/>
      <rect x="-52" y="-30" width="103" height="66" rx="7"/>
      <circle cx="-19" cy="3" r="23"/><circle cx="-19" cy="3" r="16"/><circle cx="-19" cy="3" r="7" fill="#093b2d"/>
      <path d="M12 -15h28m-28 7h28m-28 7h28"/><circle cx="18" cy="16" r="6"/><circle cx="35" cy="16" r="6" fill="#ff6926"/>
    </g>`,
  brine: `<rect width="400" height="160" fill="#a5d9fa"/>
    <circle cx="306" cy="72" r="44" fill="#ff5939"/>
    <path d="M259 45l10 4 9 -7m56 -13l9 5 10 -7m-125 9l8 3 6 -6" fill="none" stroke="#003d71" stroke-width="2"/>
    <path d="M0 94h400v66H0" fill="#1868a6"/>
    ${Array.from({length:6},(_,i)=>'<path d="M0 '+(99+11*i)+'q10 -4 20 0'+('t20 0'.repeat(19))+'" stroke="#bfeeff" stroke-width="2" fill="none"/>').join('')}
    <path d="M270 96h70m-60 12h51m-43 11h34m-25 11h19" stroke="#ffdf89" stroke-width="3"/>
    <text x="17" y="81" font-family="Georgia,serif" font-size="54" letter-spacing="-2" font-weight="bold" fill="#09335e">Oddwater</text>
    <path d="M25 29h145" stroke="#16468b"/><text x="24" y="24" fill="#16468b" font-size="11.5" font-family="monospace" letter-spacing="3">TIDE JOURNAL</text>`,
  pip: `<rect width="400" height="160" fill="#ffe687"/>
    <g stroke="#643117" fill="none"><rect x="7" y="7" width="386" height="146" rx="8" stroke-width="2"/><rect x="12" y="12" width="376" height="136" rx="6"/>
    <g transform="translate(80 77) rotate(12)" stroke-width="3.3">
      <path d="M0 -32q1 -16 -12 -21" stroke-linecap="round"/>
      <path d="M0 -40Q-1 -56 27 -54Q23 -34 0 -40" fill="#2f7934"/>
      <path fill="#bad14f" d="M-21 -12Q-20 -35 -3 -35Q14 -35 19 -15C21 2 43 2 43 23Q44 54 4 48Q-37 56 -39 27C-42 9 -22 3 -21 -12Z"/>
      <path d="M-19 6l-9 12m13 -6l-12 15m16 -10l-12 16m17 -11l-9 12m13 -5l-6 7" opacity=".58" stroke-width="1.5"/>
      <ellipse cx="22" cy="16" rx="13" ry="9" fill="#fb6433" stroke-width="1.5"/><path d="M15 16h14" stroke="#fff9dc"/>
    </g></g><g fill="#863517">
    <text x="137" y="49" font-size="12" font-family="monospace" letter-spacing="2">QUALITY CONTROL</text>
    <text x="134" y="95" font-family="Georgia,serif" font-size="45" font-weight="bold" letter-spacing="-2">Fruit Dept.</text>
    <text x="137" y="119" font-family="monospace" font-size="12" letter-spacing="2">INSPECTED BY PIP</text></g>`,
  dot: `<rect width="400" height="160" fill="#d2b2f3"/>
    <g fill="#47206c">${Array.from({length:20},(_,i)=>'<path d="M'+(i*20)+' '+(i%2*10)+'h20v10h-20zM'+(i*20)+' '+(140+i%2*10)+'h20v10h-20z"/>').join('')}
    <text x="22" y="79" font-weight="bold" font-family="monospace" font-size="34" letter-spacing="-2">Lost &amp; Found</text><text x="23" y="107" font-family="monospace" font-size="14">/misc/recovered/</text></g>
    <g transform="translate(312 81) rotate(10)" stroke="#341255" stroke-width="3">
    <path d="M-41 -42H31l12 12v73h-84z" fill="#8850b9"/>
    <path d="M-26 -42h49v31h-49z" fill="#fff"/><path d="M6 -35h10v20H6z" fill="#341255"/>
    <rect x="-32" y="-2" width="64" height="44" fill="#fff6c4"/><path d="M-24 10h46m-46 9h46m-46 9H1" stroke-width="2"/>
    </g>`
};
export const banner = id => `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="160" viewBox="0 0 400 160" aria-hidden="true">${art[id]}</svg>`;
