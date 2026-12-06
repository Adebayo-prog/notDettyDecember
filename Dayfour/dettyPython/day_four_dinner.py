array1 = [1, 3, 5, 7]
array2 = [2, 4, 6, 8]

result = [0] * (len(array1) + len(array2))

firstIndex = 0
secondIndex = 0
resultIndex = 0

while firstIndex < len(array1) and secondIndex < len(array2):

    if array1[firstIndex] < array2[secondIndex]:
        result[resultIndex] = array1[firstIndex]
        firstIndex += 1
    else:
        result[resultIndex] = array2[secondIndex]
        secondIndex += 1

    resultIndex += 1

while firstIndex < len(array1):
    result[resultIndex] = array1[firstIndex]
    firstIndex += 1
    resultIndex += 1

while secondIndex < len(array2):
    result[resultIndex] = array2[secondIndex]
    secondIndex += 1
    resultIndex += 1

for number in result:
    print(number, end=" ")

