# NightPath Barcelona database

This folder contains the exact ten non-experimental Barcelona map/database files bundled in local iOS candidate `9dcb96d8793b3f4a8585ebbb3a9097352d412d448c8df4649f5f04f8e6017fdf`, plus the corrected attribution notice that the next app build ships. It contains no app source, private crime history, local park-access experiment, personal journeys or user GPS readings.

The data-only site was published on **14 December 2026** in `MartiGuillot/nightpath-site`, hosted with GitHub Pages at **https://martiguillot.github.io/nightpath-site/** from `main` / root. HTTPS verification confirmed all 22 checksummed files byte-identical, all 48 internal links resolving, the Spanish/Catalan pages loading, HTTP redirecting to HTTPS and a valid TLS certificate. It is not the app repository or an app release. The ten data files retain their original bytes.

## Publication folder

This folder is the complete repository root; do not add the app checkout or a native build. It includes EN/ES/CA privacy/support pages and download index, their shared language script and favicon, and the complete data/licence package. `.nojekyll` selects plain static serving. Links are relative so they work under the repository path. No app code or account credentials are included.

The live data landing page is `https://martiguillot.github.io/nightpath-site/`, with original stable file paths under `data/barcelona/` and `maps/`. Legal pages are `privacy.html` and `support.html`, each accepting `?lang=en`, `?lang=es` or `?lang=ca`. Following HTTPS verification, the local app configuration uses that base for `VITE_PUBLIC_SITE_URL` and `derivedDatabaseUrl`; this does not update an already installed app.

The privacy pages were published and remain dated **14 December 2026** in all three languages. Original source dates are unchanged.

## Files and verification

`inventory.json` records the source candidate, original input digest, paths, sizes, SHA-256 values, data formats, source metadata and verified publication location. `published` is true and `publicationUrl` identifies the live site. `SHA256SUMS` covers every publication file except itself, including the legal pages and script; it excludes repository metadata. The ten data files are copied byte-for-byte from the candidate; they have not been recompressed or regenerated. `data/NOTICE.txt` is the updated app notice; `inventory.json` records the candidate notice checksum it supersedes.

On macOS, from this folder:

```sh
shasum -a 256 -c SHA256SUMS
```

Files ending in `.json.gzip` are ordinary gzip-compressed UTF-8 JSON. For example, `gzip -dc data/barcelona/graph.json.gzip` writes decoded JSON to standard output. The `.gzip` suffix is retained from the Android-compatible native packaging; it is not a new data format. The PMTiles file is a version 3 archive readable with PMTiles-compatible tools. JSON manifests retain the native app's root-relative paths.

The complete dataset is the set of ten files below, not just the upstream extract:

- `maps/barcelona.pmtiles`: local basemap archive.
- `data/barcelona/graph.json.gzip`: pedestrian routing graph.
- `data/barcelona/search.json.gzip`: local search catalogue.
- `data/barcelona/lighting.json.gzip`: mapped lighting geometry.
- `data/barcelona/cameras.json.gzip`: camera locations and original source references.
- `data/barcelona/places24h-20261209.json.gzip`: source-reported 24-hour-place candidates.
- `data/barcelona/transit.json`: informational station groups and line labels.
- `data/barcelona/summary.json`: snapshot statistics, source identity and original date.
- `data/barcelona/manifest.json`: exact referenced asset paths and snapshot version.
- `data/barcelona/place-import-report.json`: imported/omitted place reconciliation.

`index.html` provides relative links to the files and legal pages on the live HTTPS site. GitHub Pages may add HTTP transfer gzip to `.gzip` and `.pmtiles` responses; after decoding the HTTP content encoding, the downloaded file bytes match their recorded checksums.

## Rights and attribution

See `NOTICE.txt` and the complete licence texts in `licenses/`. OSM-derived databases are offered under Open Database License 1.0, copyright OpenStreetMap contributors. Municipal records are CC BY 4.0. Source of the data: Barcelona City Council (Font de les dades: Ajuntament de Barcelona; Fuente de los datos: Ayuntamiento de Barcelona), [Open Data BCN](https://opendata-ajuntament.barcelona.cat/).

Modified by NightPath: the municipal camera inventory was clipped to the Barcelona coverage area (165 records used) and records within 5 m of each other or of a mapped OpenStreetMap camera were grouped as one map location (142 locations); 140 of the 2024 commercial census's 68,024 premises were selected as 24-hour places. The data files keep their original attribution field ("Ajuntament de Barcelona - Open Data BCN"); the citation above is the form the Open Data BCN terms require. The mixed 24-hour-place file preserves the licence and source identity of each input/record; it must not be relabelled as exclusively OSM or exclusively municipal data.

The local redistribution package does not impose a tester count, non-commercial-only condition, no-redistribution term or other restriction on licence rights. A TestFlight public-link tester limit does not restrict the data recipient's rights.

`data/NOTICE.txt` is byte-identical to the notice prepared for the refreshed iOS app and names the verified download address. `NOTICE.txt` is the package-level notice explaining how to obtain the complete files here. Original source dates are unchanged; publication and licence retrieval dates are not map/field-observation dates.

## Limits

Dates, licence identifiers and transformations are taken from the held files, the release notice and the Open Data BCN catalogue. The Open Data BCN terms of use (https://opendata-ajuntament.barcelona.cat/en/condicions-us) were checked on 13 December 2026 in English, Spanish and Catalan: both municipal datasets used are CC BY 4.0, and the terms ask for the citation above and for modifications to be identified. Catalogue dates: camera inventory dataset last updated 2024-02-13 (CSV published 2023-04-19, no later modification date); 2024 commercial census CSV modified 2025-02-14 (the dataset record was updated 2025-12-02). The camera CSV checksum was not recorded at import.

No data here establishes current lighting, camera operation, opening hours, exact public entrances or safety. No endorsement by OpenStreetMap contributors, Barcelona City Council, TMB or any other source is claimed. The generic map symbol is not the TMB mark.
