import { Component } from '@angular/core';
import{ RouterLinkActive,RouterLink,RouterOutlet} from'@angular/router'
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLinkActive,RouterLink,RouterOutlet],
  templateUrl: './cliente.component.html',
  styleUrl: './cliente.component.css'
})
export class ClienteComponent {
 
}

