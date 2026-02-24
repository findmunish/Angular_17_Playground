import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TextPipesComponent } from './built-in-pipes/text-pipes/text-pipes.component';
import { NumberCurrencyPipesComponent } from './built-in-pipes/number-currency-pipes/number-currency-pipes.component';
import { DateTimePipesComponent } from './built-in-pipes/date-time-pipes/date-time-pipes.component';
import { JsonPipeComponent } from './built-in-pipes/json-pipe/json-pipe.component';
import { AsyncPipeComponent } from './built-in-pipes/async-pipe/async-pipe.component';
import { ChainingPipesComponent } from './chaining-pipes/chaining-pipes.component';
import { PipeParametersComponent } from './pipe-parameters/pipe-parameters.component';
import { CustomPipesComponent } from './custom-pipes/custom-pipes.component';
import { PureImpurePipesComponent } from './pure-impure-pipes/pure-impure-pipes.component';
import { PipesBestPracticesComponent } from './pipes-best-practices/pipes-best-practices.component';

@Component({
  selector: 'app-pipes',
  standalone: true,
  imports: [
    CommonModule,
    TextPipesComponent,
    NumberCurrencyPipesComponent,
    DateTimePipesComponent,
    JsonPipeComponent,
    AsyncPipeComponent,
    ChainingPipesComponent,
    PipeParametersComponent,
    CustomPipesComponent,
    PureImpurePipesComponent,
    PipesBestPracticesComponent
  ],
  templateUrl: './pipes.component.html',
  styleUrl: './pipes.component.css'
})
export class PipesComponent {
  activeTab = 'builtin';
  activeBuiltInPipe = 'text';
  
  tabs = [
    { id: 'builtin', name: 'Built-in Pipes' },
    { id: 'chaining', name: 'Chaining Pipes' },
    { id: 'parameters', name: 'Pipe Parameters' },
    { id: 'custom', name: 'Custom Pipes' },
    { id: 'pure-impure', name: 'Pure & Impure Pipes' },
    { id: 'best-practices', name: 'Best Practices' }
  ];
  
  selectTab(tabId: string) {
    this.activeTab = tabId;
    if (tabId === 'builtin') {
      this.activeBuiltInPipe = 'text';
    }
  }
  
  selectBuiltInPipe(pipeType: string) {
    this.activeBuiltInPipe = pipeType;
  }
}
