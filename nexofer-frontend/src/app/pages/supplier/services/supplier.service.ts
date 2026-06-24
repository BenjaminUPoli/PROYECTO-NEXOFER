import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { SupplierInterface, SupplierResponse } from "../interfaces/supplier.interface";
import { Observable } from "rxjs";
import { ResponseMessage } from "src/shared/interfaces/base.interface";

@Injectable({
  providedIn: 'root'
})
export class SupplierService {
  private apiUrl = `${environment.apiUrl}/supplier`;
  private http = inject(HttpClient);

  getSupplier():Observable<SupplierInterface[]>{
    return this.http.get<SupplierInterface[]>(this.apiUrl);
  }

  postSupplier(create:SupplierResponse):Observable<ResponseMessage>{
    return this.http.post<ResponseMessage>(`${this.apiUrl}`,create); 
  }

  updateSupplier(id:string ,update:SupplierResponse):Observable<ResponseMessage>{
    return this.http.patch<ResponseMessage>(`${this.apiUrl}/${id}`,update); 
  }

  deleteSupplier(id:string):Observable<ResponseMessage>{
    return this.http.delete<ResponseMessage>(`${this.apiUrl}/${id}`);
  }
}
