#!/usr/bin/env python3
"""Home-page 'Regions' figure: the z = 0 overdensity distributions of a sample of parents in spheres of
31 Mpc/h, coloured by Omega_m, each with its selected region marked at its target percentile.

Reads the parents' quantile tables (catalogue/percentiles/P#####_grid_percentiles.hdf5) and the run catalogue:

    python3 tools/region_figure.py --percentiles $META7/catalogue/percentiles --out public/assets/img/figures/region_pdfs.webp
"""
import argparse
import json
from pathlib import Path

import h5py
import matplotlib
import matplotlib.pyplot as plt
import numpy as np
from scipy.ndimage import gaussian_filter1d

matplotlib.use("Agg")


def pdf(path, R):
    """x grid and p(log10(1+delta)) at the radius nearest R, differentiated from the quantile table."""
    with h5py.File(path, "r") as f:
        fr = f.attrs["quantile_fractions"][:]
        g = f["snap_z0_selection"]
        k = int(np.argmin(np.abs(g["kernel_radii_mpch"][:] - R)))
        q = g["quantiles"][k]
    x = np.linspace(-0.5, 0.5, 201)
    cdf = np.interp(x, q, fr, left=0, right=1)
    return x, gaussian_filter1d(np.gradient(cdf, x), 2)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--percentiles", type=Path, required=True)
    ap.add_argument("--catalogue", type=Path, default=Path(__file__).resolve().parents[1] / "public/assets/data/catalogue.json")
    ap.add_argument("--n", type=int, default=24, help="parents drawn")
    ap.add_argument("--out", type=Path, required=True)
    a = ap.parse_args()

    cat = json.loads(a.catalogue.read_text())
    i = {c["name"]: k for k, c in enumerate(cat["columns"])}
    R = cat["meta"]["radius_mpch"]
    runs = [r for r in cat["rows"] if r[i["status"]] != "not selected" and r[i["log10_1p_delta"]] is not None]
    runs = sorted(runs, key=lambda r: r[i["target_percentile"]])
    runs = [runs[k] for k in np.linspace(0, len(runs) - 1, a.n).round().astype(int)]   # even in percentile

    om = np.array([r[i["Omega_m"]] for r in runs])
    norm = plt.Normalize(0.2, 0.4)
    cmap = plt.get_cmap("plasma")
    plt.rcParams.update({"font.size": 12, "axes.labelsize": 13})
    fig, ax = plt.subplots(figsize=(4, 4))
    for r, o in sorted(zip(runs, om), key=lambda t: -t[1]):
        x, p = pdf(a.percentiles / f"P{r[i['parent_idx']]:05d}_grid_percentiles.hdf5", R)
        c = cmap(norm(o))
        ax.plot(x, p, color=c, lw=1.3, alpha=0.8)
        d = r[i["log10_1p_delta"]]
        ax.plot(d, np.interp(d, x, p), "o", ms=7, mfc=c, mec="k", mew=0.7, zorder=5)
    ax.set_xlim(-0.42, 0.42)
    ax.set_ylim(0, None)
    ax.set_xlabel(r"$\log_{10}(1 + \delta)$, 31 $h^{-1}$Mpc spheres")
    ax.set_ylabel("probability density")
    ax.set_yticks([0, 1, 2, 3, 4])
    ax.tick_params(direction="in", top=True, right=True)
    sm = plt.cm.ScalarMappable(norm=norm, cmap=cmap)
    cax = ax.inset_axes([0.06, 0.55, 0.04, 0.32])
    cb = fig.colorbar(sm, cax=cax, ticks=[0.2, 0.3, 0.4])
    cb.ax.set_title(r"$\Omega_\mathrm{m}$", fontsize=12, pad=6)
    cb.ax.tick_params(labelsize=10)
    ax.text(0.97, 0.95, f"{a.n} parents,\none region each", transform=ax.transAxes, ha="right", va="top", fontsize=11)
    fig.tight_layout(pad=0.4)
    fig.savefig(a.out, dpi=400)
    print("wrote", a.out)


if __name__ == "__main__":
    main()
