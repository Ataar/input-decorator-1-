import { Component, OnInit } from '@angular/core';
import { Iperson } from '../../models/persn';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.scss']
})
export class ParentComponent implements OnInit {
  msgForChild : string = ' i am angular developer';

  person:Iperson = {
    fname: 'mateen',
    lname:'ataar',
    age:26,
    contact:7058804143
  }
  
  constructor() { }

  ngOnInit(): void {
  }

}
