export interface Part {
  part_id?: number;
  sku: string;
  part_name: string;
  category: string;
  manufacturer: string;
  quantity_in_stock: number;
  unit_price: number;
  bin_location: string;
  specifications: string;
  last_restocked: string;
  needs_reorder: number;
}
