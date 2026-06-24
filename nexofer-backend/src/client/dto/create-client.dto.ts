import { IsNumber, IsString } from "class-validator";

export class CreateClientDto {

    @IsString()
    documentTypeId:string;

    @IsNumber()
    documentNumber: number;

    @IsString()
    firstName: string;

    @IsString()
    lastName: string;

    @IsString()
    email: string;

    @IsNumber()
    telephone: number;
}
