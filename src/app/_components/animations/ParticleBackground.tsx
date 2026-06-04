'use client';
import React, { useEffect, useRef } from 'react';

const ParticleBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouse = useRef({ x: -1000, y: -1000 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];
        const particleCount = 180;

        class Particle {
            x!: number;
            y!: number;
            baseX!: number;
            baseY!: number;
            size!: number;
            angle!: number;
            velocity!: number;
            opacity!: number;
            color!: string;
            density!: number;

            constructor() {
                this.init(true);
            }

            init(initial = false) {
                const centerX = canvas!.width * 0.7;
                const centerY = canvas!.height * 0.5;

                if (initial) {
                    this.x = Math.random() * canvas!.width;
                    this.y = Math.random() * canvas!.height;
                } else {
                    this.x = centerX;
                    this.y = centerY;
                }

                this.baseX = this.x;
                this.baseY = this.y;
                this.size = Math.random() * 2 + 0.5;
                this.angle = Math.random() * Math.PI * 2;
                this.velocity = Math.random() * 0.8 + 0.1;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.density = (Math.random() * 30) + 1;

                const colors = ['#3B82F6', '#60A5FA', '#10B981', '#93C5FD'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }

            update() {
                // Movement from origin
                this.x += Math.cos(this.angle) * this.velocity;
                this.y += Math.sin(this.angle) * this.velocity;

                // Mouse interaction
                const dx = mouse.current.x - this.x;
                const dy = mouse.current.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const maxDistance = 150;
                const force = (maxDistance - distance) / maxDistance;
                const directionX = forceDirectionX * force * this.density;
                const directionY = forceDirectionY * force * this.density;

                if (distance < maxDistance) {
                    this.x -= directionX;
                    this.y -= directionY;
                }

                // Reset logic
                const centerX = canvas!.width * 0.7;
                const centerY = canvas!.height * 0.5;
                const distFromCenter = Math.sqrt(Math.pow(this.x - centerX, 2) + Math.pow(this.y - centerY, 2));

                if (distFromCenter > Math.max(canvas!.width, canvas!.height) * 0.8) {
                    this.init();
                }
            }

            draw() {
                if (!ctx) return;
                const centerX = canvas!.width * 0.7;
                const centerY = canvas!.height * 0.5;
                const dx = this.x - centerX;
                const dy = this.y - centerY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const fade = Math.max(0, 1 - (distance / (Math.max(canvas!.width, canvas!.height) * 0.8)));

                ctx.globalAlpha = this.opacity * fade;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const init = () => {
            if (!canvas) return;
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Subtle mouse glow
            const gradient = ctx.createRadialGradient(
                mouse.current.x, mouse.current.y, 0,
                mouse.current.x, mouse.current.y, 200
            );
            gradient.addColorStop(0, 'rgba(16, 185, 129, 0.05)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleMouseMove = (event: MouseEvent) => {
            mouse.current.x = event.x;
            mouse.current.y = event.y;
        };

        const handleResize = () => {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            init();
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleResize);
        handleResize();
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            style={{ opacity: 0.8 }}
        />
    );
};

export default ParticleBackground;
