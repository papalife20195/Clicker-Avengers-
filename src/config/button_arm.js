const button_arm = (gameState) => {
  const buttonLabelsArm = ["x2", "x5", "x10", "x15", "x20"];
  const costs = [1000, 5000, 15000, 50000, 150000];

  function createButtonArm(label, imagePath, index) {
    const wrapper = document.createElement("div");
    wrapper.style.display = "flex";
    wrapper.style.flexDirection = "column";
    wrapper.style.alignItems = "center";
    wrapper.style.marginBottom = "10px";

    const button = document.createElement("input");
    button.type = "image";
    button.src = imagePath;
    button.id = label;
    button.style.width = "70%";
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
    caption.innerText = `Цена: ${costs[index]}\nМножитель ${label}`;

    wrapper.appendChild(button);
    wrapper.appendChild(caption);

    return wrapper;
  }

  const buttonsContainerArm = document.createElement("div");
  buttonsContainerArm.classList.add("buttons-container-arm");

  const buttonImagesArm = [
    "./src/assets/image/x2.png",
    "./src/assets/image/x5.png",
    "./src/assets/image/x10.png",
    "./src/assets/image/x15.png",
    "./src/assets/image/x20.png",
  ];

  buttonLabelsArm.forEach(function (label, index) {
    const wrapper = createButtonArm(label, buttonImagesArm[index], index);
    buttonsContainerArm.appendChild(wrapper);
  });

  document.body.appendChild(buttonsContainerArm);
};
export default button_arm;
