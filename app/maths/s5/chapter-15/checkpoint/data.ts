type Truth={id:string;topic:string;statement:string;tex?:string;correct:boolean;reason:string};
type Base={id:string;topic:string;prompt:string;tex?:string;answerTex:string;reason:string;graph?:string};
export type Calc=Base&({kind:"mcq";choices:string[];expected:number}|{kind:"number";expected:number;percent?:boolean}|{kind:"list";expected:number[]});
const r=String.raw;
function tf(id:string,topic:string,statement:string,correct:boolean,reason:string,tex?:string):Truth{return {id,topic,statement,correct,reason,tex};}
export const truth:Truth[]=[
 tf("a1","15.1","Every direct variation of y as x has a positive gradient.",false,"The gradient is the non-zero constant k, which can be negative."),
 tf("a2","15.1","For direct variation of y as x², doubling x multiplies y by 4.",true,"The multiplier is 2² = 4."),
 tf("a3","15.2","The graph of an inverse variation y against x cannot intersect either coordinate axis.",true,"Neither variable can be zero when xy is a non-zero constant."),
 tf("a4","15.2","If y decreases as positive x increases, y must vary inversely as x.",false,"A constant product xy is required; decreasing behaviour alone is insufficient."),
 tf("a5","15.3","Joint variation of z as x and y can be written z = k(x+y).",false,"Joint variation uses the product.",r`z=kxy`),
 tf("a6","15.3","If z varies directly as x and inversely as y, doubling both x and y leaves z unchanged.",true,"The multiplier is 2/2 = 1."),
 tf("a7","15.4","A sum of two independently varying parts is a partial variation.",true,"Each term has its own variation constant."),
 tf("a8","15.4","If y = 4 + 3x, the ratio y/x is constant for all non-zero x.",false,"The ratio equals 4/x + 3, which depends on x."),
];
function num(id:string,topic:string,prompt:string,tex:string,expected:number,answerTex:string,reason:string,percent=false):Calc{return {id,topic,prompt,tex,expected,answerTex,reason,percent,kind:"number"};}
function mc(id:string,topic:string,prompt:string,tex:string,choices:string[],expected:number,answerTex:string,reason:string,graph?:string):Calc{return {id,topic,prompt,tex,choices,expected,answerTex,reason,graph,kind:"mcq"};}
export const calc:Calc[]=[
 num("b1","15.1","Find k if y = 21 when x = 6.",r`y=kx`,3.5,r`k=\frac72`,"Divide 21 by 6."),
 num("b2","15.1","When x = 3, y = 18. Find y at x = 7.",r`y\propto x^2`,98,r`y=98`,"k = 18/9 = 2; substitute x = 7."),
 {id:"b3",topic:"15.1",prompt:"Find all real values of x when y = 32.",tex:r`y=2x^2`,kind:"list",expected:[-4,4],answerTex:r`x=\pm4`,reason:"x² = 16, so both roots are possible."},
 num("b4","15.1","Find the percentage change in y if positive x rises by 10%. Enter the signed percentage.",r`y\propto x^2`,21,r`+21\%`,"The multiplier is 1.1² = 1.21.",true),
 mc("b5","15.1","Which model matches the graph?",r`\text{Choose one.}`,[r`y=kx`,r`y=kx^2`,r`y=\frac{k}{x}`,r`y=h+kx\ (h\ne0)`],0,r`y=kx`,"It is a line through the origin.","negativeDirect"),
 num("b6","15.2","Find the variation constant if x = −4 and y = 9.",r`y=\frac{k}{x}`,-36,r`k=-36`,"Multiply −4 by 9."),
 num("b7","15.2","Given y = 8 at x = 3, find y at x = 12.",r`y\propto\frac1x`,2,r`y=2`,"xy = 24; y = 24/12."),
 num("b8","15.2","Find y if x = 4, given y = 3 when x = 8.",r`y\propto\frac1{x^2}`,12,r`y=12`,"k = 3 × 64 = 192; divide by 16."),
 num("b9","15.2","If x increases by 100%, find the signed percentage change of y.",r`y\propto\frac1x`,-50,r`-50\%`,"The multiplier is 1/2.",true),
 mc("b10","15.2","Which statement describes the graph of y against 1/x for inverse variation?",r`y=\frac{k}{x}`,[r`\text{Curve through }O`,r`\text{Line through }O\text{ including }O`,r`\text{Line with zero intercept, excluding }O`,r`\text{Horizontal line}`],2,r`\text{Line with zero intercept, excluding }O`,"The reciprocal of a finite non-zero x cannot equal zero."),
 num("b11","15.3","When x = 3, y = 2 and z = 24, find z when x = 5 and y = 4.",r`z\propto xy`,80,r`z=80`,"k = 24/6 = 4; multiply by 20."),
 num("b12","15.3","When x = 2, y = 4 and z = 8, find z when x = 3 and y = 6.",r`z\propto\frac{x^2}{y}`,12,r`z=12`,"k = 8; substitute x² = 9 and y = 6."),
 mc("b13","15.3","Which expression must be constant when x and y are non-zero?",r`z\propto\frac{x^2}{y}`,[r`\frac{zx^2}{y}`,r`\frac{zy}{x^2}`,r`\frac{x^2y}{z}`,r`zxy`],1,r`\frac{zy}{x^2}`,"Rearrange z = kx²/y."),
 num("b14","15.3","If x increases by 20% and y decreases by 20%, find the signed percentage change in z.",r`z\propto xy`,-4,r`-4\%`,"The output multiplier is 1.2 × 0.8 = 0.96.",true),
 num("b15","15.4","Given y = 9 at x = 2 and y = 21 at x = 6, find h.",r`y=h+kx`,3,r`h=3`,"Subtract the equations to get k = 3; then h = 9 − 6."),
 num("b16","15.4","Given y = 17 at x = 2 and y = 11 at x = 4, find y when x = 8.",r`y=h+\frac{k}{x}`,8,r`y=8`,"Subtract to obtain k = 24; h = 5. At x = 8, y = 5 + 3."),
 mc("b17","15.4","z partly varies directly as x and partly inversely as y. Which equation is correct?",r`a,b\ne0`,[r`z=\frac{ax}{y}`,r`z=a+bxy`,r`z=ax+\frac{b}{y}`,r`z=\frac{a}{x}+by`],2,r`z=ax+\frac{b}{y}`,"Add the two terms, each with its own constant."),
 num("b18","15.4","A machine's cost C is partly fixed and partly proportional to the number n of products. C = 70 for n = 5 and C = 100 for n = 10. Find C when n = 20.",r`C=h+kn`,160,r`C=160`,"Subtract: 30 = 5k, so k = 6 and h = 40. C = 40 + 6(20)."),
 mc("b19","15.4","Using the cost model given, can the total cost be exactly $101 if n must be an integer?",r`C=40+6n`,[r`\text{Yes}`,r`\text{No}`],1,r`\text{No}`,"n = 61/6, not an integer."),
];
