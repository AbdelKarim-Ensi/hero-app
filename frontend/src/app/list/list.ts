import { ChangeDetectorRef, Component } from '@angular/core';
import { Share } from '../service/share';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  heros:any=[]

  constructor(private _data:Share,private cdr:ChangeDetectorRef){}

  ngOnInit() : void{
    this.loadhero()
  }
  loadhero(){
    this._data.all().subscribe({
      next: (res)=>{
        console.log("RESPONSE BACKEND =", res);
        console.log("TYPE =", typeof res);
        console.log("IS ARRAY =", Array.isArray(res));
        this.heros=res
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
  deletehero(id:any){
    this._data.supprimer(id).subscribe({
      next: (res)=>{
        
        this.loadhero()
 
      },
      error:(err)=>{
        console.log(err) 
      }
    })
}

  

}
