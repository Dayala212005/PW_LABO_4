# PW_LABO_4
Preguntas 
1.
¿Qué ocurre en cada caso presentado anteriormente con los operadores y porqué JS me permite esto?

const expresion1 = (3 + 7) * 10; // 100
const expresion2 = 3 + 7 * 10;   // 73
const expresion3 = 2 ** 3 ** 2;  // 512
Para esta parte se aprecia que JS posee prioridad de operaciones aritmeticas
Con parentesis como en la primera expresion, con la prioridad de las operaciones como en la segunda expresion y con la propiedad asociativa por la derecha como en la tercera expresion que se veria como 2**(3**2)
Esto ya que JS sigue reglas de precedencia y asociatividad de operadores, igual que matemáticas, excepto que la exponenciación es derecha a izquierda.

let inicio = +5;  // 5
const sumaYAsigna = ++inicio;   // 6
const asignaYSuma = inicio++;   // 6
const restaYAsigna = --inicio;  // 6 -> 5
const asignaYResta = inicio--;  // 5
console.log(inicio);            // 4

Para el primer caso incrementa inicio antes de usarlo y al final asigna el valor como 6
Para el segundo caso devuelve primero el valor y luego le incremeta
Lo mismo en el caso tres y cuatro pero con restas, en el tercero resta primero y devuelve despues, para el cuarto hace lo contrario, asigna y luego suma
Esto ya que JS distingue entre pre y post incremento/decremento porque a veces importa si usas el valor antes o después de modificarlo.

let x = 1;
let y = 2;
let z = 3;

x = y;   // x = 2
x += z;  // x = 2 + 3 = 5
x *= y;  // x = 5 * 2 = 10
x /= y;  // x = 10 / 2 = 5
x %= x;  // x = 5 % 5 = 0

Para este ultimo caso se aprecia los atajos donde se modifica la variable con el valor de la propia variable
+= suma su valor con el de otra varaible
-= resta su valor con el de otra variable
*= multiplica su valor con el de otra variable
/= divide su valor con el de otra variable
%= saca el modulo con el de otra varaible

2.
¿El comportamiento de los flujos de control es similar a otros lenguajes y ambientes de desarrollo?

Si, el comportamiento de los flujo de control como el if, switch, bucles como for y while, son iguales y no se diferencian de lenguajes como c++ o java