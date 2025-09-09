import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopoComponent } from "../topo/topo.component";
import { RodapeComponent } from "../rodape/rodape.component";
import { HomeComponent } from "../home/home.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TopoComponent, RodapeComponent, HomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'template';
}
