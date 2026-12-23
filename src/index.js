// window.addEventListener("load", (event) => {
//   setTimeout(textAppear, 3500) //3500 = 3.5 seconds of animation time
// });

function setLanguage(lang) {
    localStorage.setItem("language", lang)
}

// function textAppear() {
//   document.querySelectorAll("#subtitle").forEach((el) => {
//     el.style.visibility = "visible";
//   });
// }

function showDiv(element) {
  document.getElementById(element).style.visibility = "visible";
  document.getElementById(element).style.display = "block";
}

function hideDiv(element) {
  document.getElementById(element).style.visibility = "hidden";
  document.getElementById(element).style.display = "none";
}

dragElement(document.getElementById("window-error"));

function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  if (document.getElementById(elmnt + "-header")) {
    /* if present, the header is where you move the DIV from:*/
    document.getElementById(elmnt + "-header").onmousedown = dragMouseDown;
  } else {
    /* otherwise, move the DIV from anywhere inside the DIV:*/
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    // get the mouse cursor position at startup:
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a function whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    // set the element's new position:
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
    /* stop moving when mouse button is released:*/
    document.onmouseup = null;
    document.onmousemove = null;
  }
}