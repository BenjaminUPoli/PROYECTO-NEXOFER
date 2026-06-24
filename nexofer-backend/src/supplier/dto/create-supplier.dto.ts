import { IsNumber, IsString } from "class-validator";

export class CreateSupplierDto {

    @IsNumber()
    nit:number;
    
    @IsString()
    company_name:string;
    
    @IsString()
    contact_name:string;

    @IsString()
    email:string;
    
    @IsNumber()
    telephone:number;
    
    @IsString()
    addres:string;
}
