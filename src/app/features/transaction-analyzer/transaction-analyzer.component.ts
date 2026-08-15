import { Component, OnInit } from '@angular/core';
import { AccountingKnowledgeService } from '../../core/services/accounting-knowledge.service';
import { TransactionGroup, Transaction } from '../../core/models/transaction.model';

interface GroupAnalysis {
  group: TransactionGroup;
  totalDebit: number;
  totalCredit: number;
  isBalanced: boolean;
  hasErrors: boolean;
  errorLines: Transaction[];
}

@Component({
  selector: 'app-transaction-analyzer',
  templateUrl: './transaction-analyzer.component.html',
  styleUrls: ['./transaction-analyzer.component.scss'],
})
export class TransactionAnalyzerComponent implements OnInit {
  analyses: GroupAnalysis[] = [];
  selectedGroupId: string | null = null;

  get selectedAnalysis(): GroupAnalysis | null {
    return this.analyses.find((a) => a.group.groupId === this.selectedGroupId) ?? null;
  }

  constructor(
    private knowledgeService: AccountingKnowledgeService
  ) {}

  ngOnInit(): void {
    const groups = this.knowledgeService.getTransactionGroups();
    this.analyses = groups.map((g) => this.analyzeGroup(g));
  }

  analyzeGroup(group: TransactionGroup): GroupAnalysis {
    const totalDebit = group.transactions.reduce((s, t) => s + (t.debit || 0), 0);
    const totalCredit = group.transactions.reduce((s, t) => s + (t.credit || 0), 0);
    const errorLines = group.transactions.filter((t) => t.hasError);
    return {
      group,
      totalDebit,
      totalCredit,
      isBalanced: Math.abs(totalDebit - totalCredit) < 0.001,
      hasErrors: errorLines.length > 0,
      errorLines,
    };
  }

  selectGroup(groupId: string): void {
    this.selectedGroupId = this.selectedGroupId === groupId ? null : groupId;
  }

  downloadCSV(): void {
    this.knowledgeService.downloadSampleCSV();
  }
}
