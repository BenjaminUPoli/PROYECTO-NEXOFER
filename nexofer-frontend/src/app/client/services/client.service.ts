import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ClientService {
    private apiUrl = `${environment.apiUrl}/client`;
    private http = inject(HttpClient);
}
