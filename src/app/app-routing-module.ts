import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Servers } from './servers/servers';

const routes: Routes = [{
  path: '',
  component: Servers
}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
