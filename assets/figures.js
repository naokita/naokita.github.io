const viewer = document.querySelector(".figure-view");
if (viewer && typeof viewer.showModal === "function") {
  const image = viewer.querySelector(".enlarged");
  document.querySelectorAll(".enlarge").forEach(link => {
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener("close", () => image.removeAttribute("src"));
}
