import { Component } from '@angular/core';
import { NewTicketGenerationComponent } from './new-ticket-generation/new-ticket-generation.component';
import type { Ticket } from './tickets.model';
import { identifierName } from '@angular/compiler';
import { TicketComponent } from './ticket/ticket.component';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [NewTicketGenerationComponent, TicketComponent],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css',
})
export class TicketsComponent {
  tickets: Ticket[] = [];

  onAdd(ticket: { title: string; text: string }) {
    const ticketData: Ticket = {
      id: Math.random(),
      title: ticket.title,
      description: ticket.text,
      status: 'open',
    };
    this.tickets.push(ticketData);
  }

  onCloseTicket(id: number) {
    this.tickets = this.tickets.map((ticket) => {
      if (ticket.id === id) {
        return { ...ticket, status: 'closed' };
      }
      return ticket;
    });
  }
}
