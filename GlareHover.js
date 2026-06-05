class GlareHover {
  constructor(element, options = {}) {
    this.element = element;
    this.width = options.width || "100%";
    this.height = options.height || "100%";
    this.background = options.background || "transparent";
    this.borderRadius = options.borderRadius || "10px";
    this.borderColor = options.borderColor || "#333";
    this.glareColor = options.glareColor || "#ffffff";
    this.glareOpacity =
      options.glareOpacity !== undefined ? options.glareOpacity : 0.5;
    this.glareAngle = options.glareAngle || -45;
    this.glareSize = options.glareSize || 250;
    this.transitionDuration = options.transitionDuration || 650;
    this.playOnce = options.playOnce || false;

    this.init();
  }

  hexToRgba(glareColor, opacity) {
    const hex = glareColor.replace("#", "");

    if (/^[0-9A-Fa-f]{6}$/.test(hex)) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    } else if (/^[0-9A-Fa-f]{3}$/.test(hex)) {
      const r = parseInt(hex[0] + hex[0], 16);
      const g = parseInt(hex[1] + hex[1], 16);
      const b = parseInt(hex[2] + hex[2], 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }
    return glareColor;
  }

  init() {
    // Add CSS variables to element
    const rgba = this.hexToRgba(this.glareColor, this.glareOpacity);

    this.element.style.setProperty("--gh-width", this.width);
    this.element.style.setProperty("--gh-height", this.height);
    this.element.style.setProperty("--gh-bg", this.background);
    this.element.style.setProperty("--gh-br", this.borderRadius);
    this.element.style.setProperty("--gh-angle", `${this.glareAngle}deg`);
    this.element.style.setProperty(
      "--gh-duration",
      `${this.transitionDuration}ms`,
    );
    this.element.style.setProperty("--gh-size", `${this.glareSize}%`);
    this.element.style.setProperty("--gh-rgba", rgba);
    this.element.style.setProperty("--gh-border", this.borderColor);

    // Add class
    this.element.classList.add("glare-hover");
    if (this.playOnce) {
      this.element.classList.add("glare-hover--play-once");
    }

    // Ensure element has position relative for pseudo-element to work
    if (getComputedStyle(this.element).position === "static") {
      this.element.style.position = "relative";
    }

    // Ensure element stays clickable
    this.element.style.pointerEvents = "auto";
  }
}

// Helper function
function initGlareHover(selector, options = {}) {
  const element = document.querySelector(selector);
  if (element) {
    new GlareHover(element, options);
  }
}
