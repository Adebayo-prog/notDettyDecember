sum = 0

for number in range(1, 101):
    if number % 5 == 0:
        print(number)
        sum += number

print("Sum of all numbers =", sum)


