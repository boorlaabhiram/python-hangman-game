export const PYTHON_CODE = `"""
Python Console Hangman Game
---------------------------
A text-based Hangman game built using pure Python standard library.
Features random word selection, input validation, duplicate guess detection,
and replay capability.

PEP 8 Compliant | Standard Library Only
"""

import random

# Predefined list of exactly 5 words (Requirement 3)
WORDS = ["APPLE", "BANANA", "CHERRY", "ORANGE", "GRAPES"]

# Maximum allowed incorrect attempts
MAX_ATTEMPTS = 6


def choose_word() -> str:
    """Randomly selects and returns a word from the predefined word list."""
    return random.choice(WORDS)


def display_word(word: str, correct_letters: set) -> str:
    """
    Returns a string representation of the hidden word with underscores
    for unguessed letters and spaces between characters.
    """
    displayed = []
    for letter in word:
        if letter in correct_letters:
            displayed.append(letter)
        else:
            displayed.append("_")
    return " ".join(displayed)


def get_guess(guessed_letters: set) -> str:
    """
    Prompts the user for a single alphabetic letter input.
    Validates input: prevents empty entries, multi-character strings,
    numbers, symbols, spaces, and duplicate guesses.
    """
    while True:
        user_input = input("Enter a letter: ").strip().upper()

        # Check for empty input or length greater than 1
        if len(user_input) != 1:
            print("⚠️  Invalid input! Please enter exactly one character.\\n")
            continue

        # Check if character is an alphabetic letter
        if not user_input.isalpha():
            print("⚠️  Invalid input! Please enter an alphabetic letter (A-Z).\\n")
            continue

        # Check if letter has already been guessed
        if user_input in guessed_letters:
            print(f"⚠️  You already guessed '{user_input}'. Try a different letter!\\n")
            continue

        return user_input


def play_game() -> None:
    """
    Main game logic loop for a single round of Hangman.
    Tracks secret word, correct guesses, wrong guesses, and remaining attempts.
    """
    secret_word = choose_word()
    correct_letters = set()
    wrong_letters = set()
    remaining_attempts = MAX_ATTEMPTS

    print("\\n==========================================")
    print("        PYTHON HANGMAN GAME")
    print("==========================================")
    print("\\nGuess the hidden word!\\n")

    while remaining_attempts > 0:
        # Display current game status
        hidden_display = display_word(secret_word, correct_letters)
        wrong_display = ", ".join(sorted(wrong_letters)) if wrong_letters else "None"

        print(f"Word: {hidden_display}")
        print(f"Wrong Letters: {wrong_display}")
        print(f"Remaining Attempts: {remaining_attempts}\\n")

        # Check win condition
        secret_word_letters = set(secret_word)
        if secret_word_letters.issubset(correct_letters):
            print("🎉 Congratulations!")
            print(f"You guessed the word: {secret_word}\\n")
            return

        # Get a valid guess from player
        all_guessed = correct_letters.union(wrong_letters)
        guessed_letter = get_guess(all_guessed)

        # Evaluate the guess
        if guessed_letter in secret_word_letters:
            correct_letters.add(guessed_letter)
            print(f"✅ Good guess! '{guessed_letter}' is in the word.\\n")

            # Check if this guess completes the word
            if secret_word_letters.issubset(correct_letters):
                hidden_display = display_word(secret_word, correct_letters)
                print(f"Word: {hidden_display}\\n")
                print("🎉 Congratulations!")
                print(f"You guessed the word: {secret_word}\\n")
                return
        else:
            wrong_letters.add(guessed_letter)
            remaining_attempts -= 1
            print(f"❌ Wrong guess! '{guessed_letter}' is not in the word.\\n")

    # If all attempts are exhausted
    print("❌ Game Over!")
    print(f"The correct word was: {secret_word}\\n")


def play_again() -> bool:
    """
    Prompts the player if they want to play another game round.
    Validates input (Y/N) and returns True for Yes, False for No.
    """
    while True:
        choice = input("Play Again? (Y/N): ").strip().upper()
        if choice in ("Y", "YES"):
            return True
        elif choice in ("N", "NO"):
            return False
        else:
            print("⚠️  Invalid response! Please enter 'Y' for Yes or 'N' for No.\\n")


def main() -> None:
    """
    Program entry point. Executes game loop and handles replay requests.
    """
    while True:
        play_game()
        if not play_again():
            print("\\nThanks for playing Python Hangman! Goodbye! 👋")
            break


if __name__ == "__main__":
    main()
`;

