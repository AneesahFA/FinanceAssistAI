import { Component, OnInit } from '@angular/core';
import { AccountingKnowledgeService } from '../../core/services/accounting-knowledge.service';
import { GlossaryTerm } from '../../core/models/glossary.model';

@Component({
  selector: 'app-glossary',
  templateUrl: './glossary.component.html',
  styleUrls: ['./glossary.component.scss'],
})
export class GlossaryComponent implements OnInit {
  allTerms: GlossaryTerm[] = [];
  filteredTerms: GlossaryTerm[] = [];
  searchQuery = '';
  selectedCategory = 'All';
  categories: string[] = [];

  constructor(private knowledgeService: AccountingKnowledgeService) {}

  ngOnInit(): void {
    this.allTerms = this.knowledgeService.getGlossaryTerms();
    this.filteredTerms = [...this.allTerms];
    const cats = Array.from(new Set(this.allTerms.map((t) => t.category)));
    this.categories = ['All', ...cats.sort()];
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  selectCategory(cat: string): void {
    this.selectedCategory = cat;
    this.applyFilters();
  }

  applyFilters(): void {
    let terms = this.knowledgeService.searchGlossary(this.searchQuery);
    if (this.selectedCategory !== 'All') {
      terms = terms.filter((t) => t.category === this.selectedCategory);
    }
    this.filteredTerms = terms;
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.applyFilters();
  }
}
