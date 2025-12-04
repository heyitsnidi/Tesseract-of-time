class Gallery {
    constructor() {
        this.grid = document.getElementById("grid");
        this.max = 9;
        this.items = [];
    }

    add(imgData) {
        const img = document.createElement("img");
        img.src = imgData;

        this.items.unshift(img);

        if (this.items.length > this.max) {
            this.items.pop();
        }

        this.render();
    }

    render() {
        this.grid.innerHTML = "";
        this.items.forEach(img => this.grid.appendChild(img));
    }
}

window.Gallery = Gallery;
