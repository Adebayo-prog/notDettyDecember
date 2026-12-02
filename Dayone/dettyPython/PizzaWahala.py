
print("Welcome to Mariam Pizza Joint" )
print(""" 
                  
                  ORDER DETAILS
                  
Pizza Type        Number of Slices        Price per box
Sapa size               4                      2,000
Small Money             6                      2,900
Big boys                8                      4,000
Odogwu                  12                     5,200

""")

guestNumber = int(input("Enter Number of Guest: "))
      
pizzaType = input("Enter Pizza Type: ")


numberOfSlices = 0
pricePerBox = 0

if(pizzaType=="sapa size"):
    numberOfSlices = 4;
    pricePerBox = 2500;


elif(pizzaType.equals("small money")):
    numberOfSlices = 6;
    pricePerBox = 2900;


elif(pizzaType.equals("big boys")):
    numberOfSlices = 8;
    pricePerBox = 4000;


elif(pizzaType.equals("odogwu")):
    numberOfSlices = 12;
    pricePerBox = 5200;


numberOfBoxes = (guestNumber + numberOfSlices - 1) / numberOfSlices
totalSlices = numberOfBoxes * numberOfSlices
leftOvers = totalSlices - guestNumber
totalPrice = numberOfBoxes * pricePerBox

print("Order DEtails")
print("NUmber of boxes of pizza to buy is " , numberOfBoxes , "boxes")
print("Total slices is " , totalSlices)
print("NUmber of Left over after served is " , leftOvers , "slices")
print("Price = " , totalPrice)

