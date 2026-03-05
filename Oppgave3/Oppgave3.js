function renderObject(person) {

    const container = document.getElementById("output");

    for (let key in person) {

        if (typeof person[key] === "object") {

            let subTitle = document.createElement("h3");
            subTitle.textContent = key;
            container.appendChild(subTitle);

            for (let subKey in person[key]) {

                if (typeof person[key][subKey] === "object") {

                    let innerTitle = document.createElement("h4");
                    innerTitle.textContent = subKey;
                    container.appendChild(innerTitle);

                    for (let innerKey in person[key][subKey]) {

                        let p = document.createElement("p");
                        p.textContent = innerKey + ": " + person[key][subKey][innerKey];
                        container.appendChild(p);

                    }

                } else {

                    let p = document.createElement("p");
                    p.textContent = subKey + ": " + person[key][subKey];
                    container.appendChild(p);

                }

            }

        } else {

            let p = document.createElement("p");
            p.textContent = key + ": " + person[key];
            container.appendChild(p);

        }
    }
}
renderObject(student);