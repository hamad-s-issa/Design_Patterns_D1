class Document {
    constructor(header, footer, pages, text) {
        this.header = header;
        this.footer = footer;
        this.pages = pages;
        this.text = text;
    }

    clone() {
        return new Document(this.header, this.footer, this.pages, this.text);
    }

    displayInfo() {
        console.log(`Header: ${this.header} | Footer: ${this.footer} | Pages: ${this.pages} | Text: ${this.text}`);
    }
}

// Usage
const originalDoc = new Document("Main Title", "Page 1", 5, "This is the initial text.");
originalDoc.displayInfo();

// Clone the document and modify only what we need
const clonedDoc = originalDoc.clone();
clonedDoc.header = "Updated Title"; // Changing the header of the clone
clonedDoc.text = "This is the modified text."; // Changing the text of the clone

clonedDoc.displayInfo();
console.log("-----------------------------");
console.log("-----------------------------");

