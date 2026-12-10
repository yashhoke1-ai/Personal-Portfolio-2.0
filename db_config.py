import sqlite3 as sq
con=sq.connect("portfolio.db")
cur=con.cursor()


# cur.execute("create table messages(id INTEGER PRIMARY KEY AUTOINCREMENT,fullname varchar(30),email varchar(20),message varchar(100))")

cur.execute("insert into messages(id,fullname,email,message) values (?,?,?,?)",(11,"yash","yash@gmail.com","hi..nice portfolio keep it up"))

# a=int(input("Enter your ID"))
# b=input("Enter your Name")
# c=input("Enter your Email")
# d=input("Enter your Message")
# # e=input("Enter your contact")
# # f=input("Enter your city")

# cur.execute("insert into customer(id,fullname,email,message) values (?,?,?,?)",(a,b,c,d))




con.commit()
con.close()