const cards = document.querySelectorAll(".card");
const observer = new IntersectionObserver(handleChange, {
  //  Tells that the element is intersecting only when it is fully appeared on the screen
  threshold: 1.0,
});

for (let card of cards) {
  observer.observe(card);
}

function handleChange(cards) {
  //   Loop through the changed object and change thir opacity with "visible" class depending on wether they are intersecting or not
  for (let card of cards) {
    const { target } = card;
    if (card.isIntersecting) {
      target.classList.add("visible");
      // If you want to keep elements visible after they have appeared once
      observer.unobserve(target);
    }
    // If you don't want to stop observing elements after they have appeared

    // else if (!card.isIntersecting && target.classList.contains("visible")) {
    //   target.classList.remove("visible");
    // }
  }
}
