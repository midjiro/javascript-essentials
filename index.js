class Slider {
  constructor(slideContainer, indicatorContainer, enableAutoplay = true) {
    this.slides = slideContainer.children;
    this.indicators = indicatorContainer.children;

    this.activeSlideClass = "slide--active";
    this.activeIndicatorClass = "slider__indicator--active";

    this.max = this.slides.length - 1;
    this.current = 0;

    // Initialize the slider on page load
    window.addEventListener("load", () => {
      this.changeSlide(this.current);
    });

    // Handle slide change on control click
    indicatorContainer.addEventListener(
      "click",
      this.handleSlideChange.bind(this),
    );

    // Enable autoplay if specified
    enableAutoplay ? setInterval(this.autoplay.bind(this), 5000) : null;
  }

  // Automatically change slide after a certain interval
  autoplay() {
    this.current < this.max ? this.changeSlide() : this.changeSlide(0);
  }

  // Handle slide change triggered by the control
  handleSlideChange(event) {
    const indicator = event.target.closest(".slider__indicator");

    if (!indicator) return;
    const slideID = indicator.dataset.slide - 1;
    if (slideID === this.current || slideID > this.max) return;
    this.changeSlide(slideID);
  }

  // Change the current slide
  changeSlide(id = this.current + 1) {
    this.setActive(id, true);
    this.setActive(id, false);

    this.current = id;
  }

  // Set the active slide or indicator
  setActive(id, slide = true) {
    if (slide) {
      this.slides[this.current].classList.remove(this.activeSlideClass);
      this.slides[id].classList.add(this.activeSlideClass);
    } else {
      this.indicators[this.current].classList.remove(this.activeIndicatorClass);
      this.indicators[id].classList.add(this.activeIndicatorClass);
    }
  }
}

const slideContainer = document.querySelector(".slider > .slider__container");
const indicatorContainer = document.querySelector(".slider > .slider__control");
const slider = new Slider(slideContainer, indicatorContainer);
