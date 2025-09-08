import { CommonModule } from '@angular/common'
import { Component } from '@angular/core'
import { MatInputModule } from '@angular/material/input'
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { MatFormFieldModule } from '@angular/material/form-field'

@Component({
    selector: 'app-home',
    imports: [CommonModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css'
})
export class HomeComponent {}
