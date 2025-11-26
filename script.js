const searchBox = document.getElementById("searchBox");
const textContainer = document.getElementById("text");

searchBox.addEventListener("input", () => {
    let query = searchBox.value.toLowerCase();

    // all blocks
    let blocks = Array.from(document.querySelectorAll(".block"));

    // remove old highlight
    blocks.forEach(block => {
        block.innerHTML = block.innerHTML.replace(/<mark>|<\/mark>/g, "");
    });

    if (query.trim() === "") return; // empty search

    let matched = [];
    let others = [];

    blocks.forEach(block => {
        let text = block.textContent.toLowerCase();

        if (text.includes(query)) {
            matched.push(block);
        } else {
            others.push(block);
        }
    });

    // reorder → matched blocks first
    textContainer.innerHTML = "";
    matched.forEach(b => textContainer.appendChild(b));
    others.forEach(b => textContainer.appendChild(b));

    // highlight
    matched.forEach(block => {
        const regex = new RegExp(query, "gi");
        block.innerHTML = block.innerHTML.replace(regex, m => `<mark>${m}</mark>`);
    });
});
