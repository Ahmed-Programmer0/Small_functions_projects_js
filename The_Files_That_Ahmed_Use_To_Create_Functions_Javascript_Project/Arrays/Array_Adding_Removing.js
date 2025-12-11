// Array Methods For Adding And Removing Elements From Array
// The Array
let myFriends = ["Ahmed", "Mohamed", "Sayed", "Alaa"];
// Array Before Using The Methods
console.log(myFriends);
// unshift() Method
// It Is A Method For Adding Number Of Elements In The Beginning Of The Array
// We use it Before Printing The Array
myFriends.unshift("Osama", "Nabil");
// After Using Unshift The Array have been Turned To ["Osama", "Nabil", "Ahmed", "Mohamed", "Sayed", "Alaa"]
// I think What The Method Doing is What I Learned From Elzero In The First Lesson
// If We Put One Element such as : "Osama"
// In This Array ["Ahmed", " Mohamed", "Sayed"]
// So It get The Array (myFriends.unshift("Osama")) Then Enter it and put The Element In The Place ("Osama")
// Of The of The First Existing Element ("Ahmed")
// Then Add The Existing First Element ("Ahmed") In The Place Of The Existing Second Element ("Mohamed") In The Place Of Third
// Existing Element ("Sayed") then What I Think That Happen In The Last Element That One Of The Two Choices:
// It Do Like We Do In The Lesson Of Elzero : myFriends[3] = "Sayed";
// Or The Second Choice Is That is Make It Dynamically : myFriends[myFriends.length] = "Sayed"
// I Think That The Concept Of That Will be more and more showen When I take Loops
// Because This Method Is Like Looping on The Array And Add Each Element In The Next Position
// I think The condition is like That : if (myFriends[index]) then myFriends[index] = name[index]
// But I think that I told is not accurate or may be wrong
console.log(myFriends);
// push() Method
// It Is A Method For Adding Number Of Elements In The End Of The Array
// We use it Before Printing The Array
myFriends.push("Samah", "Eman");
// After Using push The Array have been turned to ["Osama", "Nabil", "Ahmed", "Mohamed", "Sayed", "Alaa" , "Samah", "Eman"]
// I think it The same idea of unshift but The difference is that putting Elements in Last index or After The Last index
// And I think That the Condition is : if (myFriends[myFriends.length]) then myFriends[myFriends.length] = name
console.log(myFriends);
// The next Methods For Removing Elements From Array
// shift() : Delet the first Element From Array
// pop() : Delet the last Element From Array
let first = myFriends.shift();

console.log(`First Name is ${first}`);

let last = myFriends.pop();

console.log(`Last Name is ${last}`);
