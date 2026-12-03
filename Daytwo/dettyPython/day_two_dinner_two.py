def Largest( number):
	count = 0
	
	for index in range(0, len(number)): 
		if(number[index] < 0):
			count+=1
	
	
	
	return count
	
numbers = [76, -90, -3, -15, -20]
print("There are", Largest(numbers), "Negative number in this Array")
