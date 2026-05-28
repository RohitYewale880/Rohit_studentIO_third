import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Istd } from 'src/app/modals/std';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-todo-table',
  templateUrl: './todo-table.component.html',
  styleUrls: ['./todo-table.component.scss']
})
export class TodoTableComponent implements OnInit {

  @Input()stdarr!:Array<Istd>
  @Output() emitremoveid : EventEmitter<string> = new EventEmitter<string>()
  @Output() emiteditstd : EventEmitter<Istd> = new EventEmitter<Istd>()
  constructor(
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackbyfun(index : number, item :Istd){
    return item.stdId
  }

  onremove(id : string){
    this.matdilog.open(GetconfirmComponent,{
      width:'500px',
      disableClose : true,
      data:`Are you sure do you want to remove this student whos id is ${id}`
    }).afterClosed().subscribe({
      next :res=>{
        if(res){
          this.emitremoveid.emit(id)
        }
      }
    })
  }

  onEdit(std :Istd){
    this.emiteditstd.emit(std)
  }
}
