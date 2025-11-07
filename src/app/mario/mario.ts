import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MarioService } from '../mario.service';

@Component({
  selector: 'app-mario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mario.html',
  styleUrls: ['./mario.css']
})
export class MarioComponent implements OnInit {
  datos: any;

  constructor(private marioService: MarioService) {}

ngOnInit() {
  this.marioService.obtenerDatos().subscribe(data => {
    console.log('Datos recibidos:', data);
    this.datos = (data as any[])[0];
  });
}
}