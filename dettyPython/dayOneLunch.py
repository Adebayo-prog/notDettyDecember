
result = ""
while (True):

    number = int(input("Enter a number between 1 and 15 or enter 22 to end the program: "))
    if (number <1 or number > 15):
        print("Invalid input")
    if(number==22):
        print("Ending program")
        break


    
    elif (number > 1 and number <= 15):
     
        result += "*" * number



    result+="\n"
    
    
    
print(result)


