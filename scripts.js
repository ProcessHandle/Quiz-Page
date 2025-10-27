const QuestionCount = document.getElementById("QuestionCount")
const ScoreCount = document.getElementById("Score")
const QuestionNumber = document.getElementById("QuestionNumber")
const QuestionTitle = document.getElementById("Question")
const SubmitBtn = document.getElementById("SubmitBtn")
const RestartBtn = document.getElementById("RestartBtn")
const AnswersForm = document.getElementById("AnswersForm")
const LabA = document.getElementById("LabA")
const LabB = document.getElementById("LabB")
const LabC = document.getElementById("LabC")
const LabD = document.getElementById("LabD")

class Quiz {
    constructor(questions) {
        this.questions = [...questions]
        this.shuffle()
        this.curr = 0
        this.score = 0
        this.lockstate = false
        this.display()
    }

    shuffle() { // Randomize questions
        for (let i = this.questions.length - 1; i > 0; i--) {
            let rand = Math.floor(Math.random() * (i + 1))
                ;[this.questions[i], this.questions[rand]] = [this.questions[rand], this.questions[i]]
        }
    }

    getnext() { // Grab the next question
        if (this.curr >= this.questions.length) {
            QuestionTitle.textContent = `Quiz Complete! Score: ${this.score}/${this.questions.length}`
            QuestionNumber.textContent = ""
            QuestionCount.textContent = `${this.questions.length}/${this.questions.length}`
            AnswersForm.style.display = "none"
            SubmitBtn.style.display = "none"
            RestartBtn.style.display = "inline-block" // Show our reset button
            return // Return instead of updating our state
        }
        this.display(this.questions[this.curr])
    }

    check(input) {
        if (this.lockstate) return
        this.lockstate = true

        let cval = this.questions[this.curr].correct
        let clabel = document.querySelector(`input[ans="${cval}"]`).nextElementSibling
        let ulabel = input.nextElementSibling
        let msg = ""

        if (input.getAttribute("ans") === cval) {
            this.score++
            ulabel.style.color = "green"
            msg = "Correct!"
            ScoreCount.textContent = "Score: " + this.score
        } else {
            ulabel.style.color = "red"
            clabel.style.color = "green"
            msg = `Wrong! The correct answer was: ${clabel.textContent}`
        }

        QuestionTitle.textContent = msg

        setTimeout(() => {
            ulabel.style.color = ""
            clabel.style.color = ""
            this.curr++
            this.lockstate = false
            this.getnext()
        }, 2000)
    }


    display(q = this.questions[this.curr]) { // Update our DOM
        QuestionTitle.textContent = q.question
        QuestionNumber.textContent = `#${this.curr + 1}.`
        QuestionCount.textContent = `${this.curr + 1}/${this.questions.length}`

        LabA.textContent = q.answers.a
        LabB.textContent = q.answers.b
        LabC.textContent = q.answers.c
        LabD.textContent = q.answers.d

        document.querySelectorAll('input[name="answer"]').forEach(r => (r.checked = false)) // Reset slected
    }

    reset() { // Reset and clean up our DOM
        this.shuffle()
        this.curr = 0
        this.score = 0
        this.lockstate = false
        ScoreCount.textContent = "Score: 0"
        AnswersForm.style.display = "block"
        SubmitBtn.style.display = "inline-block"
        RestartBtn.style.display = "none" // Hide our restart button
        this.display()
    }
}

