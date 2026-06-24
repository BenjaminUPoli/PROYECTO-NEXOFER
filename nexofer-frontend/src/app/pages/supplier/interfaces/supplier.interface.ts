import { Base } from "src/shared/interfaces/base.interface";

export interface SupplierInterface extends Base {
    nit:            string;
    company_name:   string;
    contact_name:   string;
    email:          string;
    telephone:      string;
    addres:         string;
}

export interface SupplierResponse{
    nit:            string;
    company_name:   string;
    contact_name:   string;
    email:          string;
    telephone:      string;
    addres:         string;
}