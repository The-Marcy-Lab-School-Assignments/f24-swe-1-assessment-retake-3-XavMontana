const fixVariables = (temp) => {
  let msg;
  if (temp < 30) {
    msg = "Pretty chilly.";
  } else if (temp < 70) {
    msg = "Not bad.";
  } else if (temp < 100) {
    msg = "On the hot side.";
  } else {
    msg = "I will die of heat.";
  }
  console.log(msg);
  console.log("And that's how I feel about the temp!");
  return msg;
};

const doubleAllItemsPurely = (arr) => {
  let double = [];
  for (let i = 0; i < arr.length; i++) {
    double.push(arr[i] * 2);
  }
  return double;
};

const addChildToParentMutation = (parent, child) => {
  // this is how we can deeply clone any object, even if it contains other objects:
  // first we convert the parent object into a string
  // then, we parse it to turn it back into an object
  if (!parent.children) {
    parent.children = [];
  }

  // push the child object into the clone
  parent.children.push(child);

  const stringifiedObj = JSON.stringify(parent);
  const clone = JSON.parse(stringifiedObj);

  return clone;
};

module.exports = {
  fixVariables,
  doubleAllItemsPurely,
  addChildToParentMutation,
};
