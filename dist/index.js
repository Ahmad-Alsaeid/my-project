"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hello = hello;
exports.slugify = slugify;
function hello(name) {
    return `Hello, ${name}!`;
}
function slugify(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[\s_]+/g, "-")
        .replace(/[^a-z0-9-]/g, "")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "");
}
console.log(slugify(" Hello, World! ")); // hello-world
console.log(slugify("A__B C")); // a-b-c
console.log(slugify("---Hello---")); // hello
