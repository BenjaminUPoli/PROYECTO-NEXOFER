import { IsInt, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductDto {

    @IsString()
    code:string;

    @IsString()
    name:string;

    @IsNumber()
    purchase_price:number;
    
    @IsNumber()
    sale_price:number;

    @IsInt()
    current_stock:number;

    @IsInt()
    minimum_stock:number;

    @IsString()
    @IsOptional()
    description?: string;
}
