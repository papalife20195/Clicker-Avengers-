const button_stones = (gameState) => {
  const buttonLabels = ["Purple", "Blue", "Red", "Yellow", "Green", "Orange"];
  const costs = [10, 200, 500, 1000, 2000, 5000];
  const powers = [1, 10, 50, 100, 300, 600];

  function createButton(label, imagePath, index) {
    const wrapper = document.createElement("div");
    wrapper.style.display = "flex";
    wrapper.style.flexDirection = "column";
    wrapper.style.alignItems = "center";
    wrapper.style.marginBottom = "10px";
    wrapper.style.width = "217px"; // Фиксированная ширина для контейнера

    const button = document.createElement("input");
    button.type = "image";
    button.src = imagePath;
    button.id = label;
    button.style.width = "100%";
    button.style.transition = "0.2s";
    button.addEventListener("mousedown", function () {
      button.style.transform = "scale(0.9)";
    });
    button.addEventListener("mouseup", function () {
      button.style.transform = "scale(1)";
    });

    const caption = document.createElement("div");
    caption.style.color = "white";
    caption.style.fontFamily = "sans-serif";
    caption.style.fontWeight = "bold";
    caption.style.textShadow = "1px 1px 2px black";
    caption.style.textAlign = "center";
    caption.innerText = `Цена: ${costs[index]}\n+${powers[index]} к силе`;

    wrapper.appendChild(button);
    wrapper.appendChild(caption);

    return wrapper;
  }

  const buttonsContainer = document.createElement("div");
  buttonsContainer.classList.add("buttons-container");

  const buttonImages = [
    "./src/assets/image/Purple_stone.png",
    "./src/assets/image/Blue_stone.png",
    "./src/assets/image/Red_stone.png",
    "./src/assets/image/Yellow_stone.png",
    "./src/assets/image/Green_stone.png",
    "./src/assets/image/Orange_stone.png",
  ];

  buttonLabels.forEach(function (label, index) {
    const wrapper = createButton(label, buttonImages[index], index);
    buttonsContainer.appendChild(wrapper);
  });

  document.body.appendChild(buttonsContainer);
};
export default button_stones;
