import { Routes } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { List } from './list/list';
import { Ajout } from './ajout/ajout';
import { Update } from './update/update';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
    { path:"" , redirectTo :"list", pathMatch:"full"},

    { path:"list" , component :List},
    { path:"ajout" , component :Ajout},
    { path:"update" , component :Update},
    { path:"**" , component :Notfound},



];
