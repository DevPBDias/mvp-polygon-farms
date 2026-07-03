<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# WMS Layer Architecture Rules

1. **WMS Configurations**:
   * All WMS layers must be configured in [wmsLayersConfig.ts](file:///c:/Users/User/Projetos/mvp-polygon-farms/src/lib/map/wmsLayersConfig.ts).
   * Layers should use the `url` parameter pointing to their specific workspace-restricted Geoserver endpoint (e.g. `base_tematica_tocantins/wms` or `estatistica/wms`) when possible.
   * If a custom `url` is specified, the `layer` parameter should typically use the layer name (with or without prefix, matching the capabilities format for that workspace).

2. **Aesthetics & Opacity**:
   * Boundary or point layers (e.g., `sedes`, `rodovias`, `ferrovias`) should keep `opacity: 1` and higher `zIndex` (3 to 5).
   * Polygon-filled or thematic layers (e.g., `pedologia`, `geologia`, `bacias_hidrograficas`, `estatistica_*`) must be configured with `opacity: 0.7` (or similar transparency) to avoid blocking the base maps.

3. **Documentation**:
   * Keep [WMS_CATALOG.md](file:///c:/Users/User/Projetos/mvp-polygon-farms/WMS_CATALOG.md) updated with any newly identified or verified layer names.

