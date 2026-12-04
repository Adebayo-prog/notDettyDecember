
def length_of_strings(strings):
    result = []
    
    for string in strings:
        if len(string) > 0:
            result.append(len(string))

    return result

samples = ["Apple", "Basket", "", "Sand"]
result = length_of_strings(samples)

print(result)



