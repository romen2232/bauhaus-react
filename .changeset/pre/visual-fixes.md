---
"bauhaus-react": patch
"bauhaus-react-native": patch
---

Fixes:

- Web charts and sparklines no longer paint the hidden data table's caption over the chart in Firefox.
- `AudioPlayerPlayful` centres the playhead on the seek bar (web).
- `Ribbon` is at least 96px high, so it shows in a container without a height of its own. For a smaller one, add `min-h-0` (web) or `style={{ minHeight: 0 }}` (native).
