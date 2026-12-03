current_number = 0
next_number = 1

while current_number <= 100:
    print(current_number, end=" ")

    next_number = current_number + next_number
    current_number = next_number - current_number

