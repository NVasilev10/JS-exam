function solve(input) {
    let n = Number(input.shift());
    let guild = {};

    for (let i = 0; i < n; i++) {
        let [name, role, skillsStr] = input.shift().split(" ");
        let skills = skillsStr.split(",");
        guild[name] = { role, skills };
    }

    let line = input.shift();

    while (line !== "End") {
        let [command, name, arg1, arg2] = line.split(" / ");

        if (command === "Perform") {
            let role = arg1;
            let skill = arg2;

            if (
                guild[name].role === role &&
                guild[name].skills.includes(skill)
            ) {
                console.log(`${name} has successfully performed the skill: ${skill}!`);
            } else {
                console.log(`${name} cannot perform the skill: ${skill}.`);
            }
        }

        else if (command === "Reassign") {
            let newRole = arg1;
            guild[name].role = newRole;
            console.log(`${name} has been reassigned to: ${newRole}`);
        }

        else if (command === "Learn Skill") {
            let newSkill = arg1;

            if (guild[name].skills.includes(newSkill)) {
                console.log(`${name} already knows the skill: ${newSkill}.`);
            } else {
                guild[name].skills.push(newSkill);
                console.log(`${name} has learned a new skill: ${newSkill}.`);
            }
        }

        line = input.shift();
    }

    for (let name in guild) {
        let role = guild[name].role;
        let skills = guild[name].skills.sort((a, b) => a.localeCompare(b));
        console.log(`Guild Member: ${name}, Role: ${role}, Skills: ${skills.join(", ")}`);
    }
}