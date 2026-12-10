#!/usr/bin/env python3
"""After lock_trefningsbordet.py: turn the gate into the Ashborn Fight gate (English, rust, upper-case code).

Use:
  python3 tools/lock_trefningsbordet.py <combat-src.html> ashborn/fight.html WOLFMOUTH
  python3 tools/build_fight_gate.py ashborn/fight.html

The code is the same as the Ledger's (WOLFMOUTH), typed in any case. The source
(combat-src.html) is not kept in the repo, only in the KR1 project docs.
"""
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
rep = [
    ('<html lang="no">', '<html lang="en">'),
    ('<title>Trefningsbordet · De Dødes Bok</title>', '<title>The Fight · Ashborn</title>'),
    ('<link rel="preconnect" href="https://fonts.googleapis.com">\n', ''),
    ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=IM+Fell+English+SC&display=swap">\n<style>',
     "<style>\n  @font-face{font-family:'Cinzel';font-weight:700;font-display:swap;src:url(/img/ashborn/Cinzel-Bold.woff2) format('woff2')}\n  @font-face{font-family:'Gelasio';font-weight:400;font-display:swap;src:url(/img/ashborn/Gelasio-Regular.woff2) format('woff2')}"),
    ("--blood:#a8201a;--blood-soft:#d8453b", "--blood:#c2572b;--blood-soft:#e06a39"),
    ("radial-gradient(ellipse at 50% 0%,rgba(168,32,26,.28),transparent 55%),var(--night)", "radial-gradient(ellipse at 50% 0%,rgba(194,87,43,.22),transparent 55%),#1b130d"),
    ("font-family:'EB Garamond',Georgia,serif", "font-family:'Gelasio',Georgia,serif"),
    ("h1{font-family:'IM Fell English SC',Georgia,serif;font-weight:400", "h1{font-family:'Cinzel',Georgia,serif;font-weight:700"),
    ('<a class="back" href="/ddb">&larr; Tilbake til De Dødes Bok</a>', '<a class="back" href="/ashborn">&larr; Back to Ashborn</a>'),
    ('<div class="kicker">De Dødes Bok</div>', '<div class="kicker">Ashborn</div>'),
    ('<h1>Trefningsbordet</h1>', '<h1>The Fight</h1>'),
    ('<p>Bordet er låst. Koden får du når du følger De Dødes Bok på BackerKit.</p>',
     '<p>Test a combat encounter with the quickstart rules. The Fight uses the same code as the Ledger, and you get it when you reserve Ashborn on BackerKit.</p>'),
    ('placeholder="Kode fra BackerKit"', 'placeholder="Code from BackerKit"'),
    ('>Åpne bordet<', '>Enter the fight<'),
    ('<p class="small">Har du ikke koden? <a href="https://www.backerkit.com/c/projects/kr1-publishing/de-dodes-bok/pre-launch" target="_blank" rel="noopener">Følg De Dødes Bok på BackerKit</a>, så får du den.</p>',
     '<p class="small">No code yet? <a href="https://www.backerkit.com/c/projects/kr1-publishing/ashborn-the-long-road-home-a-hopeful-dark-fantasy-rpg/pre-launch" target="_blank" rel="noopener">Reserve Ashborn on BackerKit</a> for about $1 and the code is in the welcome message.</p>'),
    ("err.textContent='Låser opp ...';", "err.textContent='Opening ...';"),
    ("const pw=document.getElementById('pw').value.trim();", "const pw=document.getElementById('pw').value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');"),
    ("localStorage.setItem('ddb-bord-kode',pw)", "localStorage.setItem('ashborn-fight-code',pw)"),
    ("localStorage.getItem('ddb-bord-kode')", "localStorage.getItem('ashborn-fight-code')"),
    ("err.textContent='Feil kode. Prøv igjen.';", "err.textContent='Wrong code. Try again.';"),
]
rep.append(('for about $1', 'for about&nbsp;$1'))
rep.append(('</head>', '<style id="nowidow">p,li,dd,figcaption,blockquote,.note,.microtrust,.lead{text-wrap:pretty}h1,h2,h3{text-wrap:balance}</style>\n</head>'))
for a, b in rep:
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s)
print('ok', p)
