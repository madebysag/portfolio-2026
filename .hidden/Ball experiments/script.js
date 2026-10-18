/**
 * A good practice. The physics is not accurate but I learnt a lot.
 * Features they may be added later;
 * // All balls should collide with each other
 * // Balls should not enter eac other 
 * // Balls should bounce of when they collide
 * 
 */



/**
 * Classes
 */

class Vector2 {
    constructor(x, y) {
        this.x = x;
        this.y = y;        
    }

    add(vec) {
        return new Vector2(this.x + vec.x, this.y + vec.y)
    }
    
    subtract(vec) {
        return new Vector2(this.x - vec.x, this.y - vec.y)
    }

    multiply(n) {
        return new Vector2(this.x *n, this.y * n)
    }

    magnitude() {
        return Math.hypot(this.x, this.y)
    }
}

class Ball {
    constructor(x, y, radius = 50) {
        this.pos = new Vector2(x, y)
        this.radius = radius
        this.control = false

    }

    update(time) {
        // this.x += Math.cos(time * 0.1) * 5
        // this.y += Math.sin(time * 0.1) * 5
        // this.radius += Math.sin(time) * 0.1
        
    }

    distance(vec) {
        const dx = this.pos.x - vec.x;
        const dy = this.pos.y - vec.y;
        return Math.hypot(dy, dx)
    }

    draw(ctx) {
        ctx.save()
        ctx.beginPath()
        ctx.translate(this.pos.x, this.pos.y)
        ctx.arc(0, 0, this.radius, 0, Math.PI * 3)
        // ctx.fill()
        ctx.stroke()
        ctx.restore()
        
    }

    static hitBall (ball, vec) {
        return ball.distance(vec) <= (ball.radius + 10) ? true : false;
    }
}


// Get Canvas element and context
const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

// Set the canvas size 
const [width, height] = [512 , 512]
ctx.canvas.width = width
ctx.canvas.height = height


const balls = []
for (let i = 0; i < 7; i++) {
    const ball = new Ball(
        randomRange(50, 470),  
        randomRange(50, 470), 
        randomRange(10, 50)
    )

    balls.push(ball)
    
}


/**
 * Events
 */
const handlePointerMove = e => {
    const newPosition = new Vector2(e.offsetX, e.offsetY) 

    const currentBall = balls.filter(ball => ball.control ?? ball)[0]
        
    currentBall.pos = newPosition


    for (let i = 0; i < balls.length; i++) {
        const ball = balls[i];
        
        if (ball == currentBall) continue;

        if (currentBall.distance(ball.pos) <= (currentBall.radius + ball.radius)) {
            let [x, y] = [1, 1]
            if (ball.pos.y < currentBall.pos.y) {
                y = -1
            }
            if (ball.pos.x < currentBall.pos.x) {
                x = -1
            }
            if (ball.pos.x == currentBall.pos.x) {
                x = 0
            }
            if (ball.pos.y == currentBall.pos.y) {
                y = 0
            }
            ball.pos = ball.pos.add(new Vector2(x, y)) 
        }
    }   
}

canvas.addEventListener("pointerdown", e => {

    balls.forEach( ball => {

        // Reset all controls
        ball.control = false;

        if (Ball.hitBall(ball,new Vector2(e.offsetX, e.offsetY))) {

            ball.control = true;
            canvas.addEventListener("pointermove", handlePointerMove)
        }
    })
    
})

canvas.addEventListener("pointerup", e => {
        canvas.removeEventListener("pointermove", handlePointerMove)
})


/**
 * Animate 
 */
let time = window.performance.now()
let frame = 16
const animate = () => {
	const currentTime = window.performance.now();
	const deltaTime = currentTime - time;
	time = currentTime;
    frame += deltaTime * 0.001

    //  clear canvas
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = "rgb(248, 199, 126)"
    ctx.fillRect(0, 0, width, height)
    ctx.fillStyle = "rgb(53, 52, 52)"

    // Animation goes in here
    balls.forEach(ball => {
        ball.draw(ctx)
        // ball.update(frame)
    })
    
	//	Request next Frame
	window.requestAnimationFrame(animate)
}

animate()

/**
 * Util functions
 */
function randomRange(min, max) {
    return Math.random() * (max - min) + min;
}


