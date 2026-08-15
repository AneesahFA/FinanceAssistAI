import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Shared
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';

// Features
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LearnComponent } from './features/learn/learn.component';
import { LessonDetailComponent } from './features/learn/lesson-detail/lesson-detail.component';
import { JournalPracticeComponent } from './features/journal-practice/journal-practice.component';
import { QuizComponent } from './features/quiz/quiz.component';
import { TransactionAnalyzerComponent } from './features/transaction-analyzer/transaction-analyzer.component';
import { GlossaryComponent } from './features/glossary/glossary.component';
import { ProgressComponent } from './features/progress/progress.component';
import { AiAssistantComponent } from './features/ai-assistant/ai-assistant.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    DashboardComponent,
    LearnComponent,
    LessonDetailComponent,
    JournalPracticeComponent,
    QuizComponent,
    TransactionAnalyzerComponent,
    GlossaryComponent,
    ProgressComponent,
    AiAssistantComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
