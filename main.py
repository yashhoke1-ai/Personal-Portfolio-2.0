from flask import *
import sqlite3 as sq
import re
import os

app=Flask(__name__)

app.secret_key = os.getenv("SECRET_KEY", "development-only-secret")

@app.route('/', methods=['GET', 'POST'])
def index():
        if request.method == 'POST':
            name = request.form.get('fullname')
            email = request.form.get('email')
            message = request.form.get('message')
            email_regex = r'^[\w\.-]+@[\w\.-]+\.\w+$'

            if not name or not email or not message:
                flash('Please fill out all fields!', 'danger')
            elif len(name) < 2:
                 flash('Please enter a valid full name.', 'danger')
            elif not re.match(email_regex, email):
                 flash('Please enter a valid email address.', 'danger')

            else:
                conn = sq.connect("portfolio.db")
                cursor = conn.cursor()
                cursor.execute('INSERT INTO messages (fullname, email, message) VALUES (?, ?, ?)', (name, email, message))
                conn.commit()
                conn.close()
                flash('Your message has been sent successfully!', 'success')
                return redirect(url_for('index') + '#contact')

        return render_template('index.html')


@app.route('/messages')
def view_messages():
        conn = sq.connect("portfolio.db")
        conn.row_factory = sq.Row  # Allows accessing columns by name
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM messages ORDER BY id DESC')
        messages = cursor.fetchall()
        conn.close()
        return render_template('messages.html', messages=messages)


        


if __name__=="__main__":
    app.run(debug=True, port=2300)