export class Transportista{
    id= 0
    constructor(
        public nombre: string,
        public telefono: string,
        public cobertura: string[],
        public activo: boolean,
    ){}

    get textoCoberturas(): string {
        return this.cobertura.join(", ")
    }

    static fromJson(transportistaJson: any): Transportista{
        const transportista= new Transportista(
            transportistaJson.nombre,
            transportistaJson.telefono,
            transportistaJson.cobertura,
            transportistaJson.activo,
        )
        transportista.id= transportistaJson.id
        return transportista
    }
}