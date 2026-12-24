// позволяет node понимать import map игры
import {registerHooks} from 'node:module'; const B=new URL('../lib/',import.meta.url).href;
registerHooks({resolve(s,c,n){ if(s==='three')return{url:B+'three.module.min.js',shortCircuit:true}; if(s==='rounded')return{url:B+'RoundedBoxGeometry.js',shortCircuit:true}; return n(s,c)}});
