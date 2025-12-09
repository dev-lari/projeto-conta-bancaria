import { Conta } from "./Conta";

export class ContaPoupanca extends Conta{
    //atributos privados: 
    private _aniversario: number;

    //construtor: 
    constructor(numero: number, agencia: number, tipo: number, 
        titular: string, saldo: number, aniversario: number){
        super(numero, agencia, tipo, titular, saldo)
        this._aniversario = aniversario;
        }

    //get e set: 
    public get aniversario(){
        return this._aniversario;
    }
    public set aniversario(aniversario: number){
        this._aniversario = aniversario;
    }

    //método especifico: 
    public visualizar(): void {
        super.visualizar();
        console.log("Dia do aniversário: " + this._aniversario);
    }

}