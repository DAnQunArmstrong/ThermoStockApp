import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Part } from '../../models/part.model';
import { PartService } from '../../services/part';

@Component({
  selector: 'app-part-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './part-form.html',
  styleUrl: './part-form.css'
})
export class PartForm implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private partService = inject(PartService);

  isEditMode = signal(false);
  partId: number | null = null;
  errorMessage = signal('');

  part: Part = {
    sku: '',
    part_name: '',
    category: '',
    manufacturer: '',
    quantity_in_stock: 0,
    unit_price: 0,
    bin_location: '',
    specifications: '',
    last_restocked: new Date().toISOString().split('T')[0],
    needs_reorder: 0
  };

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.partId = Number(idParam);
      this.isEditMode.set(true);
      this.partService.getPartById(this.partId).subscribe({
        next: (data) => {
          this.part = {
            ...data,
            last_restocked: data.last_restocked ? String(data.last_restocked).split('T')[0] : ''
          };
        },
        error: () => this.errorMessage.set('Could not load part for editing.')
      });
    }
  }

  onSubmit(): void {
    this.part.needs_reorder = Number(this.part.needs_reorder);

    if (this.isEditMode() && this.partId) {
      this.partService.updatePart(this.partId, this.part).subscribe({
        next: () => this.router.navigate(['/parts']),
        error: () => this.errorMessage.set('Failed to update part.')
      });
    } else {
      this.partService.createPart(this.part).subscribe({
        next: () => this.router.navigate(['/parts']),
        error: () => this.errorMessage.set('Failed to create part.')
      });
    }
  }
}
