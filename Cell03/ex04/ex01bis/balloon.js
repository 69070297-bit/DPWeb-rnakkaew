const $balloon = $("#balloon");
const colors = ["red", "green", "blue"];
let colorIndex = 0;
let size = 200;

function updateBalloon() {
    $balloon.css({
        width: size,
        height: size,
        backgroundColor: colors[colorIndex]
    });
}

$balloon.on("click", function () {
    size += 10;
    if (size > 420) {
        size = 200;
    }
    colorIndex = (colorIndex + 1) % colors.length;
    updateBalloon();
});

$balloon.on("mouseleave", function () {
    size = Math.max(200, size - 5);
    colorIndex = (colorIndex + colors.length - 1) % colors.length;
    updateBalloon();
});