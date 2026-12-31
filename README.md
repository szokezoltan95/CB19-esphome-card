# CB19 ESPHome Card 🚀

[![HACS](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://hacs.xyz)
[![Version](https://img.shields.io/github/v/release/szokezoltan95/CB19-esphome-card)](https://github.com/szokezoltan95/CB19-esphome-card/releases)
![License](https://img.shields.io/badge/license-MIT-green)

A clean, compact and highly configurable Home Assistant Lovelace card for visualizing and controlling a dual-wing gate driven by a custom CB19 ESPHome firmware.

---

## ⚠️ Compatibility

This card works **ONLY** with:

👉 https://github.com/szokezoltan95/CB19-esphome  

It depends on custom entities (motor positions, states, etc.).

❌ Not compatible with:
- stock CB19 controllers  
- generic ESPHome configs  

---

## ✨ Key Features

- Smooth dual-wing animation (Motor1 + Motor2)
- Native Home Assistant visual card editor, with YAML still supported
- ESPHome device discovery and individual entity mapping
- Independently selectable post and wing designs, with configurable colors
- Active action highlighting (with animation)
- Available action indication
- Pedestrian mode support
- Warning overlays (photocell / obstruction)
- Minimal height, tablet-friendly design
- Graphic / text / hybrid display modes

---

## 📸 Screenshots

| Closed | Opening | PedOpening |
|--------|--------|------------|
| ![Closed](images/closed.png) | ![Opening](images/opening.png) | ![PedOpening](images/pedopening.png) |

| Closing | PedOpened | PedClosing |
|--------|-----------|------------|
| ![Closing](images/closing.png) | ![PedOpened](images/pedopened.png) | ![PedClosing](images/pedclosing.png) |

| Stopped | Obstruction | Minimal layout |
|--------|-------------|---------|
| ![Stopped](images/stopped.png) | ![Obstruction](images/obstructed.png) | ![Minimal](images/text.png) |



---

## 📦 Installation

### HACS

1. HACS → Frontend  
2. Add custom repo:  
   https://github.com/szokezoltan95/CB19-esphome-card  
3. Category: Dashboard  
4. Install  
5. Reload Home Assistant  

---

### Manual

Copy:

```
dist/cb19-esphome-card.js
```

to:

```
/config/www/
```

Add resource:

```yaml
lovelace:
  resources:
    - url: /local/cb19-esphome-card.js
      type: module
```

---

## 🧩 Add from the dashboard

1. Edit your dashboard and choose **Add card**.
2. Select **CB19 ESPHome Card**.
3. Choose a compatible ESPHome device and set the side of Motor 1.
4. Review the entity mapping, then customize appearance, gate graphics, controls, icons, colors, spacing and alignment as needed.
5. Save using Home Assistant's card editor.

The editor recognises the distinctive CB19 entity set on an ESPHome device. It uses registry metadata and entity names, not just the device name. If the device is not recognised or some entities are missing/renamed, choose manual mode and map the roles individually. The **Detect missing entities** button only fills empty roles; it does not overwrite your manually mapped entities.

If multiple gates are discovered, select the intended device. Device-mode mappings are constrained to that device. Missing or unavailable buttons are disabled, and the card preview cannot send commands. Automatic recognition is best effort because the ESPHome component does not publish a dedicated CB19 model identifier. No firmware update is required.

The settings gear can automatically open the selected HA device page. An explicit `settings_path` remains supported.

## 🧩 Basic Usage (YAML)

```yaml
type: custom:cb19-esphome-card
controller: cb19_gate
```

---

## ⚙️ Configuration Overview

### 🔧 Core

| Option | Description |
|-------|------------|
| controller | ESPHome entity prefix |
| motor1_side | Which side is Motor1 (`left` / `right`) |
| device_id | Optional HA device registry ID; device mode uses explicit entity mappings |
| entities | Optional overrides for the 17 entity roles |
| show_debug | Show entity and state diagnostics |

---

### 🖼️ Layout

| Option | Values | Description |
|-------|--------|------------|
| ui.view_mode | graphic / text / hybrid | Display style |
| ui.header.enabled | true/false | Show header |
| ui.header.title | string | Title text |
| ui.header.show_state | true/false | Show state |
| ui.header.show_position | true/false | Show % |
| ui.header.settings_button_position | header / graphic / none | Button position |

---

### 🏗️ Gate graphics

Posts and wings can be mixed independently (20 combinations). The original design and colors remain the defaults.

![All 20 gate design combinations](images/gate-designs.png)

| Option | Values / default |
|-------|--------|
| `ui.graphic.post_style` | `classic` (default), `square`, `slim`, `masonry` |
| `ui.graphic.wing_style` | `classic` (default), `horizontal`, `vertical`, `solid`, `mesh` |
| `ui.graphic.post_color` | `#C5C6C6` |
| `ui.graphic.cap_color` | `#B2B3B3` |
| `ui.graphic.wing_color` | `#9D9E9E` |
| `ui.graphic.frame_color` | `#2B2A29` |
| `ui.graphic.hinge_color` | `#2B2A29` |

Colors support CSS values, including theme variables. A simulated closed/open/pedestrian graphic preview in the editor makes the designs easy to compare without moving the real gate.

```yaml
type: custom:cb19-esphome-card
controller: cb19_gate
ui:
  graphic:
    post_style: masonry
    wing_style: horizontal
    post_color: "#b9a58f"
    cap_color: "#76716b"
    wing_color: "#50585e"
    frame_color: "#252a2d"
    hinge_color: "#252a2d"
```

### 🎮 Controls

| Option | Description |
|-------|------------|
| ui.controls.enabled | Show buttons |
| show_open | Show open button |
| show_stop | Show stop button |
| show_close | Show close button |
| show_pedestrian | `auto / true / false` |
| available_action_tint | Highlight allowed actions |

---

### 🎨 Icons

| Option | Description |
|-------|------------|
| ui.icons.open | Open icon |
| ui.icons.stop | Stop icon |
| ui.icons.close | Close icon |
| ui.icons.pedestrian | Pedestrian icon |

---

### 🎨 Colors

| Option | Description |
|-------|------------|
| ui.colors.button_default.open | Button background (idle) |
| ui.colors.button_default.stop | Button background (idle) |
| ui.colors.button_default.close | Button background (idle) |
| ui.colors.button_default.pedestrian | Button background (idle) |
| ui.colors.button_active.open | Button background (active action) |
| ui.colors.button_active.stop | Button background (active action) |
| ui.colors.button_active.close | Button background (active action) |
| ui.colors.button_active.pedestrian | Button background (active action) |
| ui.colors.button_available.open | Button background (available action) |
| ui.colors.button_available.stop | Button background (available action) |
| ui.colors.button_available.close | Button background (available action) |
| ui.colors.button_available.pedestrian | Button background (available action) |
| ui.colors.icon_default.open | Icon color (idle) |
| ui.colors.icon_default.stop | Icon color (idle) |
| ui.colors.icon_default.close | Icon color (idle) |
| ui.colors.icon_default.pedestrian | Icon color (idle) |
| ui.colors.icon_active.open | Icon color (active action) |
| ui.colors.icon_active.stop | Icon color (active action) |
| ui.colors.icon_active.close | Icon color (active action) |
| ui.colors.icon_active.pedestrian | Icon color (active action) |
| ui.colors.icon_available.open | Icon color (available action) |
| ui.colors.icon_available.stop | Icon color (available action) |
| ui.colors.icon_available.close | Icon color (available action) |
| ui.colors.icon_available.pedestrian | Icon color (available action) |

### ✨ Effects

Set with `ui.effects.active_action`:

| Value | Description |
|------|------------|
| none | No animation |
| pulse | Smooth pulsing |
| blink | Blinking |
| glow | Glow effect |

---

### 📏 Spacing

All fields below are nested under `ui`. The editor also exposes the ten `ui.icon_tune` pixel offsets: `x`, `y`, and `open_x`, `open_y`, `stop_x`, `stop_y`, `close_x`, `close_y`, `pedestrian_x`, `pedestrian_y`.

| Option | Description |
|-------|------------|
| padding.card | Outer padding |
| padding.visual | Gate graphic padding |
| padding.controls_top | Gap above buttons |
| padding.header_bottom | Gap under header |
| padding.content_gap | Internal spacing |

---

## ⚙️ Full Example

```yaml
type: custom:cb19-esphome-card
controller: cb19_gate
motor1_side: right
settings_action: device_page
settings_path: /config/devices/device/xxxxx
ui:
  view_mode: hybrid
  header:
    enabled: true
    title: Kapu
    show_state: false
    show_position: false
    settings_button_position: header
  controls:
    enabled: true
    show_open: true
    show_stop: true
    show_close: true
    show_pedestrian: auto
    available_action_tint: true
  icons:
    open: mdi:arrow-expand-horizontal
    stop: mdi:stop
    close: mdi:arrow-collapse-horizontal
    pedestrian: mdi:walk
  colors:
    button_default:
      open: rgba(255,255,255,0.1)
      stop: rgba(255,255,255,0.1)
      close: rgba(255,255,255,0.1)
      pedestrian: rgba(255,255,255,0.1)
    button_active:
      open: rgba(34,197,94,0.7)
      stop: rgba(239,68,68,0.7)
      close: rgba(245,158,11,0.7)
      pedestrian: rgba(59,130,246,0.7)
    button_available:
      open: rgba(34,197,94,0.7)
      stop: rgba(239,68,68,0.7)
      close: rgba(245,158,11,0.7)
      pedestrian: rgba(59,130,246,0.7)
    icon_default:
      open: "#ffffff"
      stop: "#aa3333"
      close: "#ffffff"
      pedestrian: "#ffffff"
    icon_active:
      open: "#ffffff"
      stop: "#ffffff"
      close: "#ffffff"
      pedestrian: "#ffffff"
    icon_available:
      open: "#ffffff"
      stop: "#ffffff"
      close: "#ffffff"
      pedestrian: "#ffffff"
  effects:
    active_action: pulse
  padding:
    card: 15px 15px 15px
    visual: 5px 5px 5px
    controls_top: 10px
    header_bottom: "-3px"
    content_gap: 3px

```

---

## ⚙️ Settings Button

The settings gear defaults to the discovered device page. Specify `settings_path` to navigate to a custom internal path, or use `settings_action: more_info` with `settings_entity`. Set `settings_action: false`, `ui.settings_button.enabled: false`, or `ui.header.settings_button_position: none` to hide it. `settings_device_entity` can optionally identify the device for a legacy prefix configuration.

### Manual entity mapping

Legacy prefix-based configurations still work. In device mode only explicitly resolved entity IDs are used. You may set individual overrides using the `entities` mapping. Supported keys: `gate_position`, `motor1_position`, `motor2_position`, `gate_state`, `last_ack`, `moving`, `fully_opened`, `fully_closed`, `ped_opened`, `manual_stop`, `photocell`, `obstruction`, `pedestrian_mode`, `open_button`, `close_button`, `stop_button`, `pedestrian_button`.

### Development

Run `npm ci`, `npm run typecheck`, `npm test` and `npm run build`. Vite produces the single HACS-compatible module in `dist/`. The editor uses Home Assistant selectors when available, with standard form controls as fallback.

### Automated releases

To publish a new stable version, update `package.json` and `package-lock.json` together (for example `npm version minor --no-git-tag-version`), add a matching `## X.Y.Z` section to `CHANGELOG.md`, and merge the changes into `main`. The **Publish release** GitHub Actions workflow validates the version, runs the TypeScript checks and unit tests, builds the JS bundle, and publishes `vX.Y.Z` with `cb19-esphome-card.js` attached for HACS. Existing releases are never replaced. The workflow can also be started manually from the Actions tab on `main` for recovery. No personal access token is required.

---

## 🎯 Design Goals

- Minimal vertical space  
- Clean, readable UI  
- State-driven behavior  
- High configurability without clutter  

---

## 📄 License

MIT
