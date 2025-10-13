import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Client, Container } from '../../api/servermanagerclient';


@Component({
  selector: 'app-servers',
  standalone: false,
  templateUrl: './servers.html',
  styleUrls: ['./servers.css'],
})
export class Servers implements OnInit {
  //#region controllers
  client: Client; 
  //#endregion

  //#region local variables
  public containers: Container[] = [];
  //#endregion
  constructor(http: HttpClient) {
    this.client = new Client(http, 'https://localhost:7052');
  }

  ngOnInit() {
    this.client.list().subscribe({
      next: (res) => {
        console.log(res.result);
        if (res.status == 200) {
          this.containers = res.result;
        }
      },
    });
  }
}
