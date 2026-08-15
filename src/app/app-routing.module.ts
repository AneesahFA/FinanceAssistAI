import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LearnComponent } from './features/learn/learn.component';
import { LessonDetailComponent } from './features/learn/lesson-detail/lesson-detail.component';
import { JournalPracticeComponent } from './features/journal-practice/journal-practice.component';
import { QuizComponent } from './features/quiz/quiz.component';
import { TransactionAnalyzerComponent } from './features/transaction-analyzer/transaction-analyzer.component';
import { GlossaryComponent } from './features/glossary/glossary.component';
import { ProgressComponent } from './features/progress/progress.component';
import { AiAssistantComponent } from './features/ai-assistant/ai-assistant.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'learn', component: LearnComponent },
  { path: 'learn/:id', component: LessonDetailComponent },
  { path: 'practice', component: JournalPracticeComponent },
  { path: 'quiz', component: QuizComponent },
  { path: 'analyzer', component: TransactionAnalyzerComponent },
  { path: 'glossary', component: GlossaryComponent },
  { path: 'progress', component: ProgressComponent },
  { path: 'ai-assistant', component: AiAssistantComponent },
  { path: '**', redirectTo: 'dashboard' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
