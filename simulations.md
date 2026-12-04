---
title: Simulations
permalink: /simulations/
lede: The numerical specification of the Tessera suite. All zooms share these settings; only the cosmology, the high-resolution region and the random seeds differ between them.
---

## Status

| Quantity | Value |
|---|---|
| Sequence | 8,192 points, scrambled Sobol' sequence in 38 dimensions |
| Zooms completed | 2,048 (the first two 1,024-point blocks) |
| Galaxy models | 16,384 (eight SHARK layers per zoom) |
| Redshift coverage | 140 outputs from z = 23.4 to z = 0; 14 retained |
| Post-processing | FoF, HBT-HERONS, DHalo trees, SOAP, clean-sphere masks, SHARK, Synthesizer |

Any leading block of a Sobol' sequence is itself evenly spread over the parameter space, so the suite can grow in powers of two without re-weighting what has already been run.

## Parameters

Each point of the sequence sets seven cosmological parameters and the overdensity percentile at which the region is selected. The remaining columns set the galaxy-formation parameters. Every parameter has a uniform core with half-normal tails of width 4 per cent of the range beyond each edge, so the training set has no hard boundary. Analyses should use priors no wider than the cores.

| Cosmology | Uniform core |
|---|---|
| Ω<sub>m</sub> | 0.20 – 0.40 |
| Ω<sub>b</sub> | 0.03 – 0.07 |
| h | 0.60 – 0.80 |
| n<sub>s</sub> | 0.92 – 1.00 |
| σ<sub>8</sub> | 0.70 – 0.90 |
| w<sub>0</sub> | −1.5 – 0.3 |
| w<sub>0</sub> + w<sub>a</sub> | −4.0 – −0.9 |

Dark energy follows the CPL equation of state, w(a) = w<sub>0</sub> + w<sub>a</sub>(1 − a). Since late-time data constrain w<sub>0</sub> and w<sub>a</sub> along a narrow, tilted band, we sample w<sub>0</sub> and w<sub>0</sub> + w<sub>a</sub> and derive w<sub>a</sub>, which spans −4.7 to 0.9. A hard limit of w<sub>0</sub> + w<sub>a</sub> ≤ −0.5 keeps dark energy below 1 per cent of the density at the starting redshift. We assume a flat universe with massless neutrinos, and σ<sub>8</sub> is the linear z = 0 amplitude of the CDM-plus-baryon field.

Each zoom carries eight galaxy layers: SHARK runs on the same merger trees, each with its own galaxy-formation parameters, followed by Synthesizer photometry with its own dust model. That gives 16,384 galaxy models across the suite.

| SHARK | Uniform core |
|---|---|
| Starburst boost, η<sub>burst</sub> | 1 – 40 (log) |
| Supernova feedback velocity, v<sub>hot</sub> | 80 – 240 km/s |
| Mass-loading slope, β<sub>disk</sub> | 1.5 – 5 |
| Redshift scaling of feedback, z<sub>P</sub> | −0.6 – 0 |
| AGN feedback, κ<sub>agn</sub> | 1 – 100 (log) |
| Jet feedback, κ<sub>jet</sub> | 0.001 – 3 (log) |
| Hot-halo threshold, Γ<sub>thresh</sub> | 0.01 – 100 (log) |

The eight dust parameters follow the Lagos et al. (2019) attenuation model: the metallicity below which the dust-to-metal ratio falls, the strength and metallicity scaling of diffuse ISM attenuation, the lifetime, optical depth and metallicity scaling of birth clouds, the low-metallicity slope, and the galaxy-to-galaxy scatter.

