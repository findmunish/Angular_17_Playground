import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OneWayBindingComponent } from './one-way-binding/one-way-binding.component';
import { TwoWayBindingComponent } from './two-way-binding/two-way-binding.component';

@Component({
  selector: 'app-binding',
  standalone: true,
  imports: [CommonModule, OneWayBindingComponent, TwoWayBindingComponent],
  templateUrl: './binding.component.html',
  styleUrl: './binding.component.css'
})
export class BindingComponent {
  activeTab = 'one-way';

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}
