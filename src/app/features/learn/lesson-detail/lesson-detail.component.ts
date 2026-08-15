import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AccountingKnowledgeService } from '../../../core/services/accounting-knowledge.service';
import { ProgressService } from '../../../core/services/progress.service';
import { Lesson } from '../../../core/models/lesson.model';

@Component({
  selector: 'app-lesson-detail',
  templateUrl: './lesson-detail.component.html',
  styleUrls: ['./lesson-detail.component.scss'],
})
export class LessonDetailComponent implements OnInit {
  lesson: Lesson | null = null;
  isCompleted = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private knowledgeService: AccountingKnowledgeService,
    private progressService: ProgressService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'No lesson ID provided.';
      return;
    }
    const lesson = this.knowledgeService.getLessonById(id);
    if (!lesson) {
      this.error = 'Lesson not found.';
      return;
    }
    this.lesson = lesson;
    this.isCompleted = this.progressService.isLessonComplete(id);
  }

  markComplete(): void {
    if (this.lesson && !this.isCompleted) {
      this.progressService.markLessonComplete(this.lesson.id, this.lesson.title);
      this.isCompleted = true;
    }
  }

  goBack(): void {
    this.router.navigate(['/learn']);
  }
}
