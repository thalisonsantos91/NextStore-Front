import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopoComponent } from '../../topo/topo.component';

@Component({
  selector: 'app-mainlayout',
  standalone: true,
  imports: [
    RouterOutlet, 
    TopoComponent    
  ],
  templateUrl: './mainlayout.component.html',
  styleUrl: './mainlayout.component.scss'
})
export class MainlayoutComponent {

}
