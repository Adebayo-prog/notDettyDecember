balance = 1000

while (True):
    atm = """
>>>>>>>>>> ATM MACHINE <<<<<<<<<<

Press 1 for Deposit
Press 2 for withdraw
Press 3 for check balance
press 4 Exit

>>>>>>>>>> WELCOME <<<<<<<<<<
"""     

    print(atm)
    ATM_menu = int(input("Enter a number: "))

    match ATM_menu:
        case 1:
            deposit = int(input("Enter Deposit Amount: "))
            balance = deposit + balance
            print("Your balance is ", balance)

        case 2:
            withdraw = int(input("Enter Amount to Withdraw: "))
            if balance >= withdraw:
                balance = balance - withdraw
                print("Your balance is", balance)
            
            else:
                print("Insufficient fund")

        case 3:
            
            print("Your Bank Balance is ", balance)

        case 4:
            print("Thank you for banking with us!!!")
            
    if (ATM_menu == 4):
        break
            


