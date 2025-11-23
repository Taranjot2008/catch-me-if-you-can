import confetti from "canvas-confetti";

export default function Confetti() {
    const end = Date.now() + 2 * 1000 //3 seconds
    const colors = ["#98FF98", "#32CD32", "#50C878", "#39FF14", "#228B22", "#9FE2BF", "#7FFF00", "#98FB98"]

    const frame = () => {
        if (Date.now() > end) return

        confetti({
            particleCount: 2,
            angle: 60,
            spread: 55,
            startVelocity: 40,
            origin: {x: 0, y: 0.5},
            colors: colors
        })

        confetti({
            particleCount: 2,
            angle: 120,
            spread: 55,
            startVelocity: 40,
            origin: {x: 1, y: 0.5},
            colors: colors
        })

        requestAnimationFrame(frame)
    }

    frame()
}