export interface FunctionDoc {
  name: string;
  signature: string;
  purpose: string;
  keyConcepts: string[];
  explanation: string;
}

export const FUNCTIONS_EXPLANATION: FunctionDoc[] = [
  {
    name: "choose_word()",
    signature: "choose_word() -> str",
    purpose: "Randomly selects one word from the predefined 5-word list.",
    keyConcepts: ["random.choice()", "Module imports", "List indexing"],
    explanation: "Utilizes Python's built-in `random.choice()` function to pick an item with uniform probability from `WORDS = ['APPLE', 'BANANA', 'CHERRY', 'ORANGE', 'GRAPES']`. Returns the chosen uppercase string.",
  },
  {
    name: "display_word()",
    signature: "display_word(word: str, correct_letters: set) -> str",
    purpose: "Constructs the masked word string with guessed letters revealed and unguessed positions shown as underscores.",
    keyConcepts: ["List comprehension / loop", "Membership testing (in)", "str.join()"],
    explanation: "Iterates through each character in `word`. If the letter exists in `correct_letters`, it is kept; otherwise, `_` is inserted. Finally, `\" \".join(...)` joins characters with spaces for a clear visual representation like `A P _ L E`.",
  },
  {
    name: "get_guess()",
    signature: "get_guess(guessed_letters: set) -> str",
    purpose: "Captures and validates user input, guaranteeing single alphabetic non-duplicate characters.",
    keyConcepts: ["while True validation loop", "str.strip()", "str.upper()", "str.isalpha()", "set lookup"],
    explanation: "Repeatedly prompts the user with `input()` until valid input is received. It normalizes input by stripping whitespace and converting to uppercase. Performs 3 guard checks: length == 1, isalpha(), and not already in `guessed_letters`.",
  },
  {
    name: "play_game()",
    signature: "play_game() -> None",
    purpose: "Orchestrates the state for a single round of Hangman.",
    keyConcepts: ["State management", "Set operations (issubset, union)", "Attempts counter", "Control flow"],
    explanation: "Initializes game variables (`secret_word`, `correct_letters`, `wrong_letters`, `remaining_attempts = 6`). Executes a `while remaining_attempts > 0` loop, rendering current status, capturing guesses, updating state sets, and evaluating Win/Loss conditions.",
  },
  {
    name: "play_again()",
    signature: "play_again() -> bool",
    purpose: "Asks the user if they wish to start a new round without exiting the Python process.",
    keyConcepts: ["Input normalization", "Boolean return values", "Error trapping"],
    explanation: "Prompts `Play Again? (Y/N): `. Strips and converts input to uppercase. Accepts 'Y' / 'YES' (returns True) or 'N' / 'NO' (returns False). Displays an error prompt for invalid responses.",
  },
];

