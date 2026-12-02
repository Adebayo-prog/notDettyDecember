
factor = int(input("Enter a factor: "));
     

count =0
#number = 1
for number in range(1,factor+1):

    if (factor%number ==0):
        
        count+=1

if (count == 2):


    print("It is a prime number")

else:
    print("It is not a prime number")

