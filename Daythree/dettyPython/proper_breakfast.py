def collection_of_numbers(numbers):
    result = []

    for number in numbers:
        if number % 2 == 0:
            result.append(True)
        else:
            result.append(False)

    return result

numbers = [2, 5, 8, 11, 14]
print(numbers)
print(collection_of_numbers(numbers))