<figure class="fig fig-tabs">
  <div class="fig-tab-bar" role="tablist" aria-label="Parameter set">
    <button type="button" role="tab" aria-selected="true">Cosmology</button>
    <button type="button" role="tab" aria-selected="false">SHARK</button>
    <button type="button" role="tab" aria-selected="false">Dust</button>
  </div>
  <div class="fig-tab-panel">
    <img src="{{ '/assets/img/figures/corner_cosmo.webp' | relative_url }}" alt="Corner plot of the seven cosmological parameters of the 2,048 parents over all 8,192 points of the sequence" loading="lazy">
    <figcaption>The 2,048 parents (blue) over all 8,192 points of the sequence (grey), with Planck 2018 ΛCDM as black stars. Dotted lines mark the uniform cores; sampling in w<sub>0</sub> + w<sub>a</sub> shears the w<sub>0</sub>–w<sub>a</sub> plane.</figcaption>
  </div>
  <div class="fig-tab-panel" hidden>
    <img src="{{ '/assets/img/figures/corner_shark.webp' | relative_url }}" alt="Corner plot of the seven SHARK parameters over all 16,384 galaxy models" loading="lazy">
    <figcaption>The seven SHARK parameters over all 16,384 models (2,048 zooms × 8 layers), with the Lagos et al. (2023) values as black stars.</figcaption>
  </div>
  <div class="fig-tab-panel" hidden>
    <img src="{{ '/assets/img/figures/corner_dust.webp' | relative_url }}" alt="Corner plot of the eight dust parameters over all 16,384 galaxy models" loading="lazy">
    <figcaption>The eight dust parameters of the photometry over all 16,384 models, with the Lagos et al. (2019) values as black stars.</figcaption>
  </div>
</figure>

## Parent simulations

| Property | Value |
|---|---|
| Code | pmwd (differentiable particle-mesh, JAX) |
| Box side | 1600 Mpc/h |
| Particle number | 1024³ |
| Particle mass | 3.3 × 10¹¹ (Ω<sub>m</sub>/0.3158) M<sub>☉</sub>/h |
| Initial conditions | MUSIC2, 2LPT, z = 63, CAMB transfer function with PPF dark energy |
| Force mesh | 1024³, 96 time steps, single precision |
| Overdensity tables | 8 radii (10–57 Mpc/h), 14 epochs |
| Cost | ~10 minutes on one H100, then 20–35 minutes on 28 cores to select the region |

Each parent has its own white-noise realisation, so cosmic variance is sampled along with cosmology. No snapshots are kept. During the run the overdensity is measured in spheres on a 128³ grid at 14 epochs, and only its quantiles are stored. The z = 0 particles are used to select the region and then deleted, leaving a few megabytes per parent.

{% include figure.html src="/assets/img/figures/pm_vs_swift_hmf.webp" alt="Friends-of-friends halo mass function of the fiducial parent run with pmwd and with SWIFT from identical initial conditions" caption="The z = 0 FoF mass function of the fiducial parent run with pmwd and with SWIFT from the same initial conditions. The particle-mesh parent only gets cluster abundances right, so it is used for nothing but the large-scale density field." %}

## Regions

| Property | Value |
|---|---|
| Selection radius | 31 Mpc/h, the volume of a (50 Mpc/h)³ cube |
| Candidate centres | 128³ grid, 2.1 × 10⁶ per parent |
| Selection variable | percentile of log₁₀(1 + δ) within the parent |
| Regions per parent | 1 |
| Lagrangian padding | 2 Mpc |
| Boundary haloes | absorbed in full (75 per cent of regions absorb at least one) |
| Realised overdensities | −0.45 < log₁₀(1 + δ) < 0.54 |

Selecting on the percentile rather than on δ itself keeps the target in [0, 100] whatever the cosmology, so every parent's range of environments is sampled evenly. The sphere is padded and its particles traced back to the initial conditions; the bounding ellipsoid of that point cloud becomes the high-resolution region of the zoom. A massive halo straddling the edge is taken in whole rather than cut, since rejecting such regions would bias the selection.

