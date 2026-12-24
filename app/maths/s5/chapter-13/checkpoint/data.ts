import {interval as I, whole, type Interval} from "../intervals";
const T=String.raw;
export type Truth={id:string;topic:string;statement:string;tex?:string;correct:boolean;reason:string};
export const truth:Truth[]=[
{id:"a1",topic:"13.1",statement:"An open circle excludes the endpoint.",correct:true,reason:"Strict inequalities exclude equality."},
{id:"a2",topic:"13.1",statement:"The solution of these conditions is the combined region.",tex:T`x>1\ \text{ and }\ x<5`,correct:false,reason:"‘And’ means intersection, not union."},
{id:"a3",topic:"13.1",statement:"The two conditions have exactly one common solution.",tex:T`x\ge2\ \text{ and }\ x\le2`,correct:true,reason:"Both include 2 and no other number."},
{id:"a4",topic:"13.1",statement:"The following transformation is correct.",tex:T`-3x<9\Rightarrow x<-3`,correct:false,reason:"Dividing by −3 reverses the sign. The answer is x > −3."},
{id:"a5",topic:"13.2",statement:"The following compound inequality has all real numbers as its solution.",tex:T`x<3\ \text{ or }\ x\ge1`,correct:true,reason:"The two rays cover the entire number line."},
{id:"a6",topic:"13.2",statement:"The value 4 satisfies this compound inequality.",tex:T`x<4\ \text{ or }\ x>4`,correct:false,reason:"Both conditions exclude 4."},
{id:"a7",topic:"13.2",statement:"A value satisfying both conditions is excluded by ‘or’.",correct:false,reason:"‘Or’ includes values satisfying at least one condition, including both."},
{id:"a8",topic:"13.3",statement:"Three lengths 4 cm, 6 cm and 10 cm form a non-degenerate triangle.",correct:false,reason:"4 + 6 = 10; the strict triangle inequality fails.\nGCSE: The sum of any two sides of a triangle must be greater than the third.\nHKDSE: triangle inequalities"},
{id:"a9",topic:"13.3",statement:"‘At least 12’ includes 12.",correct:true,reason:"At least means greater than or equal to."},
{id:"a10",topic:"13.3",statement:"If an integer satisfies the following inequality, its greatest possible value is 4.",tex:T`n<\frac72`,correct:false,reason:"7/2 = 3.5; the greatest integer strictly below 3.5 is 3."}
];
type Base={id:string;topic:string;prompt:string;tex?:string;answerTex:string;reason:string;diagram?:Interval[]};
export type Calc=Base&({kind:"set";expected:Interval[]}|{kind:"number";expected:number}|{kind:"mcq";choices:string[];expected:number});
export const calc:Calc[]=[
{id:"b1",topic:"13.1",kind:"set",prompt:"Solve both inequalities.",tex:T`3x+1\ge7\ \text{ and }\ 10-2x>0`,expected:[I(2,5,true,false)],answerTex:T`2\le x<5`,reason:"The two comparisons give x ≥ 2 and x < 5."},
{id:"b2",topic:"13.1",kind:"set",prompt:"Solve the chained inequality.",tex:T`\frac{x-2}{3}<x+2\le\frac{5x+4}{4}`,expected:[I(4,null,true)],answerTex:T`x\ge4`,reason:"The left condition gives x > −4; the right gives x ≥ 4. Take the intersection."},
{id:"b3",topic:"13.1",kind:"set",prompt:"Solve.",tex:T`x<-2\ \text{ and }\ x\ge1`,expected:[],answerTex:T`\text{No solution}`,reason:"There is no common region."},
{id:"b4",topic:"13.1",kind:"number",prompt:"Find the number of integers satisfying both conditions.",tex:T`\frac32<x\le\frac{13}{2}`,expected:5,answerTex:"5",reason:"The integers are 2, 3, 4, 5 and 6."},
{id:"b5",topic:"13.2",kind:"set",prompt:"Solve.",tex:T`5x+4<-6\ \text{ or }\ 9-2x\le1`,expected:[I(null,-2),I(4,null,true)],answerTex:T`x<-2\ \text{ or }\ x\ge4`,reason:"Algebra gives two separate rays; combine both."},
{id:"b6",topic:"13.2",kind:"set",prompt:"Read the number line. Write the solution as an inequality.",diagram:[I(null,-1,false,true),I(3,null)],expected:[I(null,-1,false,true),I(3,null)],answerTex:T`x\le-1\ \text{ or }\ x>3`,reason:"The endpoint −1 is filled and 3 is open. The rays point outwards."},
{id:"b7",topic:"13.2",kind:"set",prompt:"Simplify.",tex:T`x\le5\ \text{ or }\ x>1`,expected:whole,answerTex:T`x\in\mathbb R`,reason:"Every real number belongs to at least one ray."},
{id:"b8",topic:"13.3",kind:"set",prompt:"Two sides of a triangle are 7 cm and 11 cm. Find the range of the third side x (cm).",expected:[I(4,18)],answerTex:T`4<x<18`,reason:"The third side is greater than the difference and less than the sum.\nGCSE: The sum of any two sides must be greater than the third.\nHKDSE: triangle inequalities"},
{id:"b9",topic:"13.3",kind:"set",prompt:"A triangle has sides x+1, 2x+2 and 12 cm. Find the possible values of x.",expected:[I(3,11)],answerTex:T`3<x<11`,reason:"3x+3>12, x+13>2x+2, 2x+14>x+1 and positive lengths. Combine to get 3<x<11.\nGCSE: The sum of any two sides must be greater than the third.\nHKDSE: triangle inequalities"},
{id:"b10",topic:"13.3",kind:"number",prompt:"A group buys 18 tickets. Adult tickets cost $9 and child tickets cost $5. The budget is $126. At least 4 adult tickets are needed. Find the greatest possible number of adult tickets.",expected:9,answerTex:"9",reason:"Let a be adult tickets. 9a+5(18−a)≤126 gives a≤9; combine with 4≤a≤18."},
{id:"b11",topic:"13.3",kind:"set",prompt:"HKDSE-style Paper 1: The following quadratic graph opens upwards and has a y-intercept greater than 2. Find the range of k.",tex:T`y=kx^2+2x+(6-k)`,expected:[I(0,4)],answerTex:T`0<k<4`,reason:"Opens upwards: k>0. Intercept: 6−k>2 gives k<4. Intersection: 0<k<4."},
{id:"b12",topic:"13.2",kind:"mcq",prompt:"HKDSE-style Paper 2: Choose the solution.",tex:T`\frac{3x-1}{2}\le4\ \text{ or }\ 2x-3>7`,choices:[T`3\le x<5`,T`x\le3\ \text{ or }\ x>5`,T`x>3`,T`x\in\mathbb R`],expected:1,answerTex:T`x\le3\ \text{ or }\ x>5`,reason:"Multiply by 2 to get x≤3; the second condition gives x>5. The rays are disjoint."}
];
