import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { version } from '../../package.json';

@Component({
  selector: 'app-root',
  imports: [MatButton, MatCard],
  template: `
      <mat-card>
        <div class="title">
          <h1>Honiggläser</h1>
          <p class="author">aus Steutzer Hobby-Imkerei</p>
        </div>
        <p class="intro">Als leidenschaftliche Hobby-Imkerin pflege ich die Bienen mit viel Liebe und teile gern meinen selbstgemachten Honig mit dir. Dein Beitrag von <span class="price-badge">6 € pro Glas</span> unterstützt das kleine Projekt und hilft die Bienen zu versorgen. Als Dankeschön kannst du die entsprechende Anzahl Honiggläser mitnehmen.</p>
        <p class="usage-note">
          <span>Bitte gib im Verwendungszweck <strong>X Honiggläser</strong> an, damit ich weiß, wie viele Gläser du erworben hast.</span>
        </p>
        <div class="bee-drift">
          <div class="bee-bob">
            <img class="bee" src="biene.png" alt="Honiggläser" />
          </div>
        </div>
        <p class="thanks">Danke, dass du das regionale Hobby unterstützt!</p>
        <button mat-raised-button (click)="goToPayPal()">
          weiter zu PayPal
          <svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 16.6 13.2 12 8.6 7.4 10 6l6 6-6 6z"/></svg>
        </button>
        <p class="ps">PS: PayPal Zahlungsart => Für Freunde und Familie</p>
        <p class="version">Version: {{ appVersion }}</p>
      </mat-card>
  `,
  styles: `
    .title {
      text-align: center;

      .author {
        font-size: 0.9rem;
        font-weight: 500;
        color: var(--mat-sys-secondary);
        margin: 4px 0 8px 0;
      }
    }

    img {
      width: 100%;
    }

    mat-card {
      max-width: 400px;
      margin: 2rem auto;
      padding: 2rem;
      display: flex;
      flex-direction: column;
    }

    @media (max-width: 600px) {
      mat-card {
        margin: unset;
        width: 100vw;
        box-sizing: border-box;
        left: 50%;
        transform: translateX(-50%);
      }
    }

    h1 {
      font-size: 1.9rem;
      font-weight: 500;
      margin: 0;
      letter-spacing: -0.02em;
    }

    .intro {
      font-size: 0.95rem;
      line-height: 1.5;
      margin: 0.5rem 0;
    }

    .price-badge {
      display: inline-block;
      font-weight: 500;
      color: var(--mat-sys-on-primary-container);
      background-color: var(--mat-sys-primary-container);
      border-radius: 6px;
      padding: 0 6px;
    }

    .thanks {
      text-align: center;
      font-weight: 500;
      margin: 0 0 0.5rem;
    }

    button[mat-raised-button] {
      background-color: rgb(255, 196, 57);
      color: rgb(0, 0, 0);
      margin-top: 1rem;
      width: 100%;
    }

    .chevron {
      width: 18px;
      height: 18px;
      margin-left: 4px;
      margin-right: -4px;
      vertical-align: middle;
      fill: currentColor;
    }

    .bee-drift {
      width: 64px;
      margin: 1rem auto;
      animation: drift 16s ease-in-out infinite;
    }

    .bee-bob {
      animation: bob 2s ease-in-out infinite;
    }

    .bee {
      display: block;
      animation: flip 16s steps(1, end) infinite;
    }

    @keyframes drift {
      0%, 100% { transform: translateX(-100px); }
      50% { transform: translateX(100px); }
    }

    @keyframes bob {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    @keyframes flip {
      0% { transform: scaleX(1); }
      50% { transform: scaleX(-1); }
    }

    .usage-note {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      background-color: var(--mat-sys-background);
      border-radius: 12px;
      padding: 0.75rem 1rem;
      margin: 0.5rem 0;
      font-size: 0.9rem;
      box-shadow: var(--mat-sys-level1);
    }

    .ps {
      font-size: 0.8rem;
      color: #666;
      margin-top: 1rem;
      text-align: center;
      font-style: italic;
      margin-bottom: 0;
    }
    .version {
      font-size: 0.7rem;
      color: #999;
      margin-top: 1rem;
      text-align: center;
    }
  `
})
export class App {
  appVersion = version;

  goToPayPal() {
    window.location.href = 'https://www.paypal.me/scherke59';
  }
}
