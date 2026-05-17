(function () {
  "use strict";

  function mapKeyFromPathId(id) {
    return String(id || "").replace(/[^A-Za-z0-9]/g, "");
  }

  function getStateName(path, stateSpecific) {
    var id = mapKeyFromPathId(path.getAttribute("id"));
    if (stateSpecific && stateSpecific[id] && stateSpecific[id].name) {
      return stateSpecific[id].name;
    }
    return path.getAttribute("title") || id || "محافظة";
  }

  function createTooltip(settings) {
    var tooltip = document.createElement("div");
    tooltip.style.position = "absolute";
    tooltip.style.pointerEvents = "none";
    tooltip.style.zIndex = "20";
    tooltip.style.padding = "7px 10px";
    tooltip.style.borderRadius = (settings.popup_corners || 8) + "px";
    tooltip.style.background = settings.popup_color || "#111318";
    tooltip.style.color = settings.popup_text_color || "#FFFFFF";
    tooltip.style.opacity = String(settings.popup_opacity || 0.95);
    tooltip.style.font = settings.popup_font || "600 14px Cairo, Arial, sans-serif";
    tooltip.style.border = "1px solid rgba(255,255,255,0.18)";
    tooltip.style.whiteSpace = "nowrap";
    tooltip.style.display = "none";
    return tooltip;
  }

  function initMap() {
    var data = window.simplemaps_countrymap_mapdata || {};
    var settings = data.main_settings || {};
    var stateSpecific = data.state_specific || {};
    var mountId = settings.div || "map";
    var svgSource = settings.svg_source || "/images/yemen-map.svg";
    var mount = document.getElementById(mountId);

    if (!mount) return;

    mount.innerHTML = "";
    mount.style.position = "relative";
    mount.style.width = "100%";
    mount.style.height = "100%";

    var tooltip = createTooltip(settings);
    mount.appendChild(tooltip);

    fetch(svgSource)
      .then(function (res) { return res.text(); })
      .then(function (svgText) {
        var normalized = svgText
          .replace(/<\?xml[\s\S]*?\?>/g, "")
          .replace(/<!--[\s\S]*?-->/g, "");

        mount.insertAdjacentHTML("afterbegin", normalized);
        var svg = mount.querySelector("svg");
        if (!svg) return;

        // ensure viewBox is set so the SVG scales properly (some source SVGs
        // only declare width/height attributes, which prevents responsive scaling).
        if (!svg.getAttribute("viewBox")) {
          var w = parseFloat(svg.getAttribute("width")) || 1000;
          var h = parseFloat(svg.getAttribute("height")) || 1000;
          svg.setAttribute("viewBox", "0 0 " + w + " " + h);
        }
        svg.removeAttribute("width");
        svg.removeAttribute("height");
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", "100%");
        svg.setAttribute("preserveAspectRatio", "xMidYMin meet");
        svg.style.display = "block";
        svg.style.width = "100%";
        svg.style.height = "100%";

        // Tighten viewBox to the actual map content so it fills the container
        // (the source SVG has a lot of empty padding around the country shapes).
        try {
          var bbox = svg.getBBox();
          if (bbox && bbox.width > 0 && bbox.height > 0) {
            var pad = Math.max(bbox.width, bbox.height) * 0.04;
            svg.setAttribute(
              "viewBox",
              (bbox.x - pad) + " " + (bbox.y - pad) + " " +
              (bbox.width + pad * 2) + " " + (bbox.height + pad * 2)
            );
          }
        } catch (e) { /* ignore: getBBox may fail before render */ }

        var stateColor = settings.state_color || "#B88D3B";
        var hoverColor = settings.state_hover_color || "#D6A74B";
        var borderColor = settings.border_color || "#F7EED0";
        var borderSize = settings.border_size || 1.2;
        var paths = svg.querySelectorAll("path");

        paths.forEach(function (path) {
          path.style.fill = stateColor;
          path.style.stroke = borderColor;
          path.style.strokeWidth = String(borderSize);
          path.style.transition = "fill 150ms ease, stroke 150ms ease, filter 150ms ease";
          path.style.cursor = "pointer";

          path.addEventListener("mouseenter", function () {
            path.style.fill = hoverColor;
            path.style.filter = "drop-shadow(0 0 8px rgba(191,141,52,0.45))";
            tooltip.textContent = getStateName(path, stateSpecific);
            tooltip.style.display = "block";
          });

          path.addEventListener("mousemove", function (event) {
            var rect = mount.getBoundingClientRect();
            var x = event.clientX - rect.left + 12;
            var y = event.clientY - rect.top - 12;
            tooltip.style.left = x + "px";
            tooltip.style.top = y + "px";
          });

          path.addEventListener("mouseleave", function () {
            path.style.fill = stateColor;
            path.style.filter = "none";
            tooltip.style.display = "none";
          });
        });
      })
      .catch(function (err) {
        console.error("Failed to load custom country map:", err);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMap);
  } else {
    initMap();
  }
})();
