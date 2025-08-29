import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, Inject, OnDestroy, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { trigger, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-hero',
  imports: [CommonModule,MatButtonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('1s ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
 export class HeroComponent implements OnInit, OnDestroy {
  leftCodeLines = [
    "const hello = 'world';",
    "function greet() {'{'}",
    "  console.log('Hello!');",
    "{'}'}",
  ];

  @ViewChild('typedText', { static: true }) typedText!: ElementRef<HTMLElement>;
  @ViewChild('bgCanvas', { static: true }) bgCanvas!: ElementRef<HTMLCanvasElement>;

  phrases = ['Java Backend Developer', 'Angular Enthusiast', 'ETL Engineer'];
  currentPhraseIndex = 0;
  currentCharIndex = 0;
  isDeleting = false;

  private ctx!: CanvasRenderingContext2D;
  private animationFrameId = 0;
  private particles: Particle[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startTypingEffect();
      this.setupCanvas();
      this.animate();
      window.addEventListener('resize', this.onResize);
    }
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      cancelAnimationFrame(this.animationFrameId);
      window.removeEventListener('resize', this.onResize);
    }
  }

  onResize = () => {
    this.setupCanvas();
  };

  startTypingEffect(): void {
    const el = this.typedText.nativeElement;
    const type = () => {
      const currentPhrase = this.phrases[this.currentPhraseIndex];

      if (this.isDeleting) {
        this.currentCharIndex--;
        el.textContent = currentPhrase.substring(0, this.currentCharIndex);
      } else {
        this.currentCharIndex++;
        el.textContent = currentPhrase.substring(0, this.currentCharIndex);
      }

      let delay = this.isDeleting ? 50 : 100;

      if (!this.isDeleting && this.currentCharIndex === currentPhrase.length) {
        delay = 1500;
        this.isDeleting = true;
      } else if (this.isDeleting && this.currentCharIndex === 0) {
        this.isDeleting = false;
        this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.phrases.length;
        delay = 500;
      }

      setTimeout(type, delay);
    };

    type();
  }

  setupCanvas(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const canvas = this.bgCanvas.nativeElement;

    // Resize canvas to fill hero-wrapper
    const heroWrapper = canvas.parentElement;
    const width = window.innerWidth;
    const height = heroWrapper ? heroWrapper.clientHeight : window.innerHeight * 0.6;

    canvas.width = width;
    canvas.height = height;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    this.ctx = canvas.getContext('2d')!;

    this.particles = [];
    for (let i = 0; i < 80; i++) {
      this.particles.push(new Particle(width, height));
    }
  }

  animate(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const canvas = this.bgCanvas.nativeElement;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    this.particles.forEach((p) => p.update(ctx, canvas.width, canvas.height));

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }
}

class Particle {
  x: number;
  y: number;
  radius: number;
  speedX: number;
  speedY: number;
  color: string;

  constructor(width: number, height: number) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.radius = Math.random() * 2 + 1;
    this.speedX = (Math.random() - 0.5) * 0.7;
    this.speedY = (Math.random() - 0.5) * 0.7;
    this.color = 'rgba(0, 0, 0, 0.3)';
  }

  update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > width) this.speedX = -this.speedX;
    if (this.y < 0 || this.y > height) this.speedY = -this.speedY;

    this.draw(ctx);
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;

    ctx.shadowColor = this.color;
    ctx.shadowBlur = 6;

    ctx.fill();

    ctx.shadowBlur = 0;
  }
}