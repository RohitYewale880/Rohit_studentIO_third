import { Component, OnInit } from '@angular/core';
import { Istd } from 'src/app/modals/std';
import { SnakbarService } from 'src/app/service/snakbar.service';

@Component({
  selector: 'app-std-dash',
  templateUrl: './std-dash.component.html',
  styleUrls: ['./std-dash.component.scss']
})
export class StdDashComponent implements OnInit {

  editstdobj! :Istd
  stddata!:Istd[]
  constructor(
    private _snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    if(localStorage.getItem('stdArr')){
      this.stddata = JSON.parse(localStorage.getItem('stdArr') || '[]')
    }else{
      this.stddata = []
    }
  }

  Addstudent(std : Istd){
    this.stddata.push(std)
    localStorage.setItem('stdArr', JSON.stringify(this.stddata))
    this._snakbar.OpenSnakbar(`The student with id ${std.stdId} is Added successfully!!!`)
  }

  onRemove(id :string){
    let getindex = this.stddata.findIndex((ele) => ele.stdId === id)
    let std = this.stddata.splice(getindex, 1)
    localStorage.setItem('stdArr', JSON.stringify(this.stddata))
    this._snakbar.OpenSnakbar(`The student with id ${std[0].stdId} is Removed successfully!!!`)
  }

  geteditstd(std :Istd){
    this.editstdobj = std
  }

  onUpdatestd(std : Istd){
    let getindex = this.stddata.findIndex((ele) => ele.stdId === std.stdId)
    this.stddata[getindex] = std
    localStorage.setItem('stdArr', JSON.stringify(this.stddata))
    this._snakbar.OpenSnakbar(`The student with id ${std.stdId} is Updated successfully!!!`)
  }
}
