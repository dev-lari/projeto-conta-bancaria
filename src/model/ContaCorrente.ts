import { Conta } from "./Conta";

export class ContaCorrente extends Conta{
//atributos privados
private _limite: number;

//construtor: 
constructor(numero: number, agencia: number, tipo: number, titular: string, 
    saldo: number, limite: number, ) {
    super(numero, agencia, tipo, titular, saldo);
    this._limite = limite;
}

//métodos get e set: 
public get limite (){
    return this._limite;
}

public set limite (limite: number) {
    this._limite = limite;
}

//método específico: 
public sacar (valor: number) : boolean{
    if ((this.saldo + this._limite) < valor) {
        console.log("Saldo insuficiente!");
        return false;
    }

    this.saldo = this.saldo - valor;
    return true;
}

public visualizar(): void{
    super.visualizar();
    console.log("Limite: " + this._limite.toFixed(2));
}

}