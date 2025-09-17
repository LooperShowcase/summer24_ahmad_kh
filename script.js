function realPic() {
  const id = Math.floor((Math.random() * 6 + 1) * 10000);
  return `https://whichfaceisreal.blob.core.windows.net/public/realimages/${id}.jpeg`;
}
const fakePic = "https://thispersondoesnotexist.com/";

// showing the images
const imgContainer = document.getElementById("images");
const resContainer = document.getElementById("result");

function draw() {
  imgContainer.innerHTML = "";
  resContainer.innerHTML = "";

  const randomBool = Math.random() > 0.5;
  const arr = [randomBool, !randomBool];
  // button   for again
  const again = document.createElement("button");
  again.innerHTML = "Play Again!";
  again.onclick = draw;
  // end of button
  for (const isReal of arr) {
    const img = document.createElement("img");
    img.src = isReal ? realPic() : fakePic;
    img.onclick = function () {
      if (isReal) {
        resContainer.innerHTML = "Mabrook :D";
      } else {
        resContainer.innerHTML = "Try again :(";
      }
      resContainer.appendChild(again); // add me  HERE
    };

    imgContainer.appendChild(img);
  }
}

draw();
