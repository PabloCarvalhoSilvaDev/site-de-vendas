import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-administradores',
  imports: [TableModule],
  templateUrl: './administradores.html',
  styleUrl: './administradores.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Administradores {}
