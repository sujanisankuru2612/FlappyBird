let move_speed = 3, gravity = 0.4;
let bird = document.querySelector('.bird');
let img = document.getElementById('bird-1');
let sound_point = new Audio('sounds effect_point.mp3');
let sound_die = new Audio('sounds effect_die.mp3');

let bird_props = bird.getBoundingClientRect();
let background = document.querySelector('.background').getBoundingClientRect();

let score_val = document.querySelector('.score_val');
let highscore_val = document.querySelector('.highscore_val');
let message = document.querySelector('.message');
let score_title = document.querySelector('.score_title');
let pause_button = document.getElementById('pause');
let resume_button = document.getElementById('resume');
let start_game_button = document.getElementById('start-game');
let bird_selection = document.querySelector('.bird-selection');

let game_state = 'Start';
let pause_state = false;
let selected_bird = '';

img.style.display = 'none';
message.classList.add('messageStyle');

// Load high score from local storage
let high_score = localStorage.getItem('highScore') || 0;
highscore_val.innerHTML = high_score;

const birds = [
    './yellowbird.jpeg-removebg-preview.png',
    './Bird.png',
    './peachbird-removebg-preview.png'
];

document.querySelectorAll('.selectable-bird').forEach((element, index) => {
    element.addEventListener('click', () => {
        document.querySelectorAll('.selectable-bird').forEach((el) => el.classList.remove('selected'));
        element.classList.add('selected');
        selected_bird = birds[index];
    });
});

start_game_button.addEventListener('click', () => {
    if (selected_bird) {
        img.src = selected_bird;
        bird_selection.style.display = 'none';
        message.style.display = 'block';
    } else {
        alert('Please select a bird to start the game!');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key == 'Enter' && game_state != 'Play') {
        document.querySelectorAll('.pipe_sprite').forEach((e) => {
            e.remove();
        });
        img.style.display = 'block';
        bird.style.top = '40vh';
        game_state = 'Play';
        message.innerHTML = '';
        score_title.innerHTML = 'Score : ';
        score_val.innerHTML = '0';
        message.classList.remove('messageStyle');
        play();
    }
});

pause_button.addEventListener('click', () => {
    pause_state = true;
    game_state = 'Pause';
    pause_button.style.display = 'none';
    resume_button.style.display = 'block';
});

resume_button.addEventListener('click', () => {
    pause_state = false;
    game_state = 'Play';
    pause_button.style.display = 'block';
    resume_button.style.display = 'none';
    play();
});

function play() {
    if (game_state == 'Play') {
        move();
        apply_gravity();
        create_pipe();
    }
}

function move() {
    if (game_state != 'Play') return;

    let pipe_sprite = document.querySelectorAll('.pipe_sprite');
    pipe_sprite.forEach((element) => {
        let pipe_sprite_props = element.getBoundingClientRect();
        bird_props = bird.getBoundingClientRect();

        if (pipe_sprite_props.right <= 0) {
            element.remove();
        } else {
            if (bird_props.left < pipe_sprite_props.left + pipe_sprite_props.width &&
                bird_props.left + bird_props.width > pipe_sprite_props.left &&
                bird_props.top < pipe_sprite_props.top + pipe_sprite_props.height &&
                bird_props.top + bird_props.height > pipe_sprite_props.top) {
                game_state = 'End';
                message.innerHTML = 'Game Over'.fontcolor('red') + '<br>Press Enter To Restart';
                message.classList.add('messageStyle');
                img.style.display = 'none';
                sound_die.play();
                updateHighScore();
                return;
            } else {
                if (pipe_sprite_props.right < bird_props.left && pipe_sprite_props.right + move_speed >= bird_props.left && element.increase_score == '1') {
                    score_val.innerHTML = parseInt(score_val.innerHTML) + 1;
                    sound_point.play();
                }
                element.style.left = pipe_sprite_props.left - move_speed + 'px';
            }
        }
    });
    requestAnimationFrame(move);
}

let bird_dy = 0;
function apply_gravity() {
    if (game_state != 'Play') return;
    bird_dy = bird_dy + gravity;
    document.addEventListener('keydown', (e) => {
        if (e.key == 'ArrowUp' || e.key == ' ') {
            bird_dy = -7.6;
        }
    });

    if (bird_props.top <= 0 || bird_props.bottom >= background.bottom) {
        game_state = 'End';
        message.style.left = '28vw';
        window.location.reload();
        message.classList.remove('messageStyle');
        updateHighScore();
        return;
    }
    bird.style.top = bird_props.top + bird_dy + 'px';
    bird_props = bird.getBoundingClientRect();
    requestAnimationFrame(apply_gravity);
}

let pipe_separation = 0;
let pipe_gap = 35;

function create_pipe() {
    if (game_state != 'Play') return;

    if (pipe_separation > 115) {
        pipe_separation = 0;

        let pipe_posi = Math.floor(Math.random() * 43) + 8;
        let pipe_sprite_inv = document.createElement('div');
        pipe_sprite_inv.className = 'pipe_sprite';
        pipe_sprite_inv.style.top = pipe_posi - 70 + 'vh';
        pipe_sprite_inv.style.left = '100vw';

        document.body.appendChild(pipe_sprite_inv);
        let pipe_sprite = document.createElement('div');
        pipe_sprite.className = 'pipe_sprite';
        pipe_sprite.style.top = pipe_posi + pipe_gap + 'vh';
        pipe_sprite.style.left = '100vw';
        pipe_sprite.increase_score = '1';

        document.body.appendChild(pipe_sprite);
    }
    pipe_separation++;
    requestAnimationFrame(create_pipe);
}

function updateHighScore() {
    let currentScore = parseInt(score_val.innerHTML);
    if (currentScore > high_score) {
        high_score = currentScore;
        localStorage.setItem('highScore', high_score);
        highscore_val.innerHTML = high_score;
    }
}
