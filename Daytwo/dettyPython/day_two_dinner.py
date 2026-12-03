numbers = []

print("Enter 5 numbers:")


for index in range(5):
    number = int(input("Enter a number: "))
    numbers.append(number)


largest = numbers[0]

for index in range(1, len(numbers)):
    if numbers[index] > largest:
        largest = numbers[index]


second_largest = numbers[0]

if second_largest == largest:
    second_largest = numbers[1]

for index in range(len(numbers)):
    if numbers[index] != largest and numbers[index] > second_largest:
        second_largest = numbers[index]

print("The Second largest number is", second_largest)

