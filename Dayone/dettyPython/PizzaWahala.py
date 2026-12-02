
print("Welcome to Mariam Pizza Joint" )
print(""" 
                  
                  ORDER DETAILS
                  
Pizza Type        Number of Slices        Price per box
Sapa size               4                      2,000
Small Money             6                      2,900
Big boys                8                      4,000
Odogwu                  12                     5,200

""")

guest_number = int(input("Enter Number of Guest: "))
      
pizza_type = input("Enter Pizza Type: ")


number_of_slices = 0
price_per_box = 0

if(pizza_type=="sapa size"):
    number_of_slices = 4;
    price_per_box = 2500;


elif(pizza_type.equals("small money")):
    number_of_slices = 6;
    price_per_box = 2900;


elif(pizza_type.equals("big boys")):
    number_of_slices = 8;
    price_per_box = 4000;


elif(pizza_type.equals("odogwu")):
    number_of_slices = 12;
    price_per_box = 5200;


number_of_boxes = (guest_number + number_of_slices - 1) / number_of_slices
total_slices = numberOfBoxes * number_of_slices
left_overs = totalSlices - guest_number
total_price = numberOfBoxes * price_per_box

print("Order DEtails")
print("NUmber of boxes of pizza to buy is " , number_of_boxes , "boxes")
print("Total slices is " , total_slices)
print("NUmber of Left over after served is " , left_overs , "slices")
print("Price = " , total_price)

