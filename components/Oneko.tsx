'use client';

import React, { useEffect, useState } from 'react';

// Centralize the sprite options
const variants = [
    ['classic', 'Classic'],
    ['tora', 'Tora'],
    ['maia', 'Maia (maia.crimew.gay)'],
    ['vaporwave', 'Vaporwave (nya.rest)'],
    ['none', 'None (Disable Neko)'],
];

const spriteSets: Record<string, number[][]> = {
    idle: [[-3, -3]],
    alert: [[-7, -3]],
    scratchSelf: [[-5, 0], [-6, 0], [-7, 0]],
    scratchWallN: [[0, 0], [0, -1]],
    scratchWallS: [[-7, -1], [-6, -2]],
    scratchWallE: [[-2, -2], [-2, -3]],
    scratchWallW: [[-4, 0], [-4, -1]],
    tired: [[-3, -2]],
    sleeping: [[-2, 0], [-2, -1]],
    N: [[-1, -2], [-1, -3]],
    NE: [[0, -2], [0, -3]],
    E: [[-3, 0], [-3, -1]],
    SE: [[-5, -1], [-5, -2]],
    S: [[-6, -3], [-7, -2]],
    SW: [[-5, -3], [-6, -1]],
    W: [[-4, -2], [-4, -3]],
    NW: [[-1, 0], [-1, -1]],
};

