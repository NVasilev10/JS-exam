function solve() {
    const createBtn = document.getElementById("create-btn");
    const nameInput = document.getElementById("name");
    const locationInput = document.getElementById("location");
    const genderInput = document.getElementById("gender");
    const preparingList = document.getElementById("preparing-list");
    const characterList = document.getElementById("character-list");

    createBtn.addEventListener("click", function() {
        const name = nameInput.value.trim();
        const location = locationInput.value;
        const gender = genderInput.value.trim();

        if (!name || !location || !gender) {
            return;
        }

        // Create li element
        const li = document.createElement("li");

        // Create article element
        const article = document.createElement("article");

        // Create p elements for each field
        const p1 = document.createElement("p");
        p1.textContent = "Name: " + name;

        const p2 = document.createElement("p");
        p2.textContent = "Location: " + location;

        const p3 = document.createElement("p");
        p3.textContent = "Gender: " + gender;

        article.appendChild(p1);
        article.appendChild(p2);
        article.appendChild(p3);

        // Create Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", function() {
            nameInput.value = name;
            locationInput.value = location;
            genderInput.value = gender;

            li.remove();
            createBtn.disabled = false;
        });

        // Create Done button
        const doneBtn = document.createElement("button");
        doneBtn.textContent = "Done";
        doneBtn.className = "done-btn";

        doneBtn.addEventListener("click", function() {
            editBtn.remove();
            doneBtn.remove();

            characterList.appendChild(li);
            createBtn.disabled = false;
        });

        // Append article and buttons to li
        li.appendChild(article);
        li.appendChild(editBtn);
        li.appendChild(doneBtn);

        // Add to preparing list
        preparingList.appendChild(li);

        // Disable Create button and clear inputs
        createBtn.disabled = true;
        nameInput.value = "";
        locationInput.value = "";
        genderInput.value = "";
    });
}   
solve();