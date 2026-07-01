let windows = document.getElementsByClassName("window");
let desktopItems = document.getElementsByClassName("desktop-item");

// logic for windows

let target = null;
let offsetX = 0, offsetY = 0;
let currentZIndex = 1

function mouseDownWindow(event) {
	event.preventDefault();
	target = event.target;

	if (target.tagName != "DIV") {
		target = target.parentElement;
	}

	target.style.zIndex = currentZIndex;
	currentZIndex += 1;

	let mouseX = event.pageX;
	let mouseY = event.pageY;

	offsetX = target.style.left.slice(0, -2) - mouseX;
	offsetY = target.style.top.slice(0, -2) - mouseY;

	document.onmousemove = mouseMoveWindow;
	document.onmouseup = mouseUpWindow;
}

function mouseUpWindow(event) {
	document.onmousemove = null;
	document.onmouseup = null;
}

function mouseMoveWindow(event) {
	// event.preventDefault()
	let mouseX = event.pageX;
	let mouseY = event.pageY;

	target.style.left = mouseX + offsetX + 'px';
	target.style.top = mouseY + offsetY + 'px';
}

for (let i = 0; i < windows.length; i++) {
	windows[i].onmousedown = mouseDownWindow;
}


// logic for creating windows

let templates = document.getElementById("templates");

let windowOffset = 0;
const windowOffsetAmount = 20;
const windowOffsetMax = 12;

function testFunction() {
	console.log("gaming");
}

function createWindow(template) {
	let clone = template.cloneNode(true);
	clone.onmousedown = mouseDownWindow;
	clone.getElementsByClassName("windowExit")[0].onclick = closeWindow;
	clone.style.zIndex = currentZIndex;
	currentZIndex += 1;

	document.body.appendChild(clone);
	clone.style.left = window.innerWidth / 2 - clone.offsetWidth / 2 + windowOffset + 'px';
	clone.style.top = window.innerHeight / 2 - clone.offsetHeight / 2 + windowOffset + 'px';
	windowOffset += windowOffsetAmount;

	if (windowOffset / windowOffsetAmount > windowOffsetMax) {
		windowOffset = 0;
	}

	if (template == templates.getElementsByClassName("counterStrike")[0]) {
		let counterStrikeButtons = clone.getElementsByClassName("counter-strike-button");

		for (i = 0; i < counterStrikeButtons.length; i++) {
			counterStrikeButtons[i].onclick = createWindowCounterStrike;
		}
	}
}

function createWindowDesktop(event) {
	let template = templates.getElementsByClassName(event.target.parentElement.dataset.window)[0];

	createWindow(template);
}

function createWindowCounterStrike(event) {

	if (event.target.dataset.window == "exit") {
		event.target.parentElement.parentElement.parentElement.parentElement.remove();
	} else {
		let template = templates.getElementsByClassName(event.target.dataset.window)[0];

		createWindow(template);
	}
}

for (let i = 0; i < desktopItems.length; i++) {
	desktopItems[i].ondblclick = createWindowDesktop;
}

// logic for the exit button

let exitButtons = document.getElementsByClassName("window-exit");

function closeWindow(event) {
	event.target.parentElement.remove();
}

// for (let i = 0; i < exitButtons.length; i++) {
// 	exitButtons[i].onmousedown = closeWindow;
// }