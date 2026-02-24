import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BasicObservablesComponent } from './basic-observables/basic-observables.component';
import { OperatorsComponent } from './operators/operators.component';
import { SubjectsComponent } from './subjects/subjects.component';
import { HttpExamplesComponent } from './http-examples/http-examples.component';
import { AsyncExamplesComponent } from './async-examples/async-examples.component';

@Component({
  selector: 'app-rxjs',
  standalone: true,
  imports: [
    CommonModule, 
    BasicObservablesComponent, 
    OperatorsComponent, 
    SubjectsComponent, 
    HttpExamplesComponent, 
    AsyncExamplesComponent
  ],
  templateUrl: './rxjs.component.html',
  styleUrl: './rxjs.component.css'
})
export class RxjsComponent {
  activeTab = 'basic';

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}
