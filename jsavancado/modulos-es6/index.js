//### Módulos ES6
//a) Crie dois arquivos JS, um que exporta uma função e outro que importa e usa essa função.

import { soma } from "./soma.js";

const total = soma(5, 10);
console.log(`A soma é: ${total}`);