export default function Oneko() {
    const [showPicker, setShowPicker] = useState(false);
    const [variant, setVariantState] = useState('classic');
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);

        // Load variant from localStorage on mount
        try {
            const storedVariant = localStorage.getItem('oneko:variant');
            if (storedVariant) {
                // Handle both raw string and JSON stringified formats
                const parsed = storedVariant.startsWith('"') ? JSON.parse(storedVariant) : storedVariant;
                if (variants.some(v => v[0] === parsed)) {
                    setVariantState(parsed);
                }
            }
        } catch (e) {
            console.error(e);
        }

        // Listen for custom toggle event from the Navbar
        const handleToggle = () => setShowPicker(prev => !prev);
        window.addEventListener('toggle-oneko', handleToggle);
        return () => window.removeEventListener('toggle-oneko', handleToggle);
    }, []);

    const handleSetVariant = (newVariant: string) => {
        setVariantState(newVariant);
        localStorage.setItem('oneko:variant', JSON.stringify(newVariant));
        setShowPicker(false);
    };

    useEffect(() => {
        if (!isMounted) return;

        // Define oneko script variables
        let nekoEl = document.getElementById("oneko") as HTMLElement | null;
        if (!nekoEl) {
            nekoEl = document.createElement("div");
            nekoEl.id = "oneko";
            document.body.appendChild(nekoEl);
        }

        let nekoPosX = 32,
            nekoPosY = 32,
            mousePosX = 0,
            mousePosY = 0,
            frameCount = 0,
            idleTime = 0,
            idleAnimation: string | null = null,
            idleAnimationFrame = 0,
            grabbing = false,
            grabStop = true,
            nudge = false;
        const nekoSpeed = 10;

        if (variant === 'none') {
            if (nekoEl) {
                nekoEl.style.display = 'none';
            }
            return;
        } else if (nekoEl) {
            nekoEl.style.display = 'block';
        }
        nekoEl.style.width = "32px";
        nekoEl.style.height = "32px";
        nekoEl.style.position = "fixed";
        nekoEl.style.pointerEvents = "auto";
        nekoEl.style.cursor = "grab";
        nekoEl.style.imageRendering = "pixelated";
        nekoEl.style.zIndex = "999";
        nekoEl.style.backgroundImage = `url('https://raw.githubusercontent.com/kyrie25/spicetify-oneko/main/assets/oneko/oneko-${variant}.gif')`;

        function getSprite(name: string, frame: number) {
            return spriteSets[name][frame % spriteSets[name].length];
        }

        function setSprite(name: string, frame: number) {
            if (!nekoEl) return;
            const sprite = getSprite(name, frame);
            nekoEl.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
        }

        function resetIdleAnimation() {
            idleAnimation = null;
            idleAnimationFrame = 0;
        }

        function idle() {
            idleTime += 1;

            // every ~ 20 seconds
            if (idleTime > 10 && Math.floor(Math.random() * 200) === 0 && idleAnimation === null) {
                const availableIdleAnimations = ["sleeping", "scratchSelf"];
                if (nekoPosX < 32) availableIdleAnimations.push("scratchWallW");
                if (nekoPosY < 32) availableIdleAnimations.push("scratchWallN");
                if (nekoPosX > window.innerWidth - 32) availableIdleAnimations.push("scratchWallE");
                if (nekoPosY > window.innerHeight - 32) availableIdleAnimations.push("scratchWallS");
                idleAnimation = availableIdleAnimations[Math.floor(Math.random() * availableIdleAnimations.length)];
            }

            switch (idleAnimation) {
                case "sleeping":
                    if (idleAnimationFrame < 8 && nudge) {
                        setSprite("idle", 0);
                        break;
                    } else if (nudge) {
                        nudge = false;
                        resetIdleAnimation();
                    }
                    if (idleAnimationFrame < 8) {
                        setSprite("tired", 0);
                        break;
                    }
                    setSprite("sleeping", Math.floor(idleAnimationFrame / 4));
                    if (idleAnimationFrame > 192) {
                        resetIdleAnimation();
                    }
                    break;
                case "scratchWallN":
                case "scratchWallS":
                case "scratchWallE":
                case "scratchWallW":
                case "scratchSelf":
                    setSprite(idleAnimation, idleAnimationFrame);
                    if (idleAnimationFrame > 9) {
                        resetIdleAnimation();
                    }
                    break;
                default:
                    setSprite("idle", 0);
                    return;
            }
            idleAnimationFrame += 1;
        }

        function frame() {
            frameCount += 1;

            if (grabbing) {
                if (grabStop) setSprite("alert", 0);
                return;
            }

            const diffX = nekoPosX - mousePosX;
            const diffY = nekoPosY - mousePosY;
            const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

            if (distance < nekoSpeed || distance < 48) {
                idle();
                return;
            }

            idleAnimation = null;
            idleAnimationFrame = 0;

            if (idleTime > 1) {
                setSprite("alert", 0);
                idleTime = Math.min(idleTime, 7);
                idleTime -= 1;
                return;
            }

            let direction = "";
            direction = diffY / distance > 0.5 ? "N" : "";
            direction += diffY / distance < -0.5 ? "S" : "";
            direction += diffX / distance > 0.5 ? "W" : "";
            direction += diffX / distance < -0.5 ? "E" : "";
            setSprite(direction || "idle", frameCount);

            nekoPosX -= (diffX / distance) * nekoSpeed;
            nekoPosY -= (diffY / distance) * nekoSpeed;

            nekoPosX = Math.min(Math.max(16, nekoPosX), window.innerWidth - 16);
            nekoPosY = Math.min(Math.max(16, nekoPosY), window.innerHeight - 16);

            if (nekoEl && variant !== 'none') {
                nekoEl.style.left = `${nekoPosX - 16}px`;
                nekoEl.style.top = `${nekoPosY - 16}px`;
            }
        }

        // Mouse tracking
        const handleMouseMoveGlobal = (e: MouseEvent) => {
            mousePosX = e.clientX;
            mousePosY = e.clientY;
        };
        window.addEventListener("mousemove", handleMouseMoveGlobal);

        // Initial position to center
        if (nekoPosX === 32 && window.innerWidth) {
            nekoPosX = window.innerWidth / 2;
            nekoPosY = window.innerHeight / 2;
        }

        // Handle dragging
        let grabInterval: NodeJS.Timeout;
        const handleMouseDown = (e: Event) => {
            const mouseEvent = e as MouseEvent;
            if (mouseEvent.button !== 0) return;
            grabbing = true;
            if (nekoEl) nekoEl.style.cursor = "grabbing";
            let startX = mouseEvent.clientX;
            let startY = mouseEvent.clientY;
            let startNekoX = nekoPosX;
            let startNekoY = nekoPosY;

            const mousemoveDrag = (e: MouseEvent) => {
                const deltaX = e.clientX - startX;
                const deltaY = e.clientY - startY;
                const absDeltaX = Math.abs(deltaX);
                const absDeltaY = Math.abs(deltaY);

                if (absDeltaX > absDeltaY && absDeltaX > 10) {
                    setSprite(deltaX > 0 ? "scratchWallW" : "scratchWallE", frameCount);
                } else if (absDeltaY > absDeltaX && absDeltaY > 10) {
                    setSprite(deltaY > 0 ? "scratchWallN" : "scratchWallS", frameCount);
                }

                if (grabStop || absDeltaX > 10 || absDeltaY > 10 || Math.sqrt(deltaX ** 2 + deltaY ** 2) > 10) {
                    grabStop = false;
                    clearTimeout(grabInterval);
                    grabInterval = setTimeout(() => {
                        grabStop = true;
                        nudge = false;
                        startX = e.clientX;
                        startY = e.clientY;
                        startNekoX = nekoPosX;
                        startNekoY = nekoPosY;
                    }, 150);
                }

                nekoPosX = startNekoX + e.clientX - startX;
                nekoPosY = startNekoY + e.clientY - startY;
                if (nekoEl && variant !== 'none') {
                    nekoEl.style.left = `${nekoPosX - 16}px`;
                    nekoEl.style.top = `${nekoPosY - 16}px`;
                }
            };

            const mouseupDrag = () => {
                grabbing = false;
                nudge = true;
                if (nekoEl) nekoEl.style.cursor = "grab";
                resetIdleAnimation();
                window.removeEventListener("mousemove", mousemoveDrag);
                window.removeEventListener("mouseup", mouseupDrag);
            };

            window.addEventListener("mousemove", mousemoveDrag);
            window.addEventListener("mouseup", mouseupDrag);
        };

        nekoEl.addEventListener("mousedown", handleMouseDown);

        // Setup animation loop
        const frameInterval = setInterval(frame, 100);

        // Cleanup
        return () => {
            clearInterval(frameInterval);
            window.removeEventListener("mousemove", handleMouseMoveGlobal);
            if (nekoEl) {
                nekoEl.removeEventListener("mousedown", handleMouseDown);
                nekoEl.remove();
            }
        };
    }, [variant, isMounted]);

    if (!isMounted) return null;

    return (
        <>
            {showPicker && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
                    <div className="bg-surface-light dark:bg-surface-dark border-2 border-primary p-6 max-w-sm w-full pixel-corners">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white uppercase tracking-widest">
                                Choose Neko
                            </h3>
                            <button
                                onClick={() => setShowPicker(false)}
                                className="text-gray-500 hover:text-red-500 transition-colors"
                                aria-label="Close picker"
                            >
                                <i className="fa-solid fa-xmark text-xl"></i>
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            {variants.map(([vId, vName]) => {
                                const isSelected = variant === vId;
                                const spriteUrl = `https://raw.githubusercontent.com/kyrie25/spicetify-oneko/main/assets/oneko/oneko-${vId}.gif`;
                                return (
                                    <button
                                        key={vId}
                                        onClick={() => handleSetVariant(vId)}
                                        className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${isSelected
                                            ? 'bg-primary/20 border-2 border-primary shadow-[0_0_15px_rgba(251,191,36,0.3)]'
                                            : 'bg-black/10 dark:bg-white/5 border-2 border-transparent hover:bg-black/20 dark:hover:bg-white/10 hover:border-primary/50'
                                            }`}
                                        title={vName}
                                    >
                                        <div
                                            className="w-10 h-10 rendering-pixelated flex items-center justify-center text-gray-500 dark:text-gray-400"
                                            style={vId !== 'none' ? {
                                                backgroundImage: `url('${spriteUrl}')`,
                                                backgroundPosition: '-96px -96px', // idle frame position based on sprite array (-3, -3) * 32
                                                backgroundSize: '800%',
                                            } : {}}
                                        >
                                            {vId === 'none' && <i className="fa-solid fa-ban text-2xl"></i>}
                                        </div>
                                        <span className="text-[10px] font-mono font-bold text-gray-700 dark:text-gray-300 uppercase truncate w-full text-center">
                                            {vId}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