export const COMPLEXITY_ANALYSIS = {
  timeComplexity: [
    {
      operation: "Word Selection (choose_word)",
      complexity: "O(1)",
      explanation: "Random selection from a fixed list of 5 elements takes constant time.",
    },
    {
      operation: "Display Word Generation (display_word)",
      complexity: "O(N)",
      explanation: "Where N is word length (max 10 chars). Iterates over characters in secret_word. Set lookup 'letter in correct_letters' is O(1) average time.",
    },
    {
      operation: "User Input Validation (get_guess)",
      complexity: "O(1)",
      explanation: "String trimming, length check, and set lookup in guessed_letters (max size 26) run in constant time.",
    },
    {
      operation: "Single Guess Processing",
      complexity: "O(N)",
      explanation: "Includes set operation `secret_word_letters.issubset(correct_letters)` and calling `display_word()`, both proportional to secret word length N.",
    },
    {
      operation: "Overall Round Complexity",
      complexity: "O(K × N)",
      explanation: "Where K is the maximum guesses (6 wrong + unique correct letters ≤ 26) and N is word length. Since both K and N are small bounded constants, the runtime is practically O(1).",
    },
  ],
  spaceComplexity: [
    {
      dataStructure: "Predefined Word List (WORDS)",
      complexity: "O(1)",
      explanation: "Fixed array of 5 short strings, requiring minimal static memory.",
    },
    {
      dataStructure: "Sets (correct_letters, wrong_letters)",
      complexity: "O(U)",
      explanation: "Where U is the number of unique letters in the English alphabet (at most 26 entries).",
    },
    {
      dataStructure: "Displayed Word List (display_word)",
      complexity: "O(N)",
      explanation: "Temporary list created during rendering of length equal to secret word length N.",
    },
    {
      dataStructure: "Overall Auxiliary Space",
      complexity: "O(N)",
      explanation: "Memory consumption is strictly bounded by the secret word length N and alphabet size 26, yielding extremely lightweight memory usage (~O(1) in practice).",
    },
  ],
};

export const SAMPLE_RUNS = {
  winningRun: `==========================================
        PYTHON HANGMAN GAME
==========================================

Guess the hidden word!

Word: _ _ _ _ _
Wrong Letters: None
Remaining Attempts: 6

Enter a letter: A
✅ Good guess! 'A' is in the word.

Word: A _ _ _ _
Wrong Letters: None
Remaining Attempts: 6

Enter a letter: P
✅ Good guess! 'P' is in the word.

Word: A P P _ _
Wrong Letters: None
Remaining Attempts: 6

Enter a letter: L
✅ Good guess! 'L' is in the word.

Word: A P P L _
Wrong Letters: None
Remaining Attempts: 6

Enter a letter: E
✅ Good guess! 'E' is in the word.

Word: A P P L E

🎉 Congratulations!
You guessed the word: APPLE

Play Again? (Y/N): N

Thanks for playing Python Hangman! Goodbye! 👋`,

  losingRun: `==========================================
        PYTHON HANGMAN GAME
==========================================

Guess the hidden word!

Word: _ _ _ _ _
Wrong Letters: None
Remaining Attempts: 6

Enter a letter: Z
❌ Wrong guess! 'Z' is not in the word.

Word: _ _ _ _ _
Wrong Letters: Z
Remaining Attempts: 5

Enter a letter: X
❌ Wrong guess! 'X' is not in the word.

Word: _ _ _ _ _
Wrong Letters: X, Z
Remaining Attempts: 4

Enter a letter: Q
❌ Wrong guess! 'Q' is not in the word.

Word: _ _ _ _ _
Wrong Letters: Q, X, Z
Remaining Attempts: 3

Enter a letter: M
❌ Wrong guess! 'M' is not in the word.

Word: _ _ _ _ _
Wrong Letters: M, Q, X, Z
Remaining Attempts: 2

Enter a letter: W
❌ Wrong guess! 'W' is not in the word.

Word: _ _ _ _ _
Wrong Letters: M, Q, W, X, Z
Remaining Attempts: 1

Enter a letter: V
❌ Wrong guess! 'V' is not in the word.

❌ Game Over!
The correct word was: APPLE

Play Again? (Y/N): N

Thanks for playing Python Hangman! Goodbye! 👋`,
};

