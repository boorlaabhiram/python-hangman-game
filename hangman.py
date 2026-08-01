"""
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
            print("⚠️  Invalid input! Please enter exactly one character.\n")
            continue

        # Check if character is an alphabetic letter
        if not user_input.isalpha():
            print("⚠️  Invalid input! Please enter an alphabetic letter (A-Z).\n")
            continue

        # Check if letter has already been guessed
        if user_input in guessed_letters:
            print(f"⚠️  You already guessed '{user_input}'. Try a different letter!\n")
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

    print("\n==========================================")
    print("        PYTHON HANGMAN GAME")
    print("==========================================")
    print("\nGuess the hidden word!\n")

    while remaining_attempts > 0:
        # Display current game status
        hidden_display = display_word(secret_word, correct_letters)
        wrong_display = ", ".join(sorted(wrong_letters)) if wrong_letters else "None"

        print(f"Word: {hidden_display}")
        print(f"Wrong Letters: {wrong_display}")
        print(f"Remaining Attempts: {remaining_attempts}\n")

        # Check win condition
        secret_word_letters = set(secret_word)
        if secret_word_letters.issubset(correct_letters):
            print("🎉 Congratulations!")
            print(f"You guessed the word: {secret_word}\n")
            return

        # Get a valid guess from player
        all_guessed = correct_letters.union(wrong_letters)
        guessed_letter = get_guess(all_guessed)

        # Evaluate the guess
        if guessed_letter in secret_word_letters:
            correct_letters.add(guessed_letter)
            print(f"✅ Good guess! '{guessed_letter}' is in the word.\n")

            # Check if this guess completes the word
            if secret_word_letters.issubset(correct_letters):
                hidden_display = display_word(secret_word, correct_letters)
                print(f"Word: {hidden_display}\n")
                print("🎉 Congratulations!")
                print(f"You guessed the word: {secret_word}\n")
                return
        else:
            wrong_letters.add(guessed_letter)
            remaining_attempts -= 1
            print(f"❌ Wrong guess! '{guessed_letter}' is not in the word.\n")

    # If all attempts are exhausted
    print("❌ Game Over!")
    print(f"The correct word was: {secret_word}\n")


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
            print("⚠️  Invalid response! Please enter 'Y' for Yes or 'N' for No.\n")


def main() -> None:
    """
    Program entry point. Executes game loop and handles replay requests.
    """
    while True:
        play_game()
        if not play_again():
            print("\nThanks for playing Python Hangman! Goodbye! 👋")
            break


if __name__ == "__main__":
    main()
