/**
 * Create a Backpack object.
 */

const backpack = {
  name: "Everyday Backpack",
  volume: 30,
  color: "grey",
  pocketNum: 15,
  strapLength: {
    left: 26,
    right: 26,
  },
  lidOpen: false,
  toggleLid: function (lidStatus) {
    this.lidOpen = lidStatus;
  },
  newStrapLength: function (lengthLeft, lengthRight) {
    this.strapLength.left = lengthLeft;
    this.strapLength.right = lengthRight;
  },
};

// console.log("The backpack object:", backpack);
// console.log("The pocketNum value:", backpack.pocketNum);
// console.log("The strapLength value:", backpack.strapLength.left);

// var query = "pocketNum";
// console.log("The pocketNum value:", backpack[query]);

// var prop1 = "strapLength";
// var prop2 = "left";
// console.log("The strapLength value:", backpack[prop1][prop2]);

for (const [key, value] of Object.entries(backpack.strapLength)) {
  console.log(`${key}: ${value}`);
}
