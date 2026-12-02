secretNumber = 80
number = int(input("Guess the secret number from 1 to 100: "))

while number != secretNumber:

    if number > secretNumber:
        print("The number you entered is too high!!!")

    if number < secretNumber:
        print("The number you entered is too low!!!")

    number = int(input("Guess the secret number from 1 to 100: "))

print("Congratulations!!! You guessed right!")