export interface InterviewQuestion {
  id: number;
  question: string;
  category: "Python Concepts" | "Data Structures" | "Algorithms" | "Input & Validation";
  answer: string;
  codeSnippet?: string;
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 1,
    question: "Why use Python 'set' instead of 'list' for storing correct and wrong letters?",
    category: "Data Structures",
    answer: "In Python, set lookups (`x in my_set`) run in O(1) average time complexity because sets use hash tables. In contrast, checking membership in a list (`x in my_list`) takes O(N) linear time. Additionally, sets automatically enforce uniqueness, making it impossible to store duplicate guesses.",
    codeSnippet: `# Set lookup - O(1)
correct_letters = set()
if guess in correct_letters:
    pass

# Set automatically prevents duplicates
correct_letters.add('A')
correct_letters.add('A')  # set is still {'A'}`,
  },
  {
    id: 2,
    question: "How does input validation prevent invalid character types and duplicate inputs?",
    category: "Input & Validation",
    answer: "We use a `while True` loop to continuously re-prompt until valid input is given. Method chaining `input().strip().upper()` normalizes input. Three condition checks are performed:\n1. `len(input) != 1`: Rejects empty strings or multiple characters.\n2. `not input.isalpha()`: Rejects digits (0-9), punctuation, spaces, and special symbols.\n3. `input in guessed_letters`: Rejects previously guessed letters using set lookup.",
  },
  {
    id: 3,
    question: "Explain how random.choice() works under the hood in Python's random module.",
    category: "Python Concepts",
    answer: "Python's `random.choice(seq)` uses the Mersenne Twister PRNG algorithm (`random.random()`) to pick a random index between 0 and `len(seq) - 1`. It raises an `IndexError` if the sequence is empty and provides O(1) random element access for indexed sequences like lists.",
  },
  {
    id: 4,
    question: "How would you rewrite display_word() using Python List Comprehensions?",
    category: "Python Concepts",
    answer: "A list comprehension combines loop iteration and conditional expression into a single readable line.",
    codeSnippet: `# Multi-line imperative approach
displayed = []
for letter in word:
    if letter in correct_letters:
        displayed.append(letter)
    else:
        displayed.append("_")
return " ".join(displayed)

# One-line List Comprehension
def display_word(word: str, correct_letters: set) -> str:
    return " ".join([letter if letter in correct_letters else "_" for letter in word])`,
  },
  {
    id: 5,
    question: "Why is if __name__ == '__main__': best practice in Python script design?",
    category: "Python Concepts",
    answer: "`__name__` is a special variable in Python. When a script is executed directly (`python hangman.py`), Python assigns `'__main__'` to `__name__`. If the file is imported as a module into another script (`import hangman`), `__name__` takes the module name `'hangman'`. Wrapping `main()` inside this conditional ensures the game does not execute automatically upon import.",
  },
  {
    id: 6,
    question: "How do you check if all letters in the secret word have been guessed without using a loop?",
    category: "Data Structures",
    answer: "By converting the secret word string into a set of unique characters (`set(secret_word)`), we can use the set subset operator `.issubset()` or `<=`. If `set(secret_word).issubset(correct_letters)` evaluates to True, every letter in the word has been discovered.",
    codeSnippet: `secret_word = "APPLE"  # Unique letters: {'A', 'P', 'L', 'E'}
correct_letters = {'A', 'P', 'L', 'E', 'Z'}

# Returns True instantly in O(M) where M is length of word
if set(secret_word).issubset(correct_letters):
    print("Player Wins!")`,
  },
];

