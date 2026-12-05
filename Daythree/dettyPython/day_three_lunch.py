original_array = [1, 2, 2, 3, 1]

unique_array = []
count = 0

for current_index in range(len(original_array)):

    is_duplicate = False

    for unique_index in range(count):

        if original_array[current_index] == unique_array[unique_index]:
            is_duplicate = True
            break

    if not is_duplicate:
        unique_array.append(original_array[current_index])
        count += 1

result_array = unique_array.copy()

print(result_array)

