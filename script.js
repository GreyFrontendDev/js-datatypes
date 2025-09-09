const age = 30;
alert(`${age} is ${typeof age}`);

const n = 999999999999999;
alert(`${n} is ${typeof n}`);
//used to store big integer values that are too big to be represented by a normal JavaScript Number

const name = 'Rema';
alert(`${name} is ${typeof name}`);

const isMad = true;
alert(`${isMad} is ${typeof isMad}`);

const hostelNumber = null;
alert(`${hostelNumber} is ${typeof hostelNumber}`);
//value represents the intentional absence of any object value

const temp = undefined;
alert(`${temp} is ${typeof temp}`);
// represents a variable that has not been assigned a value

const user = {
  name: 'Rema',
};
alert(`${user} is ${typeof user}`);

const id = Symbol('id');
alert(`${id} is ${typeof id}`);
// Mainly used as unique property keys in objects

function sayHello() {
  console.log('Hello world');
}
const output = sayHello();
alert(`${output} is ${typeof output}`);
