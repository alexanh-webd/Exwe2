const usernameIn = document.getElementById("username");
const emailIn = document.getElementById("email");
const isAdminIn = document.getElementById("isAdmin");
const submitBtn = document.getElementById("submitBtn");
const infoData = document.getElementById("info-data");
const imageData = document.getElementById("profileImage");

const userTable = document.getElementById("user-table");

infoData.addEventListener("submit", (e) => {
    e.preventDefault();
    const usernameData = usernameIn.value.trim();
    const emailData = emailIn.value.trim();
    const isAdmin = isAdminIn.checked ? "X" : "-";
    const file = imageData.files[0];
    let imageSrc = "";
    if (file) {
        imageSrc = URL.createObjectURL(file);
    }

    const dataRow = document.createElement("tr");
    const userNameRow = document.createElement("td");
    const emailRow = document.createElement("td");
    const isAdminRow = document.createElement("td");
    const imageRow = document.createElement("td");
    const image = document.createElement("img");
    const rowDataInTable = document.getElementById("rowData");
    const rowsData = rowDataInTable.querySelectorAll("tr");

    //rowsData.forEach((row) => {
      //  console.log(row.querySelectorAll("td")[0].innerText);
    //})
    let nameInTable = -1;
    for (let i = 0; i < rowsData.length; i++) {
        if (usernameData === rowsData[i].querySelectorAll("td")[0].innerText) {
            nameInTable = i;
        }   
    }

    if (nameInTable === -1) {
        userNameRow.innerText = usernameData;
        emailRow.innerText = emailData;
        isAdminRow.innerText = isAdmin;
        image.src = imageSrc;
        image.width = 64;
        image.height = 64;
        image.setAttribute("id", "image");
        imageRow.appendChild(image);
        dataRow.appendChild(userNameRow);
        dataRow.appendChild(emailRow);
        dataRow.appendChild(isAdminRow);
        dataRow.appendChild(imageRow);
        rowDataInTable.appendChild(dataRow);
    } else {
        const dataInRow = rowsData[nameInTable].querySelectorAll("td");
        if (dataInRow.length === 3) {
            image.src = imageSrc;
            image.width = 64;
            image.height = 64;
            image.setAttribute("id", "image" + nameInTable);
            imageRow.appendChild(image);
            dataInRow[1].innerText = emailData;
            dataInRow[2].innerText = isAdmin;
            rowsData[nameInTable].appendChild(imageRow)
        } else if (dataInRow.length === 4) {
            dataInRow[1].innerText = emailData;
            dataInRow[2].innerText = isAdmin;
            dataInRow[3].innerHTML = "";
            image.src = imageSrc;
            image.width = 64;
            image.height = 64;
            image.setAttribute("id", "image");
            dataInRow[3].appendChild(image);
        }
        
        
    }  
    usernameIn.value = "";
    emailIn.value = "";
    isAdminIn.checked = false;

})
const emptyBtn = document.getElementById("emptyTableBtn");
emptyBtn.addEventListener("click", () => {
    userTable.innerHTML = "";
})

