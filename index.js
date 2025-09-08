const word_level = () => {
  const url = "https://openapi.programming-hero.com/api/levels/all";
  fetch(url)
    .then((response) => response.json())
    .then((data) => word_level_display(data.data));
};
const word_level_display = (display) => {
  const word_level_container = document.getElementById("word_leveling");
  //   word_level_container.innerHTML=""
  display.forEach((element) => {
    const word_level = document.createElement("div");
    word_level.innerHTML = `
     <div class="flex flex-wrap justify-center items-center btn btn-outline btn-primary  ">
            <img class="block"  src="./assets/fa-book-open.png" alt="" />
            <button>lesson - ${element.level_no}</button>
          </div>
    `;
    word_level_container.appendChild(word_level);
  });
};
word_level();
