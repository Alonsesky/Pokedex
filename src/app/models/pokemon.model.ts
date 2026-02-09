export interface IPokemon {
  id : number;
  name: string;
  type: IType[];
  sprite: string; // Imagen del pokemon
  height: number;
  weight: number;
  abilities: string[];
  hiddenAbility?: string;
  stats: IStat[];
}

export interface IType{
  name:string;
}

export interface IStat{
  base_stat: number;
  name: string;
}