{% include figure.html src="/assets/img/figures/parent_delta_pdf.webp" alt="Overdensity distributions of all 2,048 parents in 31 Mpc/h spheres at z = 0, coloured by Omega_m" caption="Top: the z = 0 overdensity distribution of every parent in 31 Mpc/h spheres, coloured by Ω<sub>m</sub>, with Planck 2018 at three radii. Bottom: the error of the Edgeworth model of these distributions for 408 held-out parents." %}

## Zoom resimulations

| Property | Value |
|---|---|
| Code | SWIFT, dark-matter-only, zoom-region gravity solver |
| Initial conditions | MUSIC2, 2LPT, z = 63, parent white noise on levels ≤ 10 |
| Refinement levels | 64³ (level 6) to effective 8192³ (level 13), 10-cell padding |
| Particle mass | 6.5 × 10⁸ (Ω<sub>m</sub>/0.3158) M<sub>☉</sub>/h, 512 times below the parent |
| Mean spacing | 0.195 Mpc/h |
| Softening | 7.8 kpc/h comoving (spacing / 25) |
| High-resolution particles | median 3.4 × 10⁷, up to 1.3 × 10⁸ |
| Gravity | FMM, adaptive opening (ε = 10⁻³) with θ<sub>cr</sub> = 0.7, 1024³ long-range mesh |
| Time-step parameter | η = 0.025 |
| Walltime | 10–106 hours on one 28-core node, median 39 |
| Memory | 27–53 GB peak |

### Outputs

| Property | Value |
|---|---|
| Snapshots written | 140, Δlog₁₀ a = 0.01, z = 23.4 → 0, lossy compression |
| Snapshots retained | 14, every tenth output, at the parents' overdensity epochs |
| On-the-fly FoF | b = 0.2, at least 20 particles |
| Subhaloes | HBT-HERONS, tracked across all 140 outputs |
| Merger trees | DHalo |
| Halo properties | SOAP |
| Clean-sphere masks | the largest sphere at least 2 Mpc/h from any background particle, per retained snapshot |
| Galaxies | SHARK, eight layers, with Synthesizer SEDs and photometry |
| Archive | about 20 GB of simulation data and 20 GB of galaxies per zoom |

### Masks

Low-resolution particles drift into the edge of every zoom. At each retained snapshot we find the largest sphere in each zoom whose surface is at least 2 Mpc/h from any of them. The mask radius R<sub>*</sub>(z) is the smallest of these over all zooms, rounded down to a whole Mpc/h: 22 Mpc/h at z = 18.9, rising to 27 Mpc/h at 0.25 ≤ z ≤ 1 and 26 Mpc/h at z = 0. Haloes are counted within a sphere of this radius about each zoom's clean centre.

A single radius is needed because the emulators integrate over the parents' overdensity distribution at one scale. The full clean region is not used: the parts that stay clean outside the selection sphere are preferentially underdense, and counting there would lower the mass function by up to a third at cluster masses.

{% include figure.html src="/assets/img/figures/clean_radius.webp" alt="Largest clean sphere radius in each zoom against redshift, with the minimum over zooms" caption="The largest clean sphere in each zoom against redshift: median and 16–84 per cent range over the 2,048 zooms (grey) and the minimum, rounded down, which sets the mask radius (red)." %}

## Data and code

Every zoom, with its record and files, is in the [Tessera data archive](https://virgo.dur.ac.uk/tessera/). Downloading needs a collaboration login, available on request from [{{ site.contact_email }}](mailto:{{ site.contact_email }}). The trained emulators and pipeline code will be released with the suite paper.

- Snapshots are SWIFT HDF5 files in h-free comoving units; the catalogues record the h of each run.
- Two halo masses are provided: the friends-of-friends mass, and the bound M<sub>200c</sub> of HBT-HERONS centrals.
- Count haloes within radius R<sub>*</sub>(z) of the clean centre given in each run's clean-sphere table (see [Masks](#masks)).

The pipeline is a Python package with per-machine profiles. From the sequence file it can regenerate any subset of the suite exactly, and it will be public on [GitHub]({{ site.github_org }}).
