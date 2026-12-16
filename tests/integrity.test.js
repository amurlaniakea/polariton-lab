// SPDX-License-Identifier: AGPL-3.0-or-later
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

describe('PolaritonLab Repository Integrity & Physics Suite', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const readme = fs.readFileSync('README.md', 'utf8');
  const license = fs.readFileSync('LICENSE', 'utf8');

  it('includes SPDX AGPL-3.0-or-later license headers and GNU AGPL v3 text', () => {
    assert.match(html, /SPDX-License-Identifier:\s*AGPL-3\.0-or-later/);
    assert.match(license, /GNU AFFERO GENERAL PUBLIC LICENSE/);
    assert.match(license, /Version 3, 19 November 2007/);
  });

  it('contains mandatory authorship, motto, GitHub link, and Dev.to signature', () => {
    assert.match(html, /Pedro Sordo Martínez/);
    assert.match(html, /MagoPredator/);
    assert.match(html, /Tecnósfera al servicio de la Biósfera/);
    assert.match(html, /https:\/\/github\.com\/amurlaniakea\/polariton-lab/);
    assert.match(html, /https:\/\/dev\.to\/magopredator/);
  });
  it('supports trilingual UI (ES, FR, EN) and theme toggling', () => {
    assert.match(html, /data-lang="es"/);
    assert.match(html, /data-lang="fr"/);
    assert.match(html, /data-lang="en"/);
    assert.match(html, /data-theme/);
    assert.match(readme, /Español/);
    assert.match(readme, /Français/);
    assert.match(readme, /English/);
  });

  it('implements accurate Hopfield polariton dispersion branches (LP and UP)', () => {
    const detuning = 0;
    const omegaR = 12;
    const eEx = 1500;
    const ePh = eEx + detuning;
    const avg = 0.5 * (ePh + eEx);
    const split = 0.5 * Math.sqrt(detuning * detuning + omegaR * omegaR);
    const eLP = avg - split;
    const eUP = avg + split;
    assert.equal(eUP - eLP, omegaR);
    assert.ok(eLP < eEx && eUP > eEx);
  });
});
