var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");
var drawBtn = document.getElementById("drawBtn");
var eraseBtn = document.getElementById("eraseBtn");
var undoBtn = document.getElementById("undoBtn");
var cleanBtn = document.getElementById("cleanBtn");
var sizeInput = document.getElementById("sizeInput");
var sizeValue = document.getElementById("sizeValue");
var colorInput = document.getElementById("colorInput");
var tool = "pencil";
var isDrawing = false;
var lastX = 0;
var lastY = 0;
var actions = [];
var currentStroke = null;

function clearCanvas() {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawPart(x1, y1, x2, y2, color, size) {
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}
function drawStroke(stroke) {
    var points = stroke.points;
    if (points.length == 1) {
        drawPart(points[0].x, points[0].y, points[0].x, points[0].y, stroke.color, stroke.size);
        return;
    }
    for (var i = 1; i < points.length; i++) {
        drawPart(points[i - 1].x, points[i - 1].y, points[i].x, points[i].y, stroke.color, stroke.size);
    }
}
function drawAllActions() {
    clearCanvas();
    for (var i = 0; i < actions.length; i++) {
        if (actions[i].type == "clean") {
            clearCanvas();
        } else {
            drawStroke(actions[i]);
        }
    }
}
function getBrushColor() {
    if (tool == "eraser") {
        return "white";
    }
    return colorInput.value;
}
function getBrushSize() {
    return Number(sizeInput.value);
}

function showBrushSize() {
    sizeValue.textContent = sizeInput.value;
}





function onMouseDown(event) {
    isDrawing = true;
    lastX = event.offsetX;
    lastY = event.offsetY;
    currentStroke = {
        type: "stroke",
        color: getBrushColor(),
        size: getBrushSize(),
        points: [{ x: lastX, y: lastY }]
    };


    drawPart(lastX, lastY, lastX, lastY, currentStroke.color, currentStroke.size);
}

function onMouseMove(event) {
    if (isDrawing == false) {
        return;
    }
    var x = event.offsetX;
    var y = event.offsetY;

    drawPart(lastX, lastY, x, y, currentStroke.color, currentStroke.size);
    currentStroke.points.push({ x: x, y: y });
    lastX = x;
    lastY = y;
}

function onMouseUp() {
    if (isDrawing == false) {
        return;
    }
    actions.push(currentStroke);
    currentStroke = null;
    isDrawing = false;
}

function selectTool(newTool) {
    tool = newTool;
    if (tool == "pencil") {
        drawBtn.className = "active";
        eraseBtn.className = "";
    } else {
        drawBtn.className = "";
        eraseBtn.className = "active";
    }
}


function undoLastAction() {
    if (actions.length == 0) {
        return;
    }
    actions.pop();
    drawAllActions();
}
function cleanCanvas() {
    actions.push({ type: "clean" });
    clearCanvas();
}

canvas.onmousedown = onMouseDown;
canvas.onmousemove = onMouseMove;
canvas.onmouseup = onMouseUp;
canvas.onmouseleave = onMouseUp;

drawBtn.onclick = function () {
    selectTool("pencil");
};
eraseBtn.onclick = function () {
    selectTool("eraser");
};

undoBtn.onclick = undoLastAction;
cleanBtn.onclick = cleanCanvas;
sizeInput.oninput = showBrushSize;
clearCanvas();
showBrushSize();
