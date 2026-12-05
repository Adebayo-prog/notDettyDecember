numbers = [10, 20, 30, 40, 50]
target = 30
position = -1

for digits in range(len(numbers)):
    if numbers[digits] == target:
        position = digits
        break

print("Index =", position)

