import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Part } from '../../models/part.model';
import { PartService } from '../../services/part';

@Component({
  selector: 'app-part-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './part-list.html',
  styleUrl: './part-list.css'
})
export class PartList implements OnInit {
  private partService = inject(PartService);

  parts = signal<Part[]>([]);
  searchTerm = '';
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadParts();
  }

  loadParts(): void {
    this.partService.getParts(this.searchTerm).subscribe({
      next: (data) => {
        this.parts.set(data);
        this.errorMessage.set('');
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Could not load parts. Confirm ThermoStockAPI is running on port 5000.');
      }
    });
  }

  onSearch(): void {
    this.loadParts();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.loadParts();
  }

  deletePart(part: Part): void {
    if (!part.part_id) return;
    if (!confirm(`Delete "${part.part_name}" (${part.sku})?`)) return;

    this.partService.deletePart(part.part_id).subscribe({
      next: () => this.loadParts(),
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Failed to delete part.');
      }
    });
  }
}