export const IMPROVEMENTS = [
  {
    level: "Level 2: Intermediate Enhancements",
    features: [
      {
        title: "ASCII Hangman Visual Art Stage Renderer",
        description: "Display traditional ASCII art gallows updating with each failed guess.",
        codeSnippet: `HANGMAN_PICS = [
    """
       +---+
       |   |
           |
           |
           |
           |
    =========""",
    """
       +---+
       |   |
       O   |
           |
           |
           |
    =========""",
    """
       +---+
       |   |
       O   |
       |   |
           |
           |
    =========""",
    """
       +---+
       |   |
       O   |
      /|   |
           |
           |
    =========""",
    """
       +---+
       |   |
       O   |
      /|\\  |
           |
           |
    =========""",
    """
       +---+
       |   |
       O   |
      /|\\  |
      /    |
           |
    =========""",
    """
       +---+
       |   |
       O   |
      /|\\  |
      / \\  |
           |
    ========="""
]

def render_hangman(incorrect_count: int) -> str:
    return HANGMAN_PICS[incorrect_count]`,
      },
      {
        title: "Word Categories & Dynamic Dictionary",
        description: "Allow players to pick categories (e.g., Animals, Fruits, Programming) and load words from external text files.",
        codeSnippet: `CATEGORIES = {
    "1": ("Fruits", ["APPLE", "BANANA", "CHERRY", "ORANGE", "MANGO"]),
    "2": ("Animals", ["ELEPHANT", "GIRAFFE", "PENGUIN", "DOLPHIN", "LEOPARD"]),
    "3": ("Coding", ["PYTHON", "VARIABLE", "FUNCTION", "COMPILER", "ALGORITHM"])
}

def choose_category():
    print("Select Category:")
    for key, (name, _) in CATEGORIES.items():
        print(f"{key}. {name}")
    choice = input("Choice: ").strip()
    return CATEGORIES.get(choice, CATEGORIES["1"])[1]`,
      },
      {
        title: "Hint System",
        description: "Provide 1 optional hint per game that reveals a random unguessed vowel or category clue in exchange for 1 attempt.",
        codeSnippet: `def give_hint(secret_word: str, correct_letters: set) -> str:
    unguessed = [c for c in secret_word if c not in correct_letters]
    if unguessed:
        hint_letter = random.choice(unguessed)
        return f"💡 Hint: The word contains the letter '{hint_letter}'"
    return "No hints available!"`,
      },
    ],
  },
  {
    level: "Level 3: Advanced Architecture & Production Extensions",
    features: [
      {
        title: "Pygame Graphical User Interface (GUI)",
        description: "Upgrade the terminal game to a full desktop 2D graphics application with buttons, animations, and sound effects.",
        codeSnippet: `# Example Pygame main loop excerpt
import pygame

def run_gui_hangman():
    pygame.init()
    screen = pygame.display.set_mode((800, 600))
    clock = pygame.time.Clock()
    font = pygame.font.Font(None, 36)
    
    running = True
    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN:
                letter = pygame.key.name(event.key).upper()
                # Process guess in GUI...
                
        screen.fill((240, 240, 245))
        # Draw Hangman figure, buttons, and text
        pygame.display.flip()
        clock.tick(60)`,
      },
      {
        title: "REST API Backend & High Scores Database",
        description: "Build a FastAPI / Flask backend with SQLite database storing player stats, streak count, and global leaderboard.",
        codeSnippet: `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class ScoreEntry(BaseModel):
    player: str
    word: str
    guesses_used: int
    win: bool

@app.post("/api/scores")
def save_score(entry: ScoreEntry):
    # Insert score entry into database...
    return {"status": "success", "message": "Score saved"}`,
      },
      {
        title: "AI Hangman Solver Bot (Entropy & Frequency Strategy)",
        description: "Implement an algorithmic solver using letter frequency heuristics (ETAOIN SHRDLU) and word pattern regex filtering.",
        codeSnippet: `from collections import Counter

def best_next_guess(pattern: str, wrong_letters: set, candidate_words: list) -> str:
    # Filter word list matching pattern regex and excluding wrong_letters
    regex_pattern = "^" + pattern.replace("_", "[^" + "".join(wrong_letters) + "]") + "$"
    # Count character frequencies across remaining valid words
    letter_counts = Counter("".join(candidate_words))
    for char in (set(pattern) | wrong_letters):
        letter_counts.pop(char, None)
    return letter_counts.most_common(1)[0][0]`,
      },
    ],
  },
];
