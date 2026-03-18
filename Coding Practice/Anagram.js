//Question: Given two strings: str1="Silent" str2="Listen" check whether the two strings 
//are anagram of each other or not.

let string1 = "Silent";
let string2 = "Listen";

function isAnagram(a, b) {
    a = a.toLowerCase().split("").sort().join("");
    b = b.toLowerCase().split("").sort().join("");
    return a === b;
}

if (isAnagram(string1, string2)) {
    console.log("Anagram");
} else {
    console.log("Not Anagram");
}