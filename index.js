const form = document.getElementById("studentForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const roll = document.getElementById("roll").value;

    const skills = document.getElementById("skills").value;

    document.getElementById("cardName").innerText = name;

    document.getElementById("cardRoll").innerText = roll;

    document.getElementById("cardSkills").innerText = skills;

    document.getElementById("studentCard").style.display = "block";

});

// Save Card
function saveCard() {

    const student = {

        name: document.getElementById("cardName").innerText,

        roll: document.getElementById("cardRoll").innerText,

        skills: document.getElementById("cardSkills").innerText

    };

    localStorage.setItem("studentCard", JSON.stringify(student));

    alert("Card Saved Successfully!");

}

// Download PDF
async function downloadCard() {

    const card = document.getElementById("studentCard");

    const canvas = await html2canvas(card, {

        scale: 2

    });

    const image = canvas.toDataURL("image/png");

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();

    const imgWidth = pdfWidth - 20;

    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(image, "PNG", 10, 10, imgWidth, imgHeight);

    pdf.save("StudentCard.pdf");

}

// Load Saved Card
window.onload = function () {

    const data = localStorage.getItem("studentCard");

    if (data) {

        const student = JSON.parse(data);

        document.getElementById("cardName").innerText = student.name;

        document.getElementById("cardRoll").innerText = student.roll;

        document.getElementById("cardSkills").innerText = student.skills;

        document.getElementById("studentCard").style.display = "block";

    }

};