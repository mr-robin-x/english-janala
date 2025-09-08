const word_level = () => {
  const url = "https://openapi.programming-hero.com/api/levels/all";
  fetch(url)
    .then((response) => response.json())
    .then((data) => word_level_display(data.data));
};

const get_word = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url).then((response) =>
    response.json().then((data) => get_word_display(data.data))
  );
};
const get_word_display = (level_word) => {
  const get_word = document.getElementById("all_words");
  get_word.innerHTML = "";
  level_word.forEach((element) => {
    const new_div = document.createElement("div");
    new_div.innerHTML = `
    <div class="bg-white p-8 text-center space-y-5 py-10">
          <h2 class="inter font-bold text-3xl">${element.word}</h2>
          <p class="inter font-medium text-xl">Meaning /pronunciation</p>
          <p class="hind font-semibold text-3xl">"${element.meaning} / ${element.pronunciation}"</p>
          <div class="flex p-7 justify-between items-center">
            <div class="bg-[#1A91FF30] p-3 rounded-xl">
              <i class="fa-solid fa-circle-info"></i>
            </div>

            <div class="bg-[#1A91FF30] p-3 rounded-xl">
              <i class="fa-solid fa-volume-high"></i>
            </div>
          </div>
        </div>
    `;
    get_word.appendChild(new_div);
  });
};

const word_level_display = (display) => {
  const word_level_container = document.getElementById("word_leveling");
  //   word_level_container.innerHTML=""
  display.forEach((element) => {
    const word_level = document.createElement("div");
    word_level.innerHTML = `
     <div class="flex flex-wrap justify-center items-center btn btn-outline btn-primary  ">
            <img class="block"  src="./assets/fa-book-open.png" alt="" />
            <button onclick=get_word(${element.level_no})>lesson - ${element.level_no}</button>
          </div>
    `;
    word_level_container.appendChild(word_level);
  });
};
word_level();
