
delivery = int(input("Please Enter number of successful deliveries: "))

base_pay = 5000
#umber_of_delivery = 0

if(delivery < 50):
    amount_per_parcel = 160
elif (delivery >= 50 and delivery <= 59):
    amount_per_parcel = 200
elif(delivery >= 60 and delivery <= 69):
    amount_per_parcel = 250
elif(delivery >= 70):
    amount_per_parcel = 500
 
riderWage = (delivery * amount_per_parcel) + base_pay
  
print("The rider's wage for the day is: ",  riderWage)
  
