import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Alumno } from "../models/alumno.interface";


@Injectable({ providedIn: 'root' })
export class AlumnosService{
    private http = inject(HttpClient);
    private api = 'http://localhost:3000/alumnos';

    list(): Observable<Alumno[]> {
        return this.http.get<Alumno[]>(`${this.api}`);
    }


    get(id: number): Observable<Alumno>{
        return this.http.get<Alumno>(`${this.api}/${id}`)
    }

    create(data: Omit<Alumno, 'id'>): Observable<Alumno>{
        return this.http.post<Alumno>(this.api, data)
    }

    update(id: number, data: Partial<Alumno>): Observable<Alumno>{
        return this.http.put<Alumno>(`${this.api}/${id}`, data);
    }
    
    remove(id: number): Observable<void>{
        return this.http.delete<void>(`${this.api}/${id}`);
    }
}