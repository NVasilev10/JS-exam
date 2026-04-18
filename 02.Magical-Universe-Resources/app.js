function solve() {
    const createBtn = document.getElementById("create-btn");
    const nameInput = document.getElementById("name");
    const locationInput = document.getElementById("location");
    const genderInput = document.getElementById("gender");
    const preparingList = document.getElementById("preparing-list");
    const characterList = document.getElementById("character-list");

    createBtn.addEventListener("click", function () {
        const name = nameInput.value.trim();
        const location = locationInput.value;
        const gender = genderInput.value.trim();

        if (!name || !location || !gender) {
            return;
        }

        const li = document.createElement("li");
        li.className = "creating";

        const article = document.createElement("article");

        const h4 = document.createElement("h4");
        h4.textContent = name;

        const pLocation = document.createElement("p");
        pLocation.textContent = location;

        const pGender = document.createElement("p");
        pGender.textContent = gender;

        article.appendChild(h4);
        article.appendChild(pLocation);
        article.appendChild(pGender);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "action-btn edit";

        editBtn.addEventListener("click", function () {
            nameInput.value = name;
            locationInput.value = location;
            genderInput.value = gender;

            preparingList.removeChild(li);
            createBtn.disabled = false;
        });

        const doneBtn = document.createElement("button");
        doneBtn.textContent = "Done";
        doneBtn.className = "action-btn done";

        doneBtn.addEventListener("click", function () {
            li.removeChild(editBtn);
            li.removeChild(doneBtn);

            preparingList.removeChild(li);
            characterList.appendChild(li);
            createBtn.disabled = false;
        });

        li.appendChild(article);
        li.appendChild(editBtn);
        li.appendChild(doneBtn);

        preparingList.appendChild(li);

        createBtn.disabled = true;
        nameInput.value = "";
        locationInput.value = "";
        genderInput.value = "";
    });
}
solve();