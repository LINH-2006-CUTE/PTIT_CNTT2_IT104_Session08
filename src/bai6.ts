const findElement = <T>(nums : T[], value : T) : T |undefined => {
    return nums.find((number : T) => number === value);
}

const input : string | null = prompt("nhap mang: ");
if (input) {
    const arr = input.split(" ").map((item) => item.trim());
    const value = prompt("nhap ptuu can tim: ");
    const target = findElement(arr, value);
    if (target) {
        console.log(`ptu can tim la: ${target}`);
    }
}