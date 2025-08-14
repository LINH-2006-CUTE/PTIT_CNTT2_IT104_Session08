"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const findElement = (nums, value) => {
    return nums.find((number) => number === value);
};
const input = prompt("nhap mang: ");
if (input) {
    const arr = input.split(" ").map((item) => item.trim());
    const value = prompt("nhap ptuu can tim: ");
    const target = findElement(arr, value);
    if (target) {
        console.log(`ptu can tim la: ${target}`);
    }
}
