import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Part } from '../../models/part.model';
import { PartService } from '../../services/part';

@Component({
  selector: 'app-part-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './part-detail.html',
  styleUrl: './part-detail.css'
})
export class PartDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private partService = inject(PartService);

  part = signal<Part | null>(null);
  errorMessage = signal('');

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.partService.getPartById(id).subscribe({
        next: (data) => this.part.set(data),
        error: () => this.errorMessage.set('Part not found.')
      });
    }
  }

  onDelete(): void {
    const current = this.part();
    if (!current?.part_id) return;
    if (!confirm(`Delete "${current.part_name}"?`)) return;

    this.partService.deletePart(current.part_id).subscribe({
      next: () => this.router.navigate(['/parts']),
      error: () => this.errorMessage.set('Failed to delete part.')
    });
  }
}