const cquestions = [
    {
        question: "What does HTML stand for?",
        answers: {
            a: "Hyper Text Markup Language",
            b: "Hyperlinks and Text Markup Language",
            c: "Home Tool Making Language",
            d: "How To Milk Lemons"
        },
        correct: "a"
    },
    {
        question: "What does JS stand for?",
        answers: {
            a: "Jaquan Shaquan",
            b: "JavaScript",
            c: "Jones Script",
            d: "Jupiter Script"
        },
        correct: "b"
    },
    {
        question: "What does CSS stand for?",
        answers: {
            a: "Cascading Style Sheets",
            b: "Colorful Style Setup",
            c: "Creative Sheet System",
            d: "Cool Style Setup"
        },
        correct: "a"
    },
    {
        question: "What does CPU stand for?",
        answers: {
            a: "Central Processing Unit",
            b: "Computer Potato Unit",
            c: "Crunchy Processing Unicorn",
            d: "Central Pizza Utility"
        },
        correct: "a"
    },
    {
        question: "What is Wi-Fi short for?",
        answers: {
            a: "Wireless Internet",
            b: "Why Fight",
            c: "Wiggly Fish",
            d: "Wireless Fighters"
        },
        correct: "a"
    },
    {
        question: "Which of these is NOT a programming language?",
        answers: {
            a: "Python",
            b: "C++",
            c: "BananaScript",
            d: "Java"
        },
        correct: "c"
    },
    {
        question: "What does GPU stand for?",
        answers: {
            a: "Graphics Processing Unit",
            b: "Green Potato Unit",
            c: "Giant Powerfu Unicorn",
            d: "Graphical Penguin Utility"
        },
        correct: "a"
    },
    {
        question: "Which company created the iPhone?",
        answers: {
            a: "Banana Inc",
            b: "Apple",
            c: "Pear Technologies",
            d: "Microsoft"
        },
        correct: "b"
    },
    {
        question: "What is the main purpose of a firewall?",
        answers: {
            a: "To block unwanted network traffic",
            b: "To keep your computer warm",
            c: "To roast virtual marshmallows",
            d: "To prevent office gossip from spreading"
        },
        correct: "a"
    },
    {
        question: "What does URL stand for?",
        answers: {
            a: "Uniform Resource Locator",
            b: "Universal Robot Language",
            c: "Unreal Rainbow Laser",
            d: "United Resource Link"
        },
        correct: "a"
    },
    {
        question: "What is the next AUT Update",
        answers: {
            a: "Goku Super",
            b: "Goku Z",
            c: "Goku Old Universe",
            d: "Holloween"
        },
        correct: "d"
    },
    {
        question: "What is Wolfy?",
        answers: {
            a: "Who?",
            b: "Wolfy",
            c: "Stupid",
            d: "67"
        },
        correct: "c"
    },
    {
        question: "What is the name of this site.",
        answers: {
            a: "Untitled Quiz Game",
            b: "Epic 67 Obby",
            c: "Wolfy's Domain Expansion",
            d: "Steve's Minecraft"
        },
        correct: "a"
    },
    {
        question: "Owem",
        answers: {
            a: "Owem",
            b: "Owin",
            c: "Owen",
            d: "Owinner"
        },
        correct: "a"
    },
    {
        question: "Do you like the Khaby Lame mechanism",
        answers: {
            a: "???",
            b: "What",
            c: "No",
            d: "Yes"
        },
        correct: "d"
    },
    {
        question: "6+7",
        answers: {
            a: "67",
            b: "No bro 🥀",
            c: "Owem",
            d: "13"
        },
        correct: "a"
    },
    {
        question: "Guess a number from 1-100",
        answers: {
            a: "25",
            b: "67",
            c: "21",
            d: "19"
        },
        correct: "c"
    },
    {
        question: "What is the Car Screaming Bandits name",
        answers: {
            a: "CALEB",
            b: "ETHAN",
            c: "Why do he scream",
            d: "Wolfy"
        },
        correct: "b"
    },
    {
        question: "My mommy said im special. Out of 5 gold stars how specal am i? :3",
        answers: {
            a: "5 gold stars",
            b: "like 6.7",
            c: "Long bus",
            d: "Short bus"
        },
        correct: "a"
    },
    {
        question: "Whos Mr C.",
        answers: {
            a: "Steve",
            b: "Mainul",
            c: "ETHAN",
            d: "Untiled Quiz Game 6.7 Deluxe Epic sigma Halloween special Edition only 67 dollars"
        },
        correct: "b"
    },
]

const quiz = new Quiz(cquestions)

SubmitBtn.onclick = () => {
    const selected = document.querySelector('input[name="answer"]:checked') // Check for selected btns

    if (!selected) {
        return // Do nothing
    }

    quiz.check(selected) // If selected run our check
}

RestartBtn.onclick = () => quiz.reset() // Reset the game
