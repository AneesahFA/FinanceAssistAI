import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef,
  AfterViewChecked,
} from '@angular/core';
import { Router } from '@angular/router';
import { AiAssistantService } from '../../core/services/ai-assistant.service';
import { ChatMessage } from '../../core/models/chat.model';
import { STARTER_PROMPTS } from '../../core/data/ai-knowledge.data';

@Component({
  selector: 'app-ai-assistant',
  templateUrl: './ai-assistant.component.html',
  styleUrls: ['./ai-assistant.component.scss'],
})
export class AiAssistantComponent implements OnInit, AfterViewChecked, OnDestroy {
  @ViewChild('messagesEnd') private messagesEnd!: ElementRef;
  @ViewChild('inputField') private inputField!: ElementRef<HTMLTextAreaElement>;

  messages: ChatMessage[] = [];
  inputText = '';
  isTyping = false;
  inputError = '';
  starterPrompts = STARTER_PROMPTS;
  showStarters = true;

  private shouldScroll = false;
  private scrollMode: 'bottom' | 'message' = 'bottom';

  readonly DISCLAIMER =
    'FinanceAssist AI is an educational learning assistant and should not replace professional accounting, auditing, tax, or financial advice.';

  constructor(
    private aiService: AiAssistantService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.addWelcomeMessage();
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      if (this.scrollMode === 'message') {
        this.scrollToLatestMessage();
      } else {
        this.scrollToBottom();
      }
      this.shouldScroll = false;
    }
  }

  ngOnDestroy(): void {}

  // ─── Input Handling ────────────────────────────────────────────────────────

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  sendMessage(overrideText?: string): void {
    const text = (overrideText ?? this.inputText).trim();
    this.inputError = '';

    if (!text) {
      this.inputError = 'Please enter a question before sending.';
      return;
    }
    if (text.length > 500) {
      this.inputError = 'Please keep your question under 500 characters.';
      return;
    }

    this.showStarters = false;
    this.addUserMessage(text);
    this.inputText = '';
    this.isTyping = true;
    this.scrollMode = 'bottom';   // scroll down to show typing indicator
    this.shouldScroll = true;

    // Simulate realistic typing delay (400–900ms)
    const delay = 400 + Math.random() * 500;
    setTimeout(() => {
      const response = this.aiService.processMessage(text);
      this.addAssistantMessage(response);
      this.isTyping = false;
      this.scrollMode = 'message'; // anchor to top of new response
      this.shouldScroll = true;
    }, delay);
  }

  useStarterPrompt(prompt: string): void {
    this.sendMessage(prompt);
  }

  useSuggestion(suggestion: string): void {
    this.sendMessage(suggestion);
  }

  // ─── Navigation ───────────────────────────────────────────────────────────

  goToLesson(lessonId: string): void {
    this.router.navigate(['/learn', lessonId]);
  }

  goToPractice(): void {
    this.router.navigate(['/practice']);
  }

  goToQuiz(): void {
    this.router.navigate(['/quiz']);
  }

  goToGlossary(): void {
    this.router.navigate(['/glossary']);
  }

  // ─── Conversation Management ───────────────────────────────────────────────

  clearConversation(): void {
    this.messages = [];
    this.showStarters = true;
    this.inputText = '';
    this.inputError = '';
    this.addWelcomeMessage();
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────

  private addWelcomeMessage(): void {
    const welcome: ChatMessage = {
      id: this.aiService.generateId(),
      role: 'assistant',
      content: `👋 Hi! I'm your **FinanceAssist AI Accounting Assistant**.

Ask me anything about accounting — in plain everyday language. No textbook-speak here.

Here are some things I'm great at:
• Explaining debits, credits, and journal entries
• Comparing concepts like **AP vs AR** or **accrual vs cash basis**
• Walking through examples step by step
• Recommending lessons and practice exercises

Not sure where to start? Pick a topic below and we'll dive in together! 🚀`,
      timestamp: new Date(),
      suggestions: [],
      relatedLessons: [],
      relatedTerms: [],
      showPracticeButton: false,
      showQuizButton: false,
    };
    this.messages.push(welcome);
    this.scrollMode = 'bottom';
    this.shouldScroll = true;
  }

  private addUserMessage(text: string): void {
    this.messages.push({
      id: this.aiService.generateId(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    });
  }

  private addAssistantMessage(
    response: Omit<ChatMessage, 'id' | 'role' | 'timestamp'>
  ): void {
    this.messages.push({
      id: this.aiService.generateId(),
      role: 'assistant',
      timestamp: new Date(),
      ...response,
    });
  }

  private scrollToBottom(): void {
    try {
      this.messagesEnd?.nativeElement?.scrollIntoView({ behavior: 'smooth' });
    } catch {}
  }

  /** Scroll so the top of the most recent assistant bubble is visible. */
  private scrollToLatestMessage(): void {
    try {
      const rows = document.querySelectorAll('.message-row.assistant-row');
      const last = rows[rows.length - 1] as HTMLElement | undefined;
      if (last) {
        last.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } catch {}
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  }

  formatContent(text: string): string {
    // Convert simple markdown-ish formatting to HTML
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  }

  confidenceLabel(score: number | undefined): string {
    if (score === undefined) return '';
    if (score >= 0.7) return 'High confidence';
    if (score >= 0.4) return 'Good match';
    if (score >= 0.15) return 'Partial match';
    return 'Low confidence';
  }

  confidenceClass(score: number | undefined): string {
    if (score === undefined) return '';
    if (score >= 0.7) return 'conf-high';
    if (score >= 0.4) return 'conf-medium';
    return 'conf-low';
  }
}
