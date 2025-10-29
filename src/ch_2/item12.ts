/**
 * item 12
 * 함수 표현식에 타입 적용하기
 */

/**
 * 자바스크립트(타입스크립트)에서는 함수 '문장(statement)'과 함수 '표현식(expression)'을 다르게 인식
 */

function rollDice1(sides: number): number {return 1} // 문장
const rollDice2 = function(sides: number): number {return 1} // 표현식
const rollDice3 = (sides: number): number => {return 1} // 표현식

/**
 * 타입스크립트에서는 함수 표현식을 사용하는 것이 좋다.
 * 함수의 매개변수부터 반환값까지 전체를 함수 타입으로 선언하여 함수 표현식에 재사용할 수 있다는 장점이 있기 때문.
 */

type DiceRollFn = (sides: number) => number;
const rollDice: DiceRollFn = sides => {return 1}

// function add(a: number, b: number) {return a+b;}
// function sub(a: number, b: number) {return a-b;}
// function mul(a: number, b: number) {return a*b;}
// function div(a: number, b: number) {return a/b;}

type BinaryFn = (a: number, b: number) => number;
const add: BinaryFn = (a,b) => a+b;
const sub: BinaryFn = (a,b) => a-b;
const mul: BinaryFn = (a,b) => a*b;
const div: BinaryFn = (a,b) => a/b;
