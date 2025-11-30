function change() {
  let ele = document.getElementsByTagName("h1");
  ele[0].innerText = "This is new Heading";
  ele[0].style.backgroundColor = "Green";

  let ele1 = document.getElementById("param");
  ele1.innerText = "NEW Paragraph ";
  let ele2 = document.getElementsByTagName("img");
  ele2[0].src = "./download.jpg";
}
