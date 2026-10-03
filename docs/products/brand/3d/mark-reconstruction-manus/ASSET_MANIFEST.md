# indelible.Imagery core mark asset manifest

## Deliverables

- `indelible_mark_dark.glb`: dark smoked-glass reconstruction
- `indelible_mark_opaline.glb`: opaline/frosted reconstruction
- `indelible_symbol_dark_2048.png`: transparent raster fallback derived from supplied dark reference
- `indelible_symbol_opaline_2048.png`: transparent raster fallback derived from supplied opaline reference

## GLB structure

Both GLBs are centered at the origin, Y-up, and use 2 x 2 x 2 model units for the cube.

Named geometry includes:

- `Blob`
- `Blob_breath_in`
- `Blob_breath_out`
- `Blob_retold_a`
- `Blob_retold_b`
- `Blob_retold_c`
- `Frame_*` for the 12 frame segments
- `Glass_*` for the six glass faces

The blob alternatives are included as named geometry for animation/runtime selection. They are deliberately separate alternatives rather than being represented as native morph-target arrays in this first deterministic build.

## Fidelity note

These are designed 3D reconstructions aligned to the supplied 363 px dark and 386 px opaline raster references. They are not presented as exact recovery of an original source mesh. The raster references do not contain enough information to recover authoritative topology, bevel radii, real-world dimensions, or physically correct reflection probes.

## Format recommendation

GLB is the primary deliverable because it is a single self-contained binary, widely supported by web viewers and Three.js, and preserves named nodes and PBR materials. FBX can be generated later for DCC-specific workflows if a downstream tool explicitly requires it.
