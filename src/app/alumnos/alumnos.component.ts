import { NgFor, NgIf } from "@angular/common";
import { Component, inject, signal } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { AlumnosService } from "../services/alumnos.service";
import { Alumno } from "../models/alumno.interface";


@Component({
    selector: 'app-alumnos',
    standalone: true,
    imports: [NgFor, NgIf, FormsModule],
    template: `
        <h2>Gestion de Alumnos</h2>
        <form (submit)="guardar($event)" style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;" >
            <input placeholder="Nombres" [(ngModel)]="form.nombres" name="nombres" required>
            <input placeholder="Apellidos" [(ngModel)]="form.apellidos" name="apellidos" required>
            <input placeholder="Dni" [(ngModel)]="form.dni" name="dni" required>
            <input placeholder="Ejm: andre@gmail.com" [(ngModel)]="form.correo" name="correo" required>
            <input placeholder="Telefono" [(ngModel)]="form.telefono" name="telefono" required>
            <input placeholder="Fecha Nacimiento" [(ngModel)]="form.fecha_nacimiento" name="fecha_nacimiento" required>
            <input placeholder="Direccion" [(ngModel)]="form.direccion" name="direccion" >
            <button type="submit">Guardar</button>
            <button type="button" (click)="cancelar()">Cancelar</button>
        </form>
        <ul style="font-size: 1.3em;">
            <li *ngFor="let alum of alumnos()">
                <strong>{{ alum.id }}</strong> - {{alum.nombres.toUpperCase()}} {{alum.apellidos.toUpperCase()}} {{alum.dni}} {{alum.correo}} {{alum.telefono}} {{alum.fecha_nacimiento}} {{alum.direccion}}
                <button (click)="editar(alum)"> Editar </button>
                <button (click)="borrar(alum.id)"> Eliminar </button>
            </li>
        </ul>
    `,

})

export class AlumnosComponent {
    private api = inject(AlumnosService);
    alumnos = signal<Alumno[]>([]);

    form: any = {
        id: null,
        nombres: '',
        apellidos: '',
        dni: 0,
        correo: '',
        telefono: 0,
        fecha_nacimiento: 0,
        direccion: ''
    };

    constructor() {
        this.cargar();
    }

    cargar() {
        this.api.list().subscribe((o: Alumno[]) => this.alumnos.set(o));
    }

    editar(alum: Alumno) {
        this.form = {
            ...alum
        };
    }

    cancelar() {
        this.form = {
            id: null,
            nombres: '',
            apellidos: '',
            dni: 0,
            correo: '',
            telefono: 0,
            fecha_nacimiento: 0,
            direccion: ''
        };
    }

    guardar(eve: Event) {
        eve.preventDefault();

        const { id, ...resto } = this.form;

        const op = id
            ? this.api.update(id, resto)
            : this.api.create(resto);
        op.subscribe(() => {
            this.cancelar();
            this.cargar();
        });
        console.log("Metodo Guardar llamado.");
    }

    borrar(id: number) {
        this.api.remove(id).subscribe(() => this.cargar());
    }

}