class BlurText {
  constructor(options = {}) {
    this.text = options.text || "";
    this.element = options.element;
    this.delay = options.delay || 200;
    this.animateBy = options.animateBy || "words";
    this.direction = options.direction || "top";
    this.threshold = options.threshold !== undefined ? options.threshold : 0.1;
    this.rootMargin = options.rootMargin || "0px";
    this.easing = options.easing || "ease-out";
    this.stepDuration = options.stepDuration || 0.35;
    this.onAnimationComplete = options.onAnimationComplete || null;

    this.animationFrom = options.animationFrom || this.getDefaultFrom();
    this.animationTo = options.animationTo || this.getDefaultTo();

    this.init();
  }

  getDefaultFrom() {
    if (this.direction === "top") {
      return {
        filter: "blur(10px)",
        opacity: 0,
        transform: "translateY(-50px)",
      };
    } else {
      return {
        filter: "blur(10px)",
        opacity: 0,
        transform: "translateY(50px)",
      };
    }
  }

  getDefaultTo() {
    return [
      {
        filter: "blur(5px)",
        opacity: 0.5,
        transform:
          this.direction === "top" ? "translateY(5px)" : "translateY(-5px)",
      },
      { filter: "blur(0px)", opacity: 1, transform: "translateY(0)" },
    ];
  }

  buildKeyframes(fromSnapshot, toSnapshots) {
    const allSteps = [fromSnapshot, ...toSnapshots];
    const keyframes = "@keyframes blurTextAnimation {\n";

    const stepCount = toSnapshots.length + 1;
    const timePoints = Array.from({ length: stepCount }, (_, i) =>
      stepCount === 1 ? 0 : (i / (stepCount - 1)) * 100,
    );

    let keyframeString = "";
    allSteps.forEach((step, index) => {
      const time = timePoints[index];
      const filter = step.filter || "blur(0px)";
      const opacity = step.opacity !== undefined ? step.opacity : 1;
      const transform = step.transform || "translateY(0)";

      keyframeString += `  ${time}% {\n`;
      keyframeString += `    filter: ${filter};\n`;
      keyframeString += `    opacity: ${opacity};\n`;
      keyframeString += `    transform: ${transform};\n`;
      keyframeString += `  }\n`;
    });

    return keyframeString;
  }

  init() {
    if (!this.element) return;

    // Set up intersection observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateText();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: this.threshold, rootMargin: this.rootMargin },
    );

    observer.observe(this.element);
  }

  animateText() {
    const elements =
      this.animateBy === "words" ? this.text.split(" ") : this.text.split("");
    const stepCount = this.animationTo.length + 1;
    const totalDuration = this.stepDuration * (stepCount - 1);

    // Create keyframes
    const styleId =
      "blur-text-animation-style-" + Math.random().toString(36).substr(2, 9);
    const style = document.createElement("style");
    style.id = styleId;

    let keyframeString = "@keyframes blurTextAnimation {\n";
    const timePoints = Array.from({ length: stepCount }, (_, i) =>
      stepCount === 1 ? 0 : (i / (stepCount - 1)) * 100,
    );

    const allSteps = [this.animationFrom, ...this.animationTo];
    allSteps.forEach((step, index) => {
      const time = timePoints[index];
      const filter = step.filter || "blur(0px)";
      const opacity = step.opacity !== undefined ? step.opacity : 1;
      const transform = step.transform || "translateY(0)";

      keyframeString += `  ${time}% {\n`;
      keyframeString += `    filter: ${filter};\n`;
      keyframeString += `    opacity: ${opacity};\n`;
      keyframeString += `    transform: ${transform};\n`;
      keyframeString += `  }\n`;
    });
    keyframeString += "}";

    style.textContent = keyframeString;
    document.head.appendChild(style);

    // Clear the element and rebuild with spans
    this.element.innerHTML = "";
    this.element.style.display = "flex";
    this.element.style.flexWrap = "wrap";
    this.element.style.justifyContent = "center";
    this.element.style.gap = "0";

    elements.forEach((segment, index) => {
      const span = document.createElement("span");
      span.className = "blur-text-span";
      span.style.display = "inline-block";
      span.style.willChange = "transform, filter, opacity";
      span.style.margin = "0";
      span.style.padding = "0";

      const delay = (index * this.delay) / 1000;
      const animationDuration = totalDuration + "s";

      span.style.animation = `blurTextAnimation ${animationDuration} ${this.easing} forwards`;
      span.style.animationDelay = delay + "s";

      if (index === elements.length - 1 && this.onAnimationComplete) {
        span.addEventListener("animationend", this.onAnimationComplete);
      }

      span.textContent = segment === " " ? "\u00A0" : segment;

      // Add spacing between words
      if (this.animateBy === "words" && index < elements.length - 1) {
        span.style.marginRight = "0.25em";
      }

      this.element.appendChild(span);
    });
  }
}

// Usage helper function
function initBlurText(selector, options = {}) {
  const element = document.querySelector(selector);
  if (element) {
    new BlurText({
      ...options,
      element: element,
      text: element.textContent.trim(),
    });
  }
}
