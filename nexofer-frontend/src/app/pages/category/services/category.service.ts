import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { Categorie } from "src/shared/interfaces/base.interface";

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
    private apiUrl = `${environment.apiUrl}/category`;
    private http = inject(HttpClient);

    getCategory():Observable<Categorie[]>{
        return this.http.get<Categorie[]>(this.apiUrl);
    }

}
