import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html'
})
export class TaskListComponent {
  @Input() tasks: any[] = [];

  getStatusColor(status: string) {
    switch (status) {
      case 'En attente':
        return 'border-yellow-400';
      case 'En cours':
        return 'border-blue-400';
      case 'Terminé':
        return 'border-green-400';
      default:
        return 'border-gray-400';
    }
  }
}
