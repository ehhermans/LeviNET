document.onload = languageCheck();

function languageCheck() {
  var lang = localStorage.getItem("language");

  if (lang == "dutch") {
    document.querySelectorAll('[data-language="english"').forEach(function (el) {
      el.style.display = "none";
    });
  } else {
    document.querySelectorAll('[data-language="dutch"').forEach(function (el) {
      el.style.display = "none";
    });
  }
}

function showDiv(element) {
  document.querySelectorAll(element).forEach(function (el) {
    el.style.visibility = "visible";
    el.style.display = "flex";
  });
}

function hideDiv(element) {
  document.getElementById(element).style.visibility = "hidden";
  document.getElementById(element).style.display = "none";
}

function loadPortfolio() {
  showCategoriesFolders();
  hideExperienceFolders();
  hideGraphicFolders();
  hideGUIFolders();
  hideMiscFolders();

  showProjectsButton();

  document.getElementById("window-portfolio-heading-text").innerHTML = "portfolio";

}


function loadExperience() {
  hideCategoriesFolders();
  showExperienceFolders();
  hideGraphicFolders();
  hideGUIFolders();
  hideMiscFolders();

  showBackButton();

  document.getElementById("window-portfolio-heading-text").innerHTML = "experience design";
}

function loadGraphic() {
  hideCategoriesFolders();
  hideExperienceFolders();
  showGraphicFolders();
  hideGUIFolders();
  hideMiscFolders();

  showBackButton();

  document.getElementById("window-portfolio-heading-text").innerHTML = "graphic";
}

function loadInterface() {
  hideCategoriesFolders();
  hideExperienceFolders();
  hideGraphicFolders();
  showGUIFolders();
  hideMiscFolders();

  showBackButton();

  document.getElementById("window-portfolio-heading-text").innerHTML = "user interface";
}

function loadMisc() {
  hideCategoriesFolders();
  hideExperienceFolders();
  hideGraphicFolders();
  hideGUIFolders();
  showMiscFolders();

  showBackButton();

  document.getElementById("window-portfolio-heading-text").innerHTML = "miscellaneous";
}


function loadAllPortfolio() {
  hideCategoriesFolders();
  showExperienceFolders();
  showGraphicFolders();
  showGUIFolders();
  showMiscFolders();

  showCategoriesButton();

  document.getElementById("window-portfolio-heading-text").innerHTML = "portfolio";
}




//Make the DIV element draggagle:
dragElement(document.getElementById("window-profile"));
dragElement(document.getElementById("window-logout"));
dragElement(document.getElementById("window-resume"));
dragElement(document.getElementById("window-portfolio"));
dragElement(document.getElementById("window-k3multitool"));
dragElement(document.getElementById("window-youtube"));
dragElement(document.getElementById("window-idwallet"));
dragElement(document.getElementById("window-eduquation"));
dragElement(document.getElementById("window-history"));
dragElement(document.getElementById("window-ivm"));
dragElement(document.getElementById("window-whitecube"));
dragElement(document.getElementById("window-vrijheids"));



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

function showCategoriesFolders() {
  document.getElementById("window-portfolio").style.visibility = "visible";
  document.getElementById("window-portfolio").style.display = "flex";
  document.getElementById("portfolio-folder-experience").style.display = "inline-flex";
  document.getElementById("portfolio-folder-graphic").style.display = "inline-flex";
  document.getElementById("portfolio-folder-interface").style.display = " inline-flex";
  document.getElementById("portfolio-folder-misc").style.display = "inline-flex";
}

function hideCategoriesFolders() {
  document.getElementById("portfolio-folder-experience").style.display = "none";
  document.getElementById("portfolio-folder-graphic").style.display = "none";
  document.getElementById("portfolio-folder-interface").style.display = "none";
  document.getElementById("portfolio-folder-misc").style.display = "none";
}

function showExperienceFolders() {
  document.getElementById("portfolio-folder-vrijheids").style.display = "inline-flex";
  document.getElementById("portfolio-folder-whitecube").style.display = "inline-flex";
}

function hideExperienceFolders() {
  document.getElementById("portfolio-folder-vrijheids").style.display = "none";
  document.getElementById("portfolio-folder-whitecube").style.display = "none";
}

function showGraphicFolders() {
  //document.getElementById("portfolio-folder-spreads").style.display = "inline-flex";
  document.getElementById("portfolio-folder-posters").style.display = "inline-flex";
  //document.getElementById("portfolio-folder-assignments").style.display = "inline-flex";
  document.getElementById("portfolio-folder-eduquation").style.display = "inline-flex";
}

function hideGraphicFolders() {
  //document.getElementById("portfolio-folder-spreads").style.display = "none";
  document.getElementById("portfolio-folder-posters").style.display = "none";
  //document.getElementById("portfolio-folder-assignments").style.display = "none";
  document.getElementById("portfolio-folder-eduquation").style.display = "none";
}

function showGUIFolders() {
  //document.getElementById("portfolio-folder-tastebuds").style.display = "inline-flex";
  document.getElementById("portfolio-folder-mars").style.display = "inline-flex";
  document.getElementById("portfolio-folder-wallet").style.display = "inline-flex";
  //document.getElementById("portfolio-folder-site").style.display = "inline-flex";
}

function hideGUIFolders() {
  //document.getElementById("portfolio-folder-tastebuds").style.display = "none";
  document.getElementById("portfolio-folder-mars").style.display = "none";
  document.getElementById("portfolio-folder-wallet").style.display = "none";
  //document.getElementById("portfolio-folder-site").style.display = "none";
}

function showMiscFolders() {
  document.getElementById("portfolio-folder-multitool").style.display = "inline-flex";
  document.getElementById("portfolio-folder-youtube").style.display = "inline-flex";
}

function hideMiscFolders() {
  document.getElementById("portfolio-folder-multitool").style.display = "none";
  document.getElementById("portfolio-folder-youtube").style.display = "none";
}

function showBackButton() {
  document.getElementById("sortbar-projects-button").style.display = "none";
  document.getElementById("sortbar-categories-button").style.display = "none";
  document.getElementById("sortbar-back-button").style.display = "flex";
  document.getElementById("portfolio-sortbar").style.justifyContent = "flex-start";
}

function showCategoriesButton() {
  document.getElementById("sortbar-projects-button").style.display = "none";
  document.getElementById("sortbar-categories-button").style.display = "flex";
  document.getElementById("sortbar-back-button").style.display = "none";
  document.getElementById("portfolio-sortbar").style.justifyContent = "flex-end";
}

function showProjectsButton() {
  document.getElementById("sortbar-projects-button").style.display = "flex";
  document.getElementById("sortbar-categories-button").style.display = "none";
  document.getElementById("sortbar-back-button").style.display = "none";
  document.getElementById("portfolio-sortbar").style.justifyContent = "flex-end";
}