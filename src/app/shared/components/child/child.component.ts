import { Component, Input, OnInit } from '@angular/core';
import { Iperson } from '../../models/persn';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.scss']
})
export class ChildComponent implements OnInit {
  @Input() getMessgeFromParent !: string
  @Input() getObjectFromParent ! :Iperson
  constructor() { }

  ngOnInit(): void {
  }

}
