import { Component, OnInit } from '@angular/core';
import { AccountingKnowledgeService } from '../../core/services/accounting-knowledge.service';
import { ProgressService } from '../../core/services/progress.service';
import { Lesson } from '../../core/models/lesson.model';

@Component({
  selector: 'app-learn',
  templateUrl: './learn.component.html',
  styleUrls: ['./learn.component.scss'],
})
export class LearnComponent implements OnInit {
  lessons: Lesson[] = [];
  completedLessons: string[] = [];

  categories: string[] = [];
  selectedCategory = 'All';

  get filteredLessons(): Lesson[] {
    if (this.selectedCategory === 'All') return this.lessons;
    return this.lessons.filter((l) => l.category === this.selectedCategory);
  }

  constructor(
    private knowledgeService: AccountingKnowledgeService,
    private progressService: ProgressService
  ) {}

  ngOnInit(): void {
    this.lessons = this.knowledgeService.getLessons();
    this.completedLessons = this.progressService.getProgress().completedLessons;
    const cats = Array.from(new Set(this.lessons.map((l) => l.category)));
    this.categories = ['All', ...cats];
  }

  isCompleted(lessonId: string): boolean {
    return this.completedLessons.includes(lessonId);
  }

  selectCategory(cat: string): void {
    this.selectedCategory = cat;
  }
}
