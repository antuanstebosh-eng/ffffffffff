const upload = document.getElementById("upload");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const templateImg = new Image();
templateImg.src = "template.jpg"; // путь к шаблону

templateImg.onload = () => {
    canvas.width = templateImg.width;
    canvas.height = templateImg.height;
    ctx.drawImage(templateImg, 0, 0);
};

upload.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const userImg = new Image();
    userImg.src = URL.createObjectURL(file);

    userImg.onload = () => {
        // перерисовываем шаблон
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(templateImg, 0, 0);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        const imgWidth = canvas.width * 0.5;
        const imgHeight = imgWidth * (userImg.height / userImg.width);

        const x = centerX - imgWidth / 2;
        const y = centerY - imgHeight / 2;

        // маска с размытыми краями
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, imgWidth, imgHeight);
        ctx.shadowColor = "rgba(0,0,0,0.6)";
        ctx.shadowBlur = 30;
        ctx.clip();

        ctx.drawImage(userImg, x, y, imgWidth, imgHeight);
        ctx.restore();
    };
});
