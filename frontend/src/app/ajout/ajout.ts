import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Share } from '../service/share';
import Swal from 'sweetalert2';
import { RedirectCommand, Route, Router } from '@angular/router';

@Component({
  selector: 'app-ajout',
  imports: [FormsModule],
  templateUrl: './ajout.html',
  styleUrl: './ajout.css',
})
export class Ajout {
  hero={
    name:"",
    power:0,
    image:""
  }
  constructor( private _data:Share, private  route:Router){}
  add(){
    this._data.create(this.hero).subscribe({
      next:(res)=>{
        Swal.fire({
            position: "center",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500});
            this.route.navigate(["/list"])
      
},
error:(err)=>{
        Swal.fire({
            position: "center",
            icon: "warning",
            title: "Your work has been failed",
            showConfirmButton: false,
            timer: 1500
        });
        
      }
    })

  }

}